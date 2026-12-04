# KV shared cache spike (free tier) — design

**Dept:** Engineering · **Backlog:** T071 · **Auto:** Yes · **Implement binding:** later (Owner only if paid plan needed)

## Problem

Today Companies House responses are cached **in-isolate** (`CompaniesHouse` Map). Cold starts and multi-colo traffic re-hit the shared CH 600/5min quota.

## Goal

Optional shared cache across isolates for **profile / filings / charges / insolvency** GETs, with:

- Short TTLs (e.g. profile 5–15 min; filings 2–5 min)
- Keys that never include end-user PII beyond the public company number (already public register data)
- Graceful fallback to live CH on KV miss/error
- Free-tier friendly write rate (coalesce; no write-on-every-hit)

## Proposed shape

```
KV key:  ch:v1:{resource}:{company_number}
value:   { fetched_at, status, body }  // body = upstream JSON string
TTL:     KV expirationTtl seconds
```

| Resource | Key suffix | Suggested TTL |
|---|---|---|
| profile | `profile` | 900s |
| filings | `filings` | 300s |
| charges | `charges` | 600s |
| insolvency | `insolvency` | 600s |

## Wire-up (when unlocked)

1. Add optional `[[kv_namespaces]]` binding `CH_CACHE` in `wrangler.toml` (empty / preview first).
2. Pass binding into `CompaniesHouse` constructor; keep Map as L1.
3. Feature flag env `CH_CACHE_KV=1` so prod can stay off until QA Go.
4. Metrics: increment isolate counters for `kv_hit` / `kv_miss` (pathname-only; no numbers in `/metrics` keys — use aggregate counters).

## Free-tier constraints

- Prefer `expirationTtl` over unbounded growth
- Avoid KV write on cache hit; write only on successful upstream fetch
- Batch routes already concurrency-capped (4); KV reduces duplicate upstream across isolates, not within one request’s Map

## Safety / Owner

- Creating a **free** KV namespace + binding is operational, not §3 billing — still treat first prod bind as Quality Go + deploy after merge.
- Paid Workers/KV overage → Owner §3.
- Never cache error responses longer than ~30s (avoid sticky 429/5xx).

## Non-goals

- Cross-account cache sharing
- Caching search results long-term (more volatile; separate spike)
- Replacing `/v1/company/changes` polling with push
