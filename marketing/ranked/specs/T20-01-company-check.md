# T20-01 — `/company-check` (build now)

**traffic_score:** 92 (highest LP intent in ranked pack)  
**Primary keyword:** `company check`  
**Status:** Ready for Engineering  
**Data:** also in `../top-20-landing-pages.json` as `T20-01`

## Why first among traffic LPs

Highest estimated commercial/navigational capture after brand tools. Converts “company check” browsers into `/v1/company/risk` users.

## Implement

1. Add static route `GET/HEAD /company-check` → HTML from renderer or dedicated page module.
2. Use locked fields from JSON (`seo_title`, `h1`, `hero_sub`, `faq`, `modules`).
3. Demo: reuse `/app.js`.
4. Internal links: from `/` nav (“Company check”), to `/uk-company-risk-api`, `/check-company-number`.
5. Add to `/sitemap.xml`.

## SEO locked

| Field | Value |
|---|---|
| Title | Company Check (UK) with Risk Verdicts \| UKCI |
| H1 | Company check for UK limited companies |
| Meta | A UK company check that returns concern, action, and evidence-linked flags — built for humans and AI agents. |

## Acceptance

- [ ] 200 HTML, exact H1
- [ ] Demo works (00445790, 13508008)
- [ ] States not affiliated with Companies House
- [ ] Does not claim credit score
- [ ] Linked from homepage
- [ ] In sitemap
