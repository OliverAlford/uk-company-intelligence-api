# Per-client rate limit design (implement after domain)

**Department:** Engineering · **Date:** 3 December 2026 (Europe/London)  
**Implement now:** No (needs domain/auth story) · **Design:** Yes (Auto)

## Goals
Protect shared `CH_API_KEY` quota; keep honest 429s.

## Proposed phases
1. **Edge rules** on custom domain (CF rate limiting by IP) — Owner DNS  
2. **App-level** optional `Authorization` / API key header once metering exists  
3. **Stub today (shipped):** every response carries `X-UKCI-Client-RateLimit: not_enforced`. Upstream CH 429 still sets `Retry-After`. Per-client quotas remain deferred until domain/auth.

## Non-goals
Silent drop; fake empty success; billing without Owner payment unlock.

## Paste-ready Cloudflare Rate Limiting rule (Phase E — Owner)

Enable only after `api.ukcompanyintelligence.com` is attached and verified (see `DOMAIN_CUTOVER_PLAN.md` Phase E). Do **not** enable on `*.workers.dev` alone if the product still needs open beta traffic there.

| Field | Suggested value |
|---|---|
| Hostname | `api.ukcompanyintelligence.com` |
| Path match | `/v1/*` (also consider `/search`, `/bulk*`, `/compare`) |
| Characteristic | IP |
| Threshold (start) | 60 requests / 1 minute per IP |
| Action | Block (or Challenge if Owner prefers softer) |
| Response | Prefer CF default 429; app already returns honest CH 429 with `Retry-After` |

**Notes**
- Threshold is a starting guess — tune from `/metrics` + CF analytics after soft cutover.
- Keep `X-UKCI-Client-RateLimit: not_enforced` until app-level keys exist; edge rules are separate.
- Owner must create/enable the rule in the Cloudflare dashboard (agents do not change account security settings).
