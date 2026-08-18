# limitcodes personal DSH profile

This directory is the portable source for the `personal` DSH profile.

## What it loads

- `@deepseek-ai/dsh-base`
- `@deepseek-ai/dsh-web-app`
- `plugins/dsh-theme-cursor` — custom browser theme
- `plugins/dsh-open-in-ide` — VSCodium session-header action
- `plugins/dsh-tool-web-custom` — TinyFish/markdown.new web tools
- `dsh-openai-codex-auth` — OpenAI Codex OAuth authentication

The built-in `tool-web` row is disabled in `cordis.patch.yml` and replaced by
`dsh-tool-web-custom`.

## Run

# 1. Clone
```bash
git clone https://github.com/limitcodes/dsh ~/.dsh/profiles/personal
```
# 2. Install the profile and its plugins
```bash
dsh plugin --profile personal install
```
# 3. Boot the profile
```bash
dsh --profile personal
```

Useful checks:

```bash
pnpm install
dsh --profile personal --dump-config
dsh --profile personal --help
pnpm --dir plugins/dsh-tool-web-custom test
```

The profile-local `plugins/` directory is intentional: this profile is
self-contained and does not depend on `~/dsh-plugins`.

## Files

- `package.json` — profile dependencies and bundle order.
- `cordis.patch.yml` — personal composition overrides.
- `plugins/` — profile-owned plugin implementations.
- `cordis.yml` — generated composition; do not edit it directly.

Keep credentials such as `TINYFISH_API_KEY` outside Git.
