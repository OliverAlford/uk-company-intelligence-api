# Per-client rate limit design

**Department:** Engineering · **Updated:** 16 December 2026 (Europe/London)  
**Status:** Isolate-level limiter **shipped**; global/auth quotas still deferred.

## Goals
Protect shared `CH_API_KEY` quota; keep honest 429s; abuse protection without billing.

## Shipped (tip)
- Per-Cloudflare-isolate sliding window in `src/lib/rate-limit.ts`
- **90/min** default API JSON routes; **20/min** bulk/compare/watchlist (+ v1 bulk)
- Static/docs/`/status`/`/metrics`/`/tools/*` → `X-UKCI-Client-RateLimit: not_applied`
- Over limit → `429` `client_rate_limited` + `Retry-After` + `X-RateLimit-*`
- Documented in OpenAPI info, README, MCP README, `llms.txt`, `/status.reliability.client_rate_limit_limits`
- Upstream Companies House 429s remain separate (`upstream_rate_limited` + Retry-After pass-through)

## Still deferred (Owner / product)
1. **Edge WAF / CF rate limiting rules** on the custom domain (dashboard) — complements isolate limiter
2. **Global durable counters** (KV/DO/Analytics Engine) — see `DURABLE_COUNTERS_DESIGN.md`
3. **API keys / billed quotas** — only after Owner payment unlock (`/status.commercial.quotas_enforced` stays false)

## Non-goals
Silent drop; fake empty success; raising product bulk screening limits without evidence.
