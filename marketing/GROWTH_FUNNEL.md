# Growth funnel (WA era)

**Dept:** Marketing + Engineering + Research · **Date:** 5 December 2026 (Europe/London) · **Updated:** 09:00 UTC  
**Objective:** Growth — traffic → measurement → search → acquisition → conversion  
**WA:** Zone collecting for `ukcompanyintelligence.com`; HTML beacon still needs Owner `CF_WEB_ANALYTICS_TOKEN` + redeploy  
**API tip:** apex + `api.` live (OpenAPI 1.2.0); PR #26 landers wait on merge+redeploy

---

## Funnel stages

| Stage | Definition | Primary measure today | Gap |
|---|---|---|---|
| **Awareness** | Impression / SERP / listing | GSC (Owner) + directory drafts | GSC not verified; listings unpublished |
| **Visit** | HTML pageview | CF Web Analytics (zone) | Worker beacon secret missing |
| **Explore** | Landers / OpenAPI / llms | WA top pages + `/metrics` | Newest landers (PR #26) still undeployed |
| **Try** | Homepage demo / risk curl | WA `/` + `/metrics` risk counts | — tip live |
| **Integrate** | Repeat risk/changes calls | `/metrics` routes | — tip live |
| **Retain** | Monitoring polls | `/v1/company/changes` volume | Encourage after publish |

## Conversion events (no PII)

1. Homepage load → `#try` interaction  
2. Successful risk check (`/v1/company/risk` via `/metrics`)  
3. OpenAPI / llms fetch (agent discovery)  
4. Lander → demo CTA  
5. Changes poll (monitoring adoption)  
6. Demo → Agent guide / Monitor next links

Do **not** log company numbers in analytics.

## Weekly Auto loop

1. Read WA (Owner share or screenshots) → draft CTA/lander actions.  
2. `curl /metrics` on api. → top routes.  
3. SERP spot-check → new briefs.  
4. Ship one lander or conversion fix on PR #26 (or successor).  
5. Refresh acquisition packs if URLs change.

## Conversion improvements shipped

- Homepage Workflows (9 curated cards) + hero Free API CTA  
- Dual CTAs on every lander (risk + monitoring + OpenAPI)  
- Related-nav internal links (Free API / Insolvency / CH-for-agents / AI agents)  
- Demo verdict: Changes + OpenAPI + Monitor + Agent + Free API + Insolvency + Search  
- Wave-3/4 landers on PR #26 (bureau alts, insolvency, free API, bulk, OC, search, PSC change, …)  
- MCP default base → `api.ukcompanyintelligence.com`  

