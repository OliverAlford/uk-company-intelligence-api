# Analytics setup plan — brand host

**Dept:** Marketing + Engineering + QA · **Date:** 4 December 2026 (Europe/London)  
**Gate:** Owner §3 for Web Analytics **token value**; measurement design is Auto  
**Primary host (purchased):** `ukcompanyintelligence.com` (+ `api.` for API traffic)  
**Checklist:** [`DOMAIN_ANALYTICS_CHECKLIST.md`](./DOMAIN_ANALYTICS_CHECKLIST.md) · **Index:** [`DOMAIN_CUTOVER.md`](./DOMAIN_CUTOVER.md)

---

## Stack (unchanged recommendation)

| Layer | Tool | Purpose |
|---|---|---|
| **Visitor (HTML)** | Cloudflare Web Analytics (cookieless) | Page views, referrers, top paths |
| **Product / API** | In-Worker `GET /metrics` | Pathname counters; no company numbers |
| **Ops** | Workers Observability | Errors, CPU, status codes |
| **Search** | Google Search Console (separate plan) | Queries, coverage |
| **Reject for now** | GA4, Meta pixel, paid SEO suites | Consent / OpEx / overkill |

## Owner steps (Web Analytics)

1. Cloudflare → **Web Analytics** → Add site.  
2. Hostname: **`ukcompanyintelligence.com`** (and optionally `api.ukcompanyintelligence.com` if WA allows multi-host / second site).  
3. Copy site token / beacon snippet to Engineering via Owner-approved secret channel (not chat paste into public PR).  
4. Engineering wires beacon **only** into HTML (`home.ts`, `landers.ts`) behind env/placeholder — never into JSON bodies.  
5. CSP: allow WA script host (`static.cloudflareinsights.com` or current CF docs) on HTML responses only; keep JSON `default-src 'none'`.  
6. QA: honesty + CSP regression; confirm no company numbers / query strings in analytics payloads.

### Interim (before brand DNS)

Optional: add workers.dev hostname to WA **only if** CF accepts it and Owner still wants early visitor signal. Prefer waiting for brand host to avoid re-keying.

## Agent-safe now (no token)

| Task | Status |
|---|---|
| `/metrics` path counters | Ship / keep green |
| UTM conventions + future brand base templates | This PR |
| WA beacon **placeholder** / docs only | No live token |
| KPI definitions (visits → risk call → changes poll) | Marketing + CEO |

## Funnel metrics (privacy-safe)

| Stage | Signal |
|---|---|
| Discover | GSC impressions / WA lander views |
| Land | WA top pages (`/`, `/use-cases/*`, `/guides/*`) |
| Activate | `/metrics` counts for `/v1/company/risk` |
| Retain | `/metrics` for `/v1/company/changes` + repeat Worker volume |
| Convert | Deferred until payments — do not invent revenue analytics |

## Explicit non-goals

- Fingerprinting, session replay, heatmaps  
- Storing company numbers in any analytics tool  
- Cookie banners (stay cookieless)

## Escalation

Only escalate for: creating WA site, handing token value, paid analytics vendors.
