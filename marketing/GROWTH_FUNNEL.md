# Growth funnel (WA era)

**Dept:** Marketing + Engineering + Research · **Date:** 4 December 2026 (Europe/London)  
**Objective:** Growth — traffic → measurement → search → acquisition → conversion  
**WA:** Owner reports Cloudflare Web Analytics collecting for `ukcompanyintelligence.com`

---

## Funnel stages

| Stage | Definition | Primary measure today | Gap |
|---|---|---|---|
| **Awareness** | Impression / SERP / listing | GSC (Owner) + directory drafts | Apex 521; tip undeployed |
| **Visit** | HTML pageview | **CF Web Analytics** (zone) | Worker beacon needs `CF_WEB_ANALYTICS_TOKEN` + tip deploy for full HTML coverage |
| **Explore** | Landers / OpenAPI / llms | WA top pages + `/metrics` after deploy | Landers 404 on live tip |
| **Try** | Homepage demo / risk curl | WA `/` + `/v1/company/risk` via `/metrics` | `/metrics` 404 until deploy |
| **Integrate** | Repeat risk/changes calls | `/metrics` routes | Same |
| **Retain** | Monitoring polls | `/v1/company/changes` volume | After tip deploy |

## Conversion events (no PII)

1. Homepage load → `#try` interaction (proxy: time on `/`)  
2. Successful risk check (proxy: `/v1/company/risk` count in `/metrics`)  
3. OpenAPI / llms fetch (agent discovery)  
4. Lander → demo CTA (after tip deploy)  
5. Changes poll (monitoring adoption)

Do **not** log company numbers in analytics.

## Weekly Auto loop

1. Read WA dashboard (referrers, top paths, countries) — Owner can share screenshots; Auto drafts actions.  
2. After tip deploy: `curl /metrics` → top routes.  
3. SERP spot-check P0 → new lander briefs.  
4. Ship one lander or conversion fix.  
5. Refresh acquisition paste packs if URLs change.

## Conversion improvements shipped (this wave)

- Homepage **Workflows** section with 6 high-intent internal links  
- Dual CTAs on landers (risk + monitoring)  
- MCP vs risk compare page for rising “companies house mcp” demand  
