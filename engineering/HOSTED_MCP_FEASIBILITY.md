# Hosted MCP feasibility review

**Department:** Engineering · **Date:** 16 December 2026 (Europe/London)  
**Decision:** **Keep stdio MCP + public HTTPS API.** Defer hosted MCP runtime.

## Current state
- `mcp/server.mjs` — **stdio** MCP tools: `uk_company_search`, `uk_company_risk`, `uk_company_changes`
- Proxies the public API (`api.ukcompanyintelligence.com`); no Worker secrets in the MCP process
- Glama listing / inspector ≠ a managed hosted MCP transport
- `/status.reliability.hosted_mcp` = `stdio_scaffold_plus_glama_listing_only`

## Why hosted is deferred
- SSE or streamable-HTTP MCP on Workers/Agents is a **second deployable** with session, auth, and multi-tenant OpEx
- OAuth / API keys for hosted MCP collide with “no accounts / no billing” beta posture
- Public HTTP + stdio already cover Cursor/Claude Desktop and HTTP agents without a new runtime

## Recommended path (now)
1. Ship and document stdio MCP + OpenAPI/llms for HTTP agents
2. Keep Glama as discovery only
3. Prefer hardening the HTTPS API (rate limits, probes, CH outage handling) over a hosted MCP plane

## Revisit triggers
- Clear demand for remote MCP without local stdio
- Owner-approved auth model (even if free-tier API keys)
- Budget for a dedicated MCP Worker with observability

## Non-goals this cycle
Billing gates, x402, or SEO landers for MCP marketplaces.
