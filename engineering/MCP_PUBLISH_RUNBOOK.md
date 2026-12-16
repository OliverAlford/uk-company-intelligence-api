# MCP distribution runbook (Owner steps)

**Updated:** 16 December 2026 (Europe/London). Everything below is prepared in the repo; the steps need Owner accounts or repository settings.
**Package:** `uk-company-risk-mcp` (unscoped, unique on npm as of 16 Dec) · **Registry name:** `io.github.OliverAlford/uk-company-risk`

## 1. Publish to npm (about 5 minutes)

Order matters: publish npm **before** merging the PR that tells users to run `npx`, or the README install line fails.

Option A, from your machine:
```bash
cd mcp
npm login
npm publish --access public
```

Option B, CI with provenance: add the repository secret `NPM_TOKEN` (npm automation token), then push a tag:
```bash
git tag mcp-v1.0.0 && git push origin mcp-v1.0.0
```
`.github/workflows/mcp-publish.yml` runs the MCP tests, publishes to npm, and publishes to the official registry using GitHub OIDC.

Verify:
```bash
echo '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | npx -y uk-company-risk-mcp
```

## 2. Official MCP Registry

Prerequisites (all met in the repo): `mcpName` in `mcp/package.json` equals `name` in `mcp/server.json`; description is 100 characters or less; the npm package exists; the namespace `io.github.OliverAlford/*` matches the GitHub owner used to authenticate. `mcp-publisher validate` passes against the live schema (2025-12-11).

Manual path (if not using the tag workflow):
```bash
brew install mcp-publisher   # or download the release binary
cd mcp
mcp-publisher login github
mcp-publisher publish
curl "https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.OliverAlford/uk-company-risk"
```
Bump `version` in both `mcp/package.json` and `mcp/server.json` for each release; `tests/mcp-package.test.ts` fails if they drift. PulseMCP and other clients ingest from the registry.

## 3. Glama listing refresh

Glama scored the old listing 3.7/5 over 2 tools and said name search was unavailable, so it scanned an older commit.
1. Merge the PR (the repo now has 4 tools and `glama.json`).
2. Open https://glama.ai/mcp/servers/OliverAlford/uk-company-intelligence-api, use **Admin** then **Sync** (or push a release tag) to trigger a re-scan.
3. Confirm 4 tools show, including `uk_company_search` and `uk_company_risk_bulk`, with read-only annotations.
4. If Glama asks for a Docker build, use `npx -y uk-company-risk-mcp` as the start command; no env vars are required.

## 4. GitHub repository settings (needs repo admin; the agent token is read-only)

```bash
gh repo edit OliverAlford/uk-company-intelligence-api \
  --description "UK company counterparty risk API and MCP server for AI agents. Companies House data, no API key. npx -y uk-company-risk-mcp" \
  --homepage "https://ukcompanyintelligence.com" \
  --add-topic mcp --add-topic mcp-server --add-topic model-context-protocol \
  --add-topic companies-house --add-topic uk-companies --add-topic kyb \
  --add-topic counterparty-risk --add-topic due-diligence --add-topic ai-agents \
  --add-topic cloudflare-workers --enable-discussions
gh release create mcp-v1.0.0 --title "uk-company-risk-mcp 1.0.0" \
  --notes "First npm release of the MCP server: search, risk, changes and bulk tools. Install: npx -y uk-company-risk-mcp"
```
Also set a social preview image (Settings, General) and pin the repository.

## 5. After publishing

Record integrations: ask users to open a Discussion ("I integrated this") or send `X-UKCI-Client`. The MCP package already sends `X-UKCI-Client: mcp/<version>` and a `User-Agent`.
