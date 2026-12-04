# Analytics — simplest traffic monitoring stack

**Updated:** 4 December 2026 (Europe/London) — P1 traffic visibility  
**Owner gate:** Cloudflare Web Analytics token + (later) custom domain for Search Console  
**Rule:** No company numbers, query strings, or client IPs in any counter we store.  
**Marketing ops:** [`marketing/TRAFFIC_VISIBILITY.md`](./marketing/TRAFFIC_VISIBILITY.md)

## Requirement → Cloudflare-native answer

| Requirement | Simplest CF-native answer |
|---|---|
| Visitor tracking | **Cloudflare Web Analytics** (cookieless beacon) |
| Traffic source tracking | WA referrers + `/metrics.referrers` / `utm_sources` |
| Most visited pages | WA top pages + `/metrics.popular_pages` |
| Search traffic visibility | WA / `search:*` referrers now; **Search Console** after Owner domain |
| Conversion tracking | `/metrics.conversions` for risk/changes 2xx |

---

## Audit (before this change)

| Capability | Status | What existed |
|---|---|---|
| **Visitor tracking** | Missing | No beacon, no unique visitors, no sessions |
| **Traffic / popular pages** | Partial | `GET /metrics` pathname counts (per-isolate); Cloudflare Workers observability for volume/errors |
| **Referrals / UTMs** | Docs only | `marketing/UTM_CONVENTIONS.md` — not recorded in-product |
| **Search traffic** | Missing | Needs Search Console (Owner domain) +/or WA referrers |
| **Conversions** | Missing | Risk/changes hits counted only as undifferentiated routes |

---

## Stack (ship now — free)

```text
HTML visitors  →  Cloudflare Web Analytics (beacon when CF_WEB_ANALYTICS_TOKEN set)
API + funnels  →  GET /metrics  (routes, popular_pages, referrers, utm_sources, conversions)
Ops           →  Cloudflare Workers Observability (already on)
SEO demand    →  Google/Bing Search Console  (Owner domain — deferred)
```

**Rejected for now:** GA4, Meta pixel, paid SEO suites, self-hosted Umami/Plausible.

### What each layer answers

| Question | Source |
|---|---|
| Unique visitors / bounce / top pages (HTML) | Cloudflare Web Analytics |
| Popular pages (HTML paths) | `/metrics.popular_pages` + WA |
| Referrals | `/metrics.referrers` (`search:*`, `social:*`, `referral:*`, `direct`) + WA |
| Campaign / listing attribution | `/metrics.utm_sources` (allowlisted) |
| Search traffic | WA search referrers now; Search Console after domain |
| Conversions | `/metrics.conversions` — `/v1/company/risk:ok` and `/v1/company/changes:ok` |

Primary conversion KPI: **successful `GET /v1/company/risk` (2xx)** after a lander or homepage visit.

---

## Owner: enable visitors (≈5 minutes)

1. Cloudflare Dashboard → **Web Analytics** → Add site (workers.dev host interim OK if accepted; prefer final domain).
2. Copy the site **token**.
3. Set Worker secret/var:

```bash
npx wrangler secret put CF_WEB_ANALYTICS_TOKEN
```

4. Redeploy. HTML responses inject the cookieless beacon and widen CSP for `static.cloudflareinsights.com` only when the token is present.

Until then, `/metrics` still tracks pages, referrers, UTMs, and conversions without any Owner action.

---

## `/metrics` shape (api_version 2)

```json
{
  "api_version": "2",
  "scope": "per_isolate_memory",
  "total_requests": 0,
  "routes": { "/v1/company/risk": 0 },
  "popular_pages": { "/": 0 },
  "referrers": { "direct": 0, "search:google.com": 0 },
  "utm_sources": { "devto": 0 },
  "conversions": { "/v1/company/risk:ok": 0 },
  "search_traffic_hint": "...",
  "disclaimer": "..."
}
```

Limits: isolate-local memory; resets on deploy/cold start; not cross-colo; not a billing meter.

---

## Engineering notes

- Beacon helper: `src/lib/analytics.ts`
- Counters: `src/lib/metrics.ts` (`recordRoute`, `recordTraffic`, `recordConversion`)
- HTML CSP expands only when token set (`HTML_CSP_WITH_WEB_ANALYTICS`)
- `Referrer-Policy: no-referrer` on our responses does not block inbound `Referer` from other sites
