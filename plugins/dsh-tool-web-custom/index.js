import { TinyFish } from "@tiny-fish/sdk";
import { credentialRef } from "@deepseek-ai/dsh-credentials";
import { launchEnvironmentOf } from "@deepseek-ai/dsh-launch-environment";
import { defineTool } from "@deepseek-ai/dsh-tools";
import z from "@deepseek-ai/schemastery";

export const name = "tool-web-custom";
export const inject = ["tools", "systemPrompt"];

const DEFAULT_API_KEY_ENV = "TINYFISH_API_KEY";
const DEFAULT_MAX_OUTPUT_CHARS = 200000;

export const Config = z.object({
  apiKeyEnv: z.string().role("credential-ref").default(DEFAULT_API_KEY_ENV),
  maxOutputChars: z.number().step(1).min(1).default(DEFAULT_MAX_OUTPUT_CHARS),
});

export function validateSearchArgs(args) {
  if (typeof args.query !== "string" || args.query.trim().length === 0) {
    throw new Error("query must be a non-empty string");
  }
  if (args.page !== undefined && (!Number.isInteger(args.page) || args.page < 0 || args.page > 10)) {
    throw new Error("page must be an integer between 0 and 10");
  }
  return {
    query: args.query,
    ...(args.location !== undefined ? { location: args.location } : {}),
    ...(args.language !== undefined ? { language: args.language } : {}),
    ...(args.page !== undefined ? { page: args.page } : {}),
  };
}

export function validateFetchArgs(args) {
  let url;
  try {
    url = new URL(args.url);
  } catch (error) {
    throw new Error(`url must be a valid HTTP(S) URL: ${String(error)}`);
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("url must use http or https");
  }
  if (url.username || url.password) throw new Error("credentials in URLs are not allowed");
  return {
    url: url.toString(),
    ...(args.retain_images !== undefined ? { retain_images: args.retain_images } : {}),
  };
}

export function capText(text, maxOutputChars) {
  if (text.length <= maxOutputChars) return { text, truncated: false };
  const footer = "\n\n(Output truncated by the web tool.)";
  return {
    text: `${text.slice(0, Math.max(0, maxOutputChars - footer.length))}${footer}`.slice(0, maxOutputChars),
    truncated: true,
  };
}

function textOutput(maxOutputChars) {
  return {
    schema: {
      type: "object",
      additionalProperties: false,
      properties: {
        text: { type: "string", required: true },
        truncated: { type: "boolean", required: true },
        count: { type: "integer" },
      },
    },
    render: (_args, value) => [{ type: "text", text: value.text }],
    presentationMeta: (_args, value) => ({
      truncated: value.truncated,
      ...(value.count !== undefined ? { count: value.count } : {}),
      characters: value.text.length,
    }),
  };
}

async function resolveApiKey(ctx, apiKeyEnv) {
  const reference = credentialRef(apiKeyEnv);
  const credentials = ctx.get("credentials");
  const stored = credentials === undefined ? undefined : await credentials.resolve(reference);
  return stored?.value ?? launchEnvironmentOf(ctx).get(reference)?.value ?? process.env[reference];
}

function resultMeta(result) {
  if (typeof result.meta !== "object" || result.meta === null || Array.isArray(result.meta)) return undefined;
  return result.meta;
}

export function createSearchTool(ctx, config) {
  return defineTool({
    name: "web_search",
    description: "Search the web and return titles, snippets, and URLs.",
    parameters: {
      query: {
        type: "string",
        required: true,
        description: "Search query; supports operators such as site:example.com and -site:example.com.",
      },
      location: {
        type: "string",
        description: "Country code, such as US, GB, FR, or DE.",
      },
      language: {
        type: "string",
        description: "Result language code, such as en, fr, or de.",
      },
      page: {
        type: "integer",
        description: "Page number, starting at 0 (maximum 10).",
      },
    },
    output: textOutput(config.maxOutputChars),
    isConcurrencySafe: () => true,
    async execute(args, exec) {
      const params = validateSearchArgs(args);
      if (exec.signal.aborted) throw exec.signal.reason ?? new Error("web search aborted");
      const apiKey = await resolveApiKey(ctx, config.apiKeyEnv);
      if (!apiKey) {
        throw new Error(`${config.apiKeyEnv} is not set; add it in Models credentials or the Harness launch environment`);
      }
      const response = await new TinyFish({ apiKey }).search.query(params);
      if (exec.signal.aborted) throw exec.signal.reason ?? new Error("web search aborted");
      const rendered = capText(JSON.stringify(response, null, 2), config.maxOutputChars);
      return {
        ...rendered,
        count: Array.isArray(response.results) ? response.results.length : 0,
      };
    },
    presentCall: (args) => ({
      card: "generic",
      title: args.query,
      kind: "search",
      rawInput: args.query,
    }),
    presentResult: (_args, result) => {
      if (result.isError) return undefined;
      const meta = resultMeta(result);
      const count = typeof meta?.count === "number" ? meta.count : undefined;
      return {
        card: "generic",
        ...(count === undefined ? {} : { title: `${count} search result${count === 1 ? "" : "s"}` }),
      };
    },
  });
}

export function createFetchTool(config) {
  return defineTool({
    name: "web_fetch",
    description: "Fetch a URL through markdown.new and return its content as Markdown.",
    parameters: {
      url: {
        type: "string",
        required: true,
        description: "HTTP(S) URL to fetch and convert to Markdown.",
      },
      retain_images: {
        type: "boolean",
        description: "Retain images in the Markdown output.",
      },
    },
    output: textOutput(config.maxOutputChars),
    timeoutMs: 30000,
    isConcurrencySafe: () => true,
    async execute(args, exec) {
      const body = validateFetchArgs(args);
      const response = await fetch("https://markdown.new/", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
        signal: exec.signal,
      });
      if (!response.ok) {
        const detail = await response.text();
        throw new Error(`markdown.new request failed: ${response.status} ${response.statusText}${detail ? `\n${detail}` : ""}`);
      }
      const raw = await response.text();
      let content = raw;
      try {
        const parsed = JSON.parse(raw);
        if (typeof parsed.content === "string") content = parsed.content;
      } catch {
        // markdown.new may return Markdown directly.
      }
      return capText(content, config.maxOutputChars);
    },
    presentCall: (args) => ({
      card: "generic",
      title: args.url,
      kind: "fetch",
      rawInput: args.url,
    }),
    presentResult: (_args, result) => {
      if (result.isError) return undefined;
      const meta = resultMeta(result);
      const characters = typeof meta?.characters === "number" ? meta.characters : undefined;
      return {
        card: "generic",
        ...(characters === undefined ? {} : { title: `Fetched ${characters.toLocaleString()} characters` }),
      };
    },
  });
}

export function apply(ctx, config) {
  if (!Number.isInteger(config.maxOutputChars) || config.maxOutputChars < 1) {
    throw new Error("tool-web-custom: maxOutputChars must be a positive integer");
  }
  ctx.systemPrompt.section({
    name: "tool:web_search",
    order: 110,
    text: "Use web_search when the user asks to find current information online. It returns titles, snippets, and URLs from TinyFish. Cite relevant result URLs as markdown links.",
  });
  ctx.systemPrompt.section({
    name: "tool:web_fetch",
    order: 111,
    text: "Use web_fetch when the user asks to fetch web content or convert a URL to Markdown. Cite the fetched URL when using its content.",
  });
  ctx.tools.register(createSearchTool(ctx, config));
  ctx.tools.register(createFetchTool(config));
}
