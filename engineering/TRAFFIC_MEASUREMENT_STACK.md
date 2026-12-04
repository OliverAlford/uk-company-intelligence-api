# Traffic measurement stack (growth objective)

**Dept:** Engineering + Marketing + QA · **Date:** 4 December 2026 (Europe/London)  
**Live API:** `https://api.ukcompanyintelligence.com`  
**WA status:** Owner reports **Cloudflare Web Analytics collecting** for `ukcompanyintelligence.com`  
**Related:** [`../marketing/GROWTH_FUNNEL.md`](../marketing/GROWTH_FUNNEL.md)

---

## Layers

| Layer | Endpoint / tool | Status |
|---|---|---|
| Zone / site visitors | CF Web Analytics dashboard | **Collecting** (Owner) |
| HTML beacon on Worker pages | `CF_WEB_ANALYTICS_TOKEN` + tip deploy | **Not in live HTML yet** — tip still OpenAPI 1.1.0; no beacon script on api. homepage |
| API popularity | `GET /metrics` (pathname only) | **404** until PR #25 deploy |
| Ops | Workers Observability | Live |
| Search | Google Search Console | Owner verify after apex |
| Acquisition | UTM on api. links | Paste packs ready |

## Owner follow-up (measurement completeness)

1. Confirm the WA site token matches the zone / hostname you care about (`api.` and apex).  
2. After merge of PR #25: `wrangler secret put CF_WEB_ANALYTICS_TOKEN` + redeploy so HTML pages emit the beacon (code already in tip).  
3. Apex attach so human SEO host stops returning 521.

## Probe / smoke

```bash
npm run probes -- --base https://api.ukcompanyintelligence.com
# After deploy of current tip:
npm run probes -- --base https://api.ukcompanyintelligence.com --strict

curl -sS https://api.ukcompanyintelligence.com/v1/company/risk?number=13508008 | head
curl -sS https://api.ukcompanyintelligence.com/metrics   # expect 200 after deploy
curl -sS https://api.ukcompanyintelligence.com/sitemap.xml | head
# Beacon check (after secret + deploy):
curl -sS https://api.ukcompanyintelligence.com/ | grep -F cloudflareinsights || echo "no beacon"
```

## KPI read path (weekly)

Follow [`WA_WEEKLY_READ.md`](./WA_WEEKLY_READ.md).

1. **WA dashboard** → visits, referrers, top pages, bounce proxy  
2. **`/metrics`** (post-deploy) → `/`, `/v1/company/risk`, `/v1/company/changes`, landers  
3. **GSC** (post-verify) → queries → Research SERP → new landers  
4. **UTM campaigns** → which listing/article drove visits (WA referrer + UTM where available)

## Honesty

No company numbers in analytics. No payment/revenue claims from WA or `/metrics`.
