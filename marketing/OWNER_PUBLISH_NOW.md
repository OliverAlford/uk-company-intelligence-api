# Owner publish now (post-launch)

**Date:** 4 December 2026 (Europe/London)  
**Live:** apex + api. **200** · tip OpenAPI 1.2.0  
**Do not publish until GSC is at least started** (sitemap can wait minutes after verify).

## Ordered Owner actions

| # | Action | Exact next step | Done when |
|---|---|---|---|
| 1 | **GSC** | Domain property `ukcompanyintelligence.com` + TXT · submit `https://ukcompanyintelligence.com/sitemap.xml` | Verified + sitemap Success |
| 2 | **WA secret** | Create WA site token → `npx wrangler secret put CF_WEB_ANALYTICS_TOKEN` → redeploy `company-api` | `GET /status` → `measurement.wa_beacon_configured: true` + view-source `beacon.min.js` |
| 3 | **Google Ads ID** | `npx wrangler secret put GOOGLE_ADS_ID` (`AW-…`) · optional `GOOGLE_ADS_CONVERSION_LABEL` → redeploy | `/status` → `google_ads_configured: true` |
| 4 | **LinkedIn Insight** | `npx wrangler secret put LINKEDIN_PARTNER_ID` (digits) → redeploy | `/status` → `linkedin_insight_configured: true` |
| 5 | **Publish** | Prefer apex UTMs from paste packs | Live URLs |

**Done:** Launch readiness ≥95 (`/privacy`, `/terms` + footers; tip after #53–#59). Auto growth on `cursor/auto-queue-growth-post75-11b4` (demolition). Confirm WA dashboard hits. Ads secrets optional (out of growth path).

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
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/saas-vendor-risk
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/recruitment-agency-vetting
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/ecommerce-merchant-vetting
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/franchisee-company-check
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/hospitality-supplier-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/facilities-management-vendor
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/healthcare-supplier-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/education-supplier-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/energy-supplier-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/cleaning-contractor-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/manufacturing-supplier-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/charity-grantee-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/waste-management-contractor
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/it-msp-vendor
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/accounting-practice-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/legal-practice-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/security-guarding-contractor
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/catering-supplier-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/pest-control-contractor
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/electrical-contractor-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/plumbing-contractor-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/scaffolding-contractor-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/roofing-contractor-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/fire-protection-contractor-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/painting-decorating-contractor-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/glazing-contractor-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/hvac-contractor-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/landscaping-contractor-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/groundworks-contractor-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/joinery-contractor-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/plastering-contractor-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/tiling-contractor-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/bricklaying-contractor-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/floor-fitting-contractor-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/drylining-contractor-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/carpentry-contractor-screen
curl -sS -o /dev/null -w "%{http_code}\n" https://api.ukcompanyintelligence.com/use-cases/demolition-contractor-screen
```

**Verified 2026-12-06 ~23:58 UTC after #75 redeploy:** tip landers incl. carpentry-contractor-screen **200**; monitoring CTA → changes guide; CSP Insights allowed; nav “How it decides” → unique `#verdict`. Demolition path lands when follow-on growth PR merges + redeploy.
