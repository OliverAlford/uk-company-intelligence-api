# PR #26 lander inventory (pre-merge)

**Dept:** Research / Eng · **Date:** 5 December 2026 (Europe/London) · **Tip SHA:** see PR #26  
**Live tip:** many first-wave landers 200; wave-3/4 still **404** until merge+redeploy  
**Merge-ready:** CI green; Owner soft-gate only (merge + redeploy Worker `company-api`)

## Already useful on live tip (examples)

- `/use-cases/agent-tools`, supplier-vetting, monitoring, risk/compare pages from #25 deploy

## Added on PR #26 (need merge + redeploy)

| Path | Intent |
|---|---|
| `/guides/uk-company-dissolved-check` | dissolved / not-trading |
| `/guides/uk-company-director-changes-api` | officer churn monitoring |
| `/compare/companies-house-webhook-alternative` | poll vs webhook |
| `/guides/uk-company-charges-api` | charges monitoring |
| `/guides/uk-registered-office-change-api` | office moves |
| `/guides/uk-company-name-change-api` | name changes |
| `/use-cases/uk-due-diligence-api` | register DD layer |
| `/guides/uk-company-administration-check` | administration |
| `/guides/uk-company-receivership-check` | receivership |
| `/guides/uk-voluntary-strike-off-check` | voluntary strike-off |
| `/guides/uk-company-status-check-api` | company status → verdict |
| `/compare/creditsafe-alternative` | credit-product alternative positioning |
| `/guides/uk-company-insolvency-check` | insolvency umbrella (liq/admin/receivership) |
| `/compare/dun-bradstreet-alternative` | D&B alternative positioning |
| `/compare/experian-alternative` | Experian alternative positioning |
| `/guides/free-uk-company-api` | free-during-beta agent API |
| `/use-cases/uk-bulk-company-screening` | bulk screen → verdict funnel |
| `/compare/opencorporates-alternative` | OpenCorporates alternative positioning |
| `/guides/uk-compulsory-strike-off-check` | compulsory strike-off / Gazette |
| `/guides/companies-house-api-for-agents` | CH data shaped for agents |
| `/guides/uk-company-search-api` | search → risk funnel |
| `/guides/uk-psc-change-monitoring` | PSC / control change polling |
| `/guides/uk-officer-appointment-api` | officer appointment / resignation |
| `/guides/liquidation-never-low-risk` | honesty: not-active never Low |
| `/compare/companies-house-raw-vs-verdict` | raw CH JSON vs agent verdict |
| `/guides/uk-company-incorporation-check` | incorporation / register existence |
| `/guides/uk-company-not-active-check` | not-active status umbrella |
| `/guides/uk-company-watchlist-api` | named watchlist screening (no server storage) |
| `/guides/uk-company-compare-api` | side-by-side compare (2–20) |
| `/guides/uk-company-red-flags-api` | adverse findings / redflags endpoint |
| `/guides/uk-company-dormant-check` | dormant register status + filing signals |
| `/guides/uk-company-decision-api` | decision + strengths/red-flags shape |
| `/guides/uk-company-alerts-api` | current alerts / strike-off + insolvency filings |
| `/guides/uk-company-filing-history-api` | recent filing-history items (/filings) |
| `/guides/uk-company-health-api` | filing-compliance health (/health) |
| `/guides/uk-company-report-api` | combined report (/report) |
| `/guides/uk-company-officers-api` | officers + directors list endpoints |
| `/guides/uk-company-timeline-api` | incorporation / PSC / officer / filing timeline |
| `/guides/uk-company-summary-api` | profile summary (/summary) |
| `/guides/uk-company-analysis-api` | health + plain-English analysis (/analysis) |
| `/guides/uk-company-strengths-api` | positive findings for active companies (/strengths) |
| `/guides/uk-company-active-check` | active register status + risk gate |
| `/guides/uk-company-bulk-csv-api` | /bulk-csv spreadsheet export |
| `/guides/uk-company-psc-api` | /psc persons with significant control |
| `/guides/uk-company-directors-api` | /directors current + resigned |
| `/guides/uk-company-watchlist-csv-api` | /watchlist-csv spreadsheet export |
| `/guides/uk-company-watchlist-report-api` | /watchlist-report link handoff |
| `/guides/uk-company-page-api` | /company-page HTML + /company/{number} |
| `/guides/uk-company-changes-api` | /v1/company/changes digest |
| `/use-cases/fintech-kyb-onboarding` | fintech/payments KYB gate flow |
| `/use-cases/marketplace-seller-vetting` | marketplace seller activation gate |
| `/use-cases/procurement-vendor-screening` | procurement shortlist + post-award poll |
| `/use-cases/insurance-underwriting-screen` | pre-bind register screen |
| `/use-cases/property-landlord-company-check` | corporate landlord lease gate |
| `/use-cases/legal-entity-verification` | search → summary → risk gate |
| `/use-cases/bank-account-opening-kyb` | business bank KYB gate |
| `/compare/kompany-alternative` | UK-scope vs multi-jurisdiction KYB |
| `/use-cases/lending-counterparty-screen` | pre-lend register screen (post-#26 growth PR) |
| `/use-cases/construction-subcontractor-screen` | construction subcontractor register screen (post-#26 growth PR) |
| `/use-cases/logistics-carrier-vetting` | logistics/haulage carrier register vetting (PR #29) |
| `/use-cases/trade-credit-screen` | trade credit register screen (PR #30; live after 2026-12-06 redeploy) |
| `/use-cases/saas-vendor-risk` | SaaS vendor register risk (PR #31; live after 2026-12-06 redeploy) |
| `/use-cases/recruitment-agency-vetting` | Recruitment agency register vetting (PR #32; live after 2026-12-06 redeploy) |
| `/use-cases/ecommerce-merchant-vetting` | Ecommerce merchant register vetting (PR #35; live after 2026-12-06 redeploy) |
| `/use-cases/franchisee-company-check` | Franchisee register company check (PR #36; live after 2026-12-06 redeploy) |
| `/use-cases/hospitality-supplier-screen` | Hospitality supplier register screen (PR #37; live after 2026-12-06 redeploy) |
| `/use-cases/facilities-management-vendor` | Facilities management vendor register screen (PR #38; live after 2026-12-06 redeploy) |
| `/use-cases/healthcare-supplier-screen` | Healthcare supplier register screen (PR #39; live after 2026-12-06 redeploy) |
| `/use-cases/education-supplier-screen` | Education supplier register screen (PR #40; live after 2026-12-06 redeploy) |
| `/use-cases/energy-supplier-screen` | Energy supplier register screen (PR #41; live after 2026-12-06 redeploy) |
| `/use-cases/cleaning-contractor-screen` | Cleaning contractor register screen (PR #42; live after 2026-12-06 redeploy) |
| `/use-cases/manufacturing-supplier-screen` | Manufacturing supplier register screen (PR #43; live after 2026-12-06 redeploy) |
| `/use-cases/charity-grantee-screen` | Charity grantee register screen (PR #44; live after 2026-12-06 redeploy) |
| `/use-cases/waste-management-contractor` | Waste management contractor register screen (PR #45; live after 2026-12-06 redeploy) |
| `/use-cases/it-msp-vendor` | IT MSP vendor register screen (PR #46; live after 2026-12-06 redeploy) |
| `/use-cases/accounting-practice-screen` | Accounting practice register screen (PR #47; live after 2026-12-06 redeploy) |
| `/use-cases/legal-practice-screen` | Legal practice register screen (PR #48; live after 2026-12-06 redeploy) |
| `/use-cases/security-guarding-contractor` | Security guarding contractor register screen (PR #49; live after 2026-12-06 redeploy) |
| `/use-cases/catering-supplier-screen` | Catering supplier register screen (PR #50; live after 2026-12-06 redeploy) |
| `/use-cases/pest-control-contractor` | Pest control contractor register screen (PR #51; live after 2026-12-06 redeploy) |
| `/use-cases/electrical-contractor-screen` | Electrical contractor register screen (PR #52; live after 2026-12-06 redeploy) |
| `/use-cases/plumbing-contractor-screen` | Plumbing contractor register screen (PR #60; live after 2026-12-06 redeploy) |
| `/use-cases/scaffolding-contractor-screen` | Scaffolding contractor register screen (PR #61; live after 2026-12-06 redeploy) |
| `/use-cases/roofing-contractor-screen` | Roofing contractor register screen (PR #62; live after 2026-12-06 redeploy) |
| `/use-cases/fire-protection-contractor-screen` | Fire protection contractor register screen (PR #63; live after 2026-12-06 redeploy) |
| `/use-cases/painting-decorating-contractor-screen` | Painting decorating contractor register screen (PR #64; live after 2026-12-06 redeploy) |
| `/use-cases/glazing-contractor-screen` | Glazing contractor register screen (PR #65; live after 2026-12-06 redeploy) |
| `/use-cases/hvac-contractor-screen` | HVAC contractor register screen (PR #66; live after 2026-12-06 redeploy) |
| `/use-cases/landscaping-contractor-screen` | Landscaping contractor register screen (PR #67; live after 2026-12-06 redeploy) |
| `/use-cases/groundworks-contractor-screen` | Groundworks contractor register screen (PR #68; live after 2026-12-06 redeploy) |
| `/use-cases/joinery-contractor-screen` | Joinery contractor register screen (PR #69; live after 2026-12-06 redeploy) |
| `/use-cases/plastering-contractor-screen` | Plastering contractor register screen (PR #70; live after 2026-12-06 redeploy) |
| `/use-cases/tiling-contractor-screen` | Tiling contractor register screen (PR #71; live after 2026-12-06 redeploy) |
| `/use-cases/bricklaying-contractor-screen` | Bricklaying contractor register screen (PR #72; live after 2026-12-06 redeploy) |
| `/use-cases/floor-fitting-contractor-screen` | Floor fitting contractor register screen (PR #73; live after 2026-12-06 redeploy) |
| `/use-cases/drylining-contractor-screen` | Drylining contractor register screen (PR #74; live after 2026-12-06 redeploy) |
| `/use-cases/carpentry-contractor-screen` | Carpentry contractor register screen (PR #75; live after 2026-12-06 redeploy) |
| `/use-cases/demolition-contractor-screen` | Demolition contractor register screen (post-#75 growth PR) |

## Owner verify after redeploy

See curl block in [`../marketing/OWNER_PUBLISH_NOW.md`](../marketing/OWNER_PUBLISH_NOW.md).