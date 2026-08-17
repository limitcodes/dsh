import test from "node:test";
import assert from "node:assert/strict";
import {
  capText,
  createFetchTool,
  validateFetchArgs,
  validateSearchArgs,
} from "./index.js";

test("validates and projects search arguments", () => {
  assert.deepEqual(validateSearchArgs({ query: "latest news", location: "US", page: 2 }), {
    query: "latest news",
    location: "US",
    page: 2,
  });
  assert.throws(() => validateSearchArgs({ query: "   " }), /non-empty/);
  assert.throws(() => validateSearchArgs({ query: "x", page: 11 }), /between 0 and 10/);
});

test("accepts only credential-free HTTP(S) fetch URLs", () => {
  assert.deepEqual(validateFetchArgs({ url: "https://example.com/docs", retain_images: true }), {
    url: "https://example.com/docs",
    retain_images: true,
  });
  assert.throws(() => validateFetchArgs({ url: "file:///tmp/test" }), /http or https/);
  assert.throws(() => validateFetchArgs({ url: "https://user:pass@example.com" }), /credentials/);
});

test("caps output with a truncation marker", () => {
  assert.deepEqual(capText("short", 10), { text: "short", truncated: false });
  const capped = capText("x".repeat(100), 50);
  assert.equal(capped.text.length, 50);
  assert.equal(capped.truncated, true);
  assert.match(capped.text, /Output truncated/);
});

test("web_fetch sends the markdown.new request and extracts JSON content", async () => {
  const originalFetch = globalThis.fetch;
  let request;
  globalThis.fetch = async (url, init) => {
    request = { url, init };
    return new Response(JSON.stringify({ content: "# Converted" }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  };
  try {
    const tool = createFetchTool({ maxOutputChars: 1000 });
    const value = await tool.execute(
      { url: "https://example.com/", retain_images: false },
      { signal: new AbortController().signal },
    );
    assert.deepEqual(value, { text: "# Converted", truncated: false });
    assert.equal(request.url, "https://markdown.new/");
    assert.deepEqual(JSON.parse(request.init.body), {
      url: "https://example.com/",
      retain_images: false,
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
});
