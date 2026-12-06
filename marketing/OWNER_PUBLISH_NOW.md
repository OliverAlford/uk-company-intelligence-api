# Owner publish now (post-launch)

**Date:** 4 December 2026 (Europe/London)  
**Live:** apex + api. **200** · tip OpenAPI 1.2.0  
**Do not publish until GSC is at least started** (sitemap can wait minutes after verify).

## Ordered Owner actions

| # | Action | Exact next step | Done when |
|---|---|---|---|
| 1 | **GSC** | Domain property `ukcompanyintelligence.com` + TXT · submit `https://ukcompanyintelligence.com/sitemap.xml` | Verified + sitemap Success |
| 2 | **WA + redeploy** | `npx wrangler secret put CF_WEB_ANALYTICS_TOKEN` then deploy Worker `company-api` from `main` (lands #26/#27/#29 landers + #28 CTA + HTML beacon) | View-source shows `beacon.min.js`; inventory curls 200; monitoring CTA no longer self-links |
| 3 | **Publish** | Prefer apex UTMs from paste packs | Live URLs |

**Done:** PR #26 (`d5651ae`, UCI-32). PR #27 (`a57cd92`, UCI-38). PR #28 CTA (`358c16c`, UCI-39). PR #29 logistics (`cced51d`, UCI-40). Auto no longer pushes closed post26/post27 branches; continues on `cursor/auto-queue-growth-post29-11b4`. Live still needs Owner redeploy for merged landers + #28 CTA.

## Paste pack index

| Channel | File |
|---|---|
| Dev.to | `DEVTO_ARTICLE_DRAFT.md` |
| Hashnode | `HASHNODE_ARTICLE_DRAFT.md` |
| Show HN | `SHOW_HN_NARRATIVE.md` |
| LinkedIn | `LINKEDIN_LAUNCH_POST.md` |
| X | `X_LAUNCH_POST.md` |
| Product Hunt | `PRODUCT_HUNT_DRAFT.md` |
| Directories / IH / Reddit | `ACQUISITION_PASTE_PACKS.md` |

## Honesty (every channel)

No payment live · not affiliated with Companies House · not a credit score · free during beta.


## Fast verify after merge+redeploy

Run these from shell:

```bash
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/guides/uk-company-insolvency-check
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/guides/free-uk-company-api
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/compare/experian-alternative
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/uk-bulk-company-screening
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/compare/creditsafe-alternative
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/guides/uk-company-watchlist-api
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/guides/uk-company-compare-api
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/guides/uk-company-red-flags-api
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/guides/uk-company-dormant-check
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/guides/uk-company-decision-api
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/guides/uk-company-alerts-api
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/guides/uk-company-filing-history-api
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/guides/uk-company-health-api
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/guides/uk-company-report-api
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/guides/uk-company-officers-api
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/guides/uk-company-timeline-api
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/guides/uk-company-summary-api
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/guides/uk-company-analysis-api
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/guides/uk-company-strengths-api
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/guides/uk-company-active-check
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/guides/uk-company-bulk-csv-api
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/guides/uk-company-psc-api
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/guides/uk-company-directors-api
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/guides/uk-company-watchlist-csv-api
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/guides/uk-company-watchlist-report-api
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/guides/uk-company-page-api
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/guides/uk-company-changes-api
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/fintech-kyb-onboarding
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/marketplace-seller-vetting
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/procurement-vendor-screening
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/insurance-underwriting-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/property-landlord-company-check
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/legal-entity-verification
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/bank-account-opening-kyb
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/compare/kompany-alternative
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/lending-counterparty-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/construction-subcontractor-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/logistics-carrier-vetting
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/trade-credit-screen
```

Expect `200` on #26/#27/#29 tip paths after redeploy. Trade-credit lands when the follow-on growth PR merges + redeploy. After #28 redeploy, `/use-cases/uk-company-monitoring-api` secondary CTA → `/guides/uk-company-changes-api` (not self).
