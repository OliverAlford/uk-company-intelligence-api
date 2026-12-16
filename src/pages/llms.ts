export const LLMS_TXT = `# UK Company Intelligence API

> Agent-ready UK counterparty risk from Companies House public data. One call returns a decision-ready verdict, evidence-linked flags, and an explicit list of what was not checked.

API base URL (agents/MCP): https://api.ukcompanyintelligence.com
Website: https://ukcompanyintelligence.com
OpenAPI 3.1: https://api.ukcompanyintelligence.com/openapi.json
llms.txt: https://api.ukcompanyintelligence.com/llms.txt
Preview fallback: https://company-api.ukcompanyintel.workers.dev/
MCP scaffold (stdio): see repo mcp/README.md — tools uk_company_search + uk_company_risk + uk_company_changes
Cost: free during beta. No payment protocol (x402 or otherwise) is implemented; do not send payment headers.
Auth: none.

## Why this API
- Built for agents and KYB-style counterparty checks, not a human BI dashboard.
- Liquidation / not-active companies are never rated low concern or standard_checks.
- Every adverse flag cites the Companies House field or filing it came from.
- Monitoring is poll-based (/v1/company/changes) — no webhooks, low OpEx.

## Start here
GET /v1/company/risk?number=00445790
- verdict.concern: low | elevated | high | severe | not_trading | not_assessed
- verdict.action: standard_checks | review | escalate
- flags[]: code, severity (critical/high/medium/info), title, detail, observed_on, evidence[]
- summary: company_name, company_status, concern, action, coverage (checks_run/checks_total, not_assessed), freshness (generated_at, max_data_age_seconds) - the at-a-glance view
- compliance: LEGACY, kept for compatibility (score is a ratio of register checks passed, not a credit score). Prefer summary and verdict.
- coverage: what was checked, what was not, upstream calls used
- sources: public Companies House URLs to verify each fact

GET /v1/company/changes?number=00445790&since=2025-01-01
- Ranked material changes since since= (ISO date; defaults to last 90 days; max 730 days lookback)
- changes[]: insolvency steps, Gazette/strike-off, director/address/name/control changes, new charges, overdue filing signals
- summary.total and summary.by_severity
- No webhooks; poll for monitoring (max lookback 730 days; default since = last 90 days)

GET /v1/company/risk?number=…&prior_concern=…&include_changes=1&since=…
- Always returns snapshot { concern, action, generated_at } for the next poll
- Optional prior_concern → concern_delta { prior, current, changed, direction, why[] } (stateless; no server history)
- Optional include_changes=1 (or since=) attaches material_changes (cap 10) + changes_summary from the **same** CH load
- Invalid prior_concern → 400 invalid_prior_concern

GET /v1/company/changes — each event: category, severity, why_material, recommended_follow_up, evidence
- Categories: insolvency | strike_off | directors | status | charges | compliance | identity | other
- Follow-ups: escalate | review | monitor | note
- Includes register_status_liquidation / dissolved when applicable
- summary.by_severity + by_follow_up + by_category; digest_etag + If-None-Match → 304

POST|GET /v1/company/risk/bulk — **authoritative product bulk** (max **10** numbers; optional names max 5)
- Same concern/action/flags as /v1/company/risk (filings + charges loaded)
- JSON body { numbers, names?, csv?, format? }, text/csv, or multipart including .xlsx (column A)
- Downloads: /v1/company/risk/bulk.csv and .xlsx
- UI (noindex): /tools/bulk-screen — Upload CSV, Upload Excel (.xlsx column A), paste numbers, Run bulk check; Download CSV/XLSX
- Product tools hub: /tools — also /tools/changes, /tools/compare, /tools/watchlist, /tools/report, /tools/agents
- Homepage Features + Explain-this-result (deterministic, not a chatbot)
- Legacy GET /bulk, /compare, /watchlist: max 20 **light** triage (assessment_depth=light); prefer v1 bulk for evidence; watchlist request-scoped (not stored), concurrency 4
- Watchlist CSV includes Concern, Flags, Suggested_action; UI shows portfolio_insights + Changes links

Weekly retention recipe (no accounts):
1. risk → store snapshot.concern
2. later: risk?prior_concern=<stored>&include_changes=1 → concern_delta.direction + material_changes
3. or poll changes with If-None-Match; 304 = unchanged. Cap fan-out under 90/min default.

GET /search?q=Tesco — resolve a name to a company number first (MCP: uk_company_search).
- UI: /tools/search — name → pick number → risk check
- Agent flow: search → number → /v1/company/risk → optional /v1/company/changes

## Rules you can rely on
- A company that is not active (liquidation, administration, dissolved, etc.) is never Low risk or Proceed. Its legacy compliance score is null ("not assessed") and the verdict says why.
- Missing data is never a pass. Checks are passed: true | false | null.
- Upstream problems return an error status (429 with Retry-After from Companies House when present, 502, 504), never empty data.
- Client abuse protection: per-isolate sliding window — **90/min** default API routes, **20/min** bulk/compare/watchlist (X-UKCI-Client-RateLimit: enforced). Static/docs/status use not_applied. 429 client_rate_limited includes Retry-After. Not billing quotas (commercial.quotas_enforced remains false). Documented in OpenAPI info, README, MCP README, /status.reliability.client_rate_limit_limits.
- /v1/company/changes: why_material on each event; digest_etag + If-None-Match → 304 for poll efficiency; coverage includes filings_window_truncated + poll_hint; profile overdue signals are current register state; administration/receivership detected.
- /status.companies_house: last_upstream_error, circuit, degraded (per-isolate; no company numbers). Production probes workflow alerts on tip failure.
- Response header X-UKCI-Latency-Ms on API responses (wall time for this request).
- MCP: install with npx -y uk-company-risk-mcp (stdio; tools uk_company_search, uk_company_risk, uk_company_changes, uk_company_risk_bulk). No hosted remote MCP URL yet — see engineering/HOSTED_MCP_FEASIBILITY.md.
- Webhooks: not offered; poll /v1/company/changes — see engineering/WEBHOOK_FEASIBILITY.md.
- The same assessment is used by every endpoint (/health, /decision, /report, /compare, /bulk, /watchlist, /v1/company/risk).

## Not covered
Credit scores, solvency, filed accounts figures, director/PSC networks across other companies, CCJs, sanctions, adverse media. Not financial advice. Not affiliated with Companies House.

## Legacy / evidence (compatibility; not the product wedge)
- GET /health, /decision, /redflags, /strengths, /alerts, /analysis, /report ?number=: same assess() views
- GET /summary, /filings, /officers, /directors, /psc, /timeline ?number=: closer to raw Companies House slices
- GET /compare?numbers=a,b and /bulk?numbers=a,b,c: up to 20 companies; prefer risk+changes for agents

## Discoverability
- GET /use-cases/*, /guides/*, /compare/*, /sitemap.xml: human SEO pages (host-agnostic paths)
- High-intent guides: /guides/free-uk-company-api, /guides/uk-company-search-api, /guides/uk-company-watchlist-api, /guides/uk-company-watchlist-csv-api, /guides/uk-company-watchlist-report-api, /guides/uk-company-page-api, /guides/uk-company-changes-api, /guides/uk-company-compare-api, /guides/uk-company-red-flags-api, /guides/uk-company-decision-api, /guides/uk-company-alerts-api, /guides/uk-company-filing-history-api, /guides/uk-company-health-api, /guides/uk-company-report-api, /guides/uk-company-officers-api, /guides/uk-company-directors-api, /guides/uk-company-timeline-api, /guides/uk-company-summary-api, /guides/uk-company-analysis-api, /guides/uk-company-strengths-api, /guides/uk-company-active-check, /guides/uk-company-bulk-csv-api, /guides/uk-company-psc-api, /guides/uk-company-dormant-check, /guides/liquidation-never-low-risk, /guides/uk-company-not-active-check, /guides/uk-company-incorporation-check, /guides/companies-house-api-for-agents, /guides/uk-company-insolvency-check, /guides/uk-officer-appointment-api, /compare/companies-house-raw-vs-verdict, /compare/creditsafe-alternative, /compare/kompany-alternative, /use-cases/uk-bulk-company-screening, /use-cases/uk-due-diligence-api, /use-cases/fintech-kyb-onboarding, /use-cases/bank-account-opening-kyb, /use-cases/lending-counterparty-screen, /use-cases/construction-subcontractor-screen, /use-cases/logistics-carrier-vetting, /use-cases/trade-credit-screen, /use-cases/saas-vendor-risk, /use-cases/recruitment-agency-vetting, /use-cases/ecommerce-merchant-vetting, /use-cases/franchisee-company-check, /use-cases/hospitality-supplier-screen, /use-cases/facilities-management-vendor, /use-cases/healthcare-supplier-screen, /use-cases/education-supplier-screen, /use-cases/energy-supplier-screen, /use-cases/cleaning-contractor-screen, /use-cases/manufacturing-supplier-screen, /use-cases/charity-grantee-screen, /use-cases/waste-management-contractor, /use-cases/it-msp-vendor, /use-cases/accounting-practice-screen, /use-cases/legal-practice-screen, /use-cases/security-guarding-contractor, /use-cases/catering-supplier-screen, /use-cases/pest-control-contractor, /use-cases/electrical-contractor-screen, /use-cases/plumbing-contractor-screen, /use-cases/scaffolding-contractor-screen, /use-cases/roofing-contractor-screen, /use-cases/fire-protection-contractor-screen, /use-cases/painting-decorating-contractor-screen, /use-cases/glazing-contractor-screen, /use-cases/hvac-contractor-screen, /use-cases/landscaping-contractor-screen, /use-cases/groundworks-contractor-screen, /use-cases/joinery-contractor-screen, /use-cases/plastering-contractor-screen, /use-cases/tiling-contractor-screen, /use-cases/bricklaying-contractor-screen, /use-cases/floor-fitting-contractor-screen, /use-cases/drylining-contractor-screen, /use-cases/carpentry-contractor-screen, /use-cases/marketplace-seller-vetting, /use-cases/procurement-vendor-screening, /use-cases/insurance-underwriting-screen, /use-cases/property-landlord-company-check, /use-cases/legal-entity-verification, /guides/ai-agent-uk-company-check
- GET /status: liveness JSON (payments_enabled: false; commercial.* all false — architecture only, nothing activated; companies_house_key_configured boolean)
- GET /metrics: privacy-safe per-isolate route counters plus pathname-only upstream CH call/cache-hit budget (no company numbers)
- Static HTML/JS/docs support ETag / If-None-Match (304)
- Errors are JSON: {"error": "...", "code": "..."}

## Data licence
Contains public sector information from Companies House licensed under the Open Government Licence v3.0.
`;
