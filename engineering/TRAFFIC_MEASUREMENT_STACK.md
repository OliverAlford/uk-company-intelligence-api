# Traffic measurement stack (growth objective)

**Dept:** Engineering + Marketing + QA · **Date:** 5 December 2026 (Europe/London)  
**Live API:** `https://api.ukcompanyintelligence.com` (OpenAPI **1.2.0**)  
**Apex:** `https://ukcompanyintelligence.com` **live**  
**WA status:** Zone **collecting**; HTML beacon still needs Owner secret  
**Related:** [`../marketing/GROWTH_FUNNEL.md`](../marketing/GROWTH_FUNNEL.md) · [`WA_WEEKLY_READ.md`](./WA_WEEKLY_READ.md)

---

## Layers

| Layer | Endpoint / tool | Status |
|---|---|---|
| Zone / site visitors | CF Web Analytics dashboard | **Collecting** (Owner) |
| HTML beacon on Worker pages | `CF_WEB_ANALYTICS_TOKEN` + redeploy | **Not in live HTML yet** |
| API popularity | `GET /metrics` (pathname only) | **Live 200** |
| Ops | Workers Observability | Live |
| Search | Google Search Console | Owner verify (apex ready) |
| Acquisition | UTM on apex/api. links | Paste packs ready |

## Owner follow-up (measurement completeness)

1. GSC domain verify + sitemap submit.  
2. `wrangler secret put CF_WEB_ANALYTICS_TOKEN` + redeploy so HTML emits beacon.  
3. Merge PR #26 + redeploy for newest lander paths in WA top pages.

## Probe / smoke

```bash
npm run probes -- --base https://api.ukcompanyintelligence.com --strict

curl -sS https://api.ukcompanyintelligence.com/v1/company/risk?number=13508008 | head
curl -sS https://api.ukcompanyintelligence.com/metrics
curl -sS https://api.ukcompanyintelligence.com/sitemap.xml | head
curl -sS https://api.ukcompanyintelligence.com/ | grep -F cloudflareinsights || echo "no beacon"
curl -sS https://ukcompanyintelligence.com/ | grep -F cloudflareinsights || echo "no beacon on apex"
```

## Honesty

No company numbers in committed WA notes. No revenue claims from visits alone.
