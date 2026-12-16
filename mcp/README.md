# UKCI MCP server (scaffold)

**Backlog:** T045 · Auto · Engineering  
**Scope:** Tools `uk_company_search`, `uk_company_risk`, and `uk_company_changes` only. No payment tools.

## What it does

A zero-dependency stdio MCP server that proxies to the live (or local) UK Company Intelligence HTTP API:

| Tool | Upstream |
|---|---|
| `uk_company_search` | `GET /search?q=…` (name → numbers) |
| `uk_company_risk` | `GET /v1/company/risk?number=…` |
| `uk_company_changes` | `GET /v1/company/changes?number=…&since=…` |

Agent flow: **name → search → pick number → risk** (then optionally poll changes).

## Run

```bash
# Default base URL is the live API host
node mcp/server.mjs

# Explicit live API
UKCI_BASE_URL=https://api.ukcompanyintelligence.com node mcp/server.mjs

# Preview / Workers.dev fallback
UKCI_BASE_URL=https://company-api.ukcompanyintel.workers.dev node mcp/server.mjs

# Against local demo
UKCI_BASE_URL=http://127.0.0.1:8787 node mcp/server.mjs
```

## Cursor / Claude Desktop config sketch

```json
{
  "mcpServers": {
    "uk-company-intelligence": {
      "command": "node",
      "args": ["/absolute/path/to/uk-company-intelligence-api/mcp/server.mjs"],
      "env": {
        "UKCI_BASE_URL": "https://api.ukcompanyintelligence.com"
      }
    }
  }
}
```

## Glama

Browse tools / quality score and try the server in [MCP Inspector](https://glama.ai/mcp/inspector) via the Glama listing:

- https://glama.ai/mcp/servers/OliverAlford/uk-company-intelligence-api  
- [![OliverAlford/uk-company-intelligence-api MCP server](https://glama.ai/mcp/servers/OliverAlford/uk-company-intelligence-api/badges/score.svg)](https://glama.ai/mcp/servers/OliverAlford/uk-company-intelligence-api)

## License

Same as the repository root: [MIT](../LICENSE). Companies House data remains under OGL v3.0.

## Hosted MCP (investigation)

- This repo ships a **stdio** server only (`node mcp/server.mjs`).
- [Glama](https://glama.ai/mcp/servers/OliverAlford/uk-company-intelligence-api) lists/inspects the server; it is **not** a Cloudflare-hosted MCP runtime operated by UKCI.
- A true hosted MCP (always-on URL, OAuth, multi-tenant) would need a separate Workers/Agents deployment and is deferred until agent demand justifies the OpEx. See `engineering/HOSTED_MCP_FEASIBILITY.md`.

## Webhooks (investigation)

- Prefer `uk_company_changes` / `GET /v1/company/changes` polling. No webhook delivery in beta (lower OpEx, clearer Retry-After behaviour).

## Rate limits

Upstream API enforces per-isolate abuse limits (not billing quotas):

| Class | Limit |
|---|---|
| Most JSON API routes (risk, search, changes, …) | **90 / minute** |
| Bulk / compare / watchlist class | **20 / minute** |

On `429` with `code: client_rate_limited` or `upstream_rate_limited`, honour `Retry-After`. See `/status.reliability.client_rate_limit_limits`.

## Honesty

- Does not claim payments, x402, or affiliation with Companies House.
- Search + risk + changes + v1 bulk (max **10**, `.xlsx` upload supported) are live on `api.ukcompanyintelligence.com`.
- Brand website for humans: `https://ukcompanyintelligence.com`. Prefer API host in MCP/agent configs.
- Directory listing publish remains Owner-gated.
