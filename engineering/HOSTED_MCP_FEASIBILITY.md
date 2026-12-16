# Hosted (remote) MCP feasibility review

**Department:** Engineering · **Updated:** 16 December 2026 (Europe/London)
**Question:** Can a keyless remote MCP endpoint be exposed safely through the existing Worker?
**Answer:** **Yes, feasible and low risk as a stateless endpoint. Not implemented in this cycle** because it cannot be called production-ready without a deploy and live conformance run.
**Supersedes:** the 16 Dec "defer hosted MCP" decision, whose OAuth and multi-tenant concerns do not apply to a keyless read-only proxy.

## Why revisit
The stdio package (`npx -y uk-company-risk-mcp`) covers desktop clients. A URL-based endpoint is the gate to Claude.ai and ChatGPT connectors, URL installs in Cursor and VS Code, Smithery, awesome-remote-mcp, and a remote entry in the official registry. The acquisition audit (16 Dec) ranks it the highest-ceiling item.

## Proposed design (stateless Streamable HTTP, JSON response mode)

| Concern | Design |
|---|---|
| Route | `POST /mcp` on `api.` host. `GET /mcp` returns `405` (no server-initiated SSE stream). |
| Sessions | None. Every request is self-contained; no `Mcp-Session-Id`, no Durable Object, no KV. |
| Methods | `initialize`, `ping`, `tools/list`, `tools/call`. Notifications return `202`. Anything else returns JSON-RPC `-32601`. |
| Tools | The same four tools as the npm package, calling the existing route handlers in-process (no self-fetch, no extra Worker hop). |
| Auth | None. Same posture as the public API. No keys, accounts or OAuth. |
| Rate limiting | Reuse the per-isolate limiter. `tools/call` for `uk_company_risk_bulk` must use the **bulk** class (20/min); today an unclassified `/mcp` path would fall into the default 90/min and bypass it. JSON-RPC batch arrays are rejected or capped at 1. |
| Companies House protection | Unchanged: per-request subrequest budget, circuit breaker, `429` pass-through, bulk cap 10. |
| CORS | Already `*`. Add `Mcp-Protocol-Version` to allowed headers. No cookies, so no CSRF surface. |
| Abuse and size | Max request body (for example 16 KB), strict JSON-RPC validation, 25 s upstream timeout as in the stdio server. |
| Observability | Count `tools/call` by tool name only. Never log company numbers or IPs. `X-UKCI-Latency-Ms` as usual. Add `/status.reliability.hosted_mcp` value once live and a probe in `scripts/live-probes.mjs`. |

## Risks and how they are bounded

| Risk | Assessment |
|---|---|
| Shared Companies House key exhausted by agent loops | Same exposure as the HTTP API. Agents can loop faster than humans, so watch `/status.companies_house.degraded` after launch. Mitigations already in place: circuit breaker, bulk cap, per-isolate limits. A global limiter (Durable Object or WAF rule) is the next step if traffic grows. |
| Per-isolate limits are not global | Known and documented (`engineering/RATE_LIMIT_DESIGN.md`). Acceptable for beta. |
| Prompt injection via company names in results | Tool output is register data returned as JSON. Same as the stdio server; no write tools exist. |
| Protocol drift across clients | Mitigate with a conformance test using the official MCP TypeScript SDK client against `wrangler dev`, plus MCP Inspector against production. |
| Second deployable | Not needed. It is one route module inside `company-api`. |

## Why it was not shipped now
Production-ready requires: implementation and unit tests, SDK conformance test, a deploy, a live probe and a manual check from Claude.ai and Cursor. This cycle had no deploy authorisation, and the package, registry and Glama work were the higher-priority items.

## Estimated scope (for the next cycle)
One new route module (about 200 lines), router and CORS allow-list tweaks, per-tool rate class, OpenAPI exclusion note, tests, one probe. No new bindings or secrets.

## Acceptance checklist
- [ ] `initialize`, `tools/list`, `tools/call` pass the official SDK client
- [ ] Bulk over 10 returns a tool error, and bulk is limited at the bulk class
- [ ] `GET /mcp` is `405`; batches and oversized bodies are rejected
- [ ] `429` and `503 upstream_unavailable` surface as tool errors with `Retry-After` text
- [ ] No company numbers or IPs in logs
- [ ] Probe added and green on both hosts
- [ ] Registry `remotes` entry added to `mcp/server.json` (`streamable-http`)
