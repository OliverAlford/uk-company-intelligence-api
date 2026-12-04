# Traffic visibility — Engineering × Marketing playbook

**Priority:** P1 (CEO lock, 4 December 2026, Europe/London)  
**Stack:** Cloudflare-native — see [`ANALYTICS.md`](../ANALYTICS.md) + [`TRAFFIC_MEASUREMENT_PLAN.md`](../TRAFFIC_MEASUREMENT_PLAN.md)  
**Rule:** No company numbers, raw IPs, or full search queries in anything we store or publish.

---

## Who owns what

| Need | Engineering | Marketing |
|---|---|---|
| Unique visitors / bounce / HTML top pages | WA beacon on HTML when `CF_WEB_ANALYTICS_TOKEN` set | Read CF Web Analytics weekly; never invent user counts from `/metrics` alone |
| Traffic sources | `/metrics.referrers` + WA | UTM on every campaign/listing link (`UTM_CONVENTIONS.md`) |
| Most visited pages | `/metrics.popular_pages` + WA | Use for content priority (next lander / CTA polish) |
| Search traffic | `referrers` keys `search:*` now | Search Console after Owner domain; until then treat `search:*` as directional |
| Conversions | `/metrics.conversions` on risk/changes 2xx | Primary KPI narrative: risk OK = conversion |

---

## Conversion definitions (product)

| Priority | Event | How counted |
|---|---|---|
| **P1** | Successful company risk check | `GET /v1/company/risk` → HTTP 2xx → `/metrics.conversions["/v1/company/risk:ok"]` |
| **P2** | Successful monitoring poll | `GET /v1/company/changes` → 2xx → `.../changes:ok` |
| **P3** | Demo activation (later) | Optional client event; not required for P1 stack |

Do **not** count `/search`, OpenAPI, or lander views alone as conversions.

---

## Campaign link template (Marketing)

Base (temporary until domain): `https://company-api.ukcompanyintel.workers.dev`

```text
{base}/?utm_source={source}&utm_medium={medium}&utm_campaign=wave1_beta&utm_content=cta_try
{base}/use-cases/agent-tools?utm_source={source}&utm_medium=listing&utm_campaign=wave1_beta
{base}/guides/companies-house-risk-api?utm_source={source}&utm_medium=article&utm_campaign=wave1_beta
```

Allowlisted `utm_source` values (must match Eng allowlist):  
`rapidapi`, `awesome_agents`, `mcp_dir`, `devto`, `hashnode`, `hn`, `ph`, `linkedin`, `x`, `manual`, `google`, `bing`, `reddit`, `producthunt`, `companystack_compare`.

---

## Monday KPI pull (5 minutes)

1. Cloudflare → Web Analytics (visitors, top pages, referrers) — if token live  
2. `curl -sS {base}/metrics | jq '{popular_pages,referrers,utm_sources,conversions}'`  
3. Paste into [`KPI_DASHBOARD.md`](../KPI_DASHBOARD.md) traffic row  
4. Flag honesty: no “X users” from isolate counters alone  

---

## Owner asks (do not block Auto)

1. Create Cloudflare Web Analytics site → `wrangler secret put CF_WEB_ANALYTICS_TOKEN` → redeploy  
2. Deploy current Worker so `/metrics` v2 is live  
3. Later: custom domain → Search Console for query-level search visibility  
