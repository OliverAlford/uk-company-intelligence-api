# Traffic measurement stack (post api. bind)

**Dept:** Engineering + Marketing + QA · **Date:** 4 December 2026 (Europe/London)  
**Live API:** `https://api.ukcompanyintelligence.com`  
**Plan:** [`../research/POST_BIND_EXECUTION_PLAN.md`](../research/POST_BIND_EXECUTION_PLAN.md)

---

## Layers

| Layer | Endpoint / tool | Needs |
|---|---|---|
| API popularity | `GET /metrics` (pathname only) | **Deploy PR #25** (404 on live tip today) |
| Ops | Workers Observability | Live now |
| Visitors | CF Web Analytics beacon | Owner `CF_WEB_ANALYTICS_TOKEN` + redeploy |
| Search | Google Search Console | Apex attach + Owner verify |
| Acquisition | UTM on api. links | Auto drafts ready |

## Probe / smoke (anyone)

```bash
# Brand API host (live custom domain)
npm run probes -- --base https://api.ukcompanyintelligence.com
# After deploy of current tip, require strict:
npm run probes -- --base https://api.ukcompanyintelligence.com --strict

curl -sS https://api.ukcompanyintelligence.com/v1/company/risk?number=13508008 | head
curl -sS https://api.ukcompanyintelligence.com/metrics   # expect 200 after deploy
curl -sS https://api.ukcompanyintelligence.com/sitemap.xml | head
```

## KPI read path (weekly)

1. `/metrics` → top paths (`/`, `/v1/company/risk`, `/v1/company/changes`, landers)  
2. WA dashboard → referrers / top pages (when token live)  
3. GSC → queries → Research SERP → new landers  

## Honesty

No company numbers in analytics. No payment/revenue claims from WA or `/metrics`.
