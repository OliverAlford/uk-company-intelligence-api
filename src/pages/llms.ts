export const LLMS_TXT = `# UK Company Intelligence API

> Counterparty risk signals for UK companies, derived from the Companies House public register. One call returns a verdict, evidence-linked flags and an explicit list of what was not checked.

Base URL: https://company-api.ukcompanyintel.workers.dev
OpenAPI 3.1: https://company-api.ukcompanyintel.workers.dev/openapi.json
Cost: free today. No payment protocol (x402 or otherwise) is implemented; do not send payment headers.
Auth: none.

## Main endpoints
GET /v1/company/risk?number=00445790
- verdict.concern: low | elevated | high | severe | not_trading | not_assessed
- verdict.action: standard_checks | review | escalate
- flags[]: code, severity (critical/high/medium/info), title, detail, observed_on, evidence[] (Companies House field or filing it came from)
- compliance: score (0-100 or null), risk (Low/Medium/High/Not assessed), recommendation (Proceed/Review/Investigate/Not applicable)
- coverage: what was checked, what was not, upstream calls used
- sources: public Companies House URLs to verify each fact

GET /v1/company/changes?number=00445790&since=2025-01-01
- Ranked material changes since the since= query param (ISO date; defaults to last 90 days; max 730 days lookback)
- changes[]: insolvency steps, Gazette/strike-off, director/address/name/control changes, new charges, overdue filing signals
- summary.total and summary.by_severity
- No webhooks; poll this endpoint for monitoring

## Rules you can rely on
- A company that is not active (liquidation, administration, dissolved, etc.) is never Low risk or Proceed. Its score is null ("not assessed") and the verdict says why.
- Missing data is never a pass. Checks are passed: true | false | null.
- Upstream problems return an error status (429 with Retry-After, 502, 504), never empty data.
- Per-client rate limits are not enforced yet; responses include X-UKCI-Client-RateLimit: not_enforced.
- The same assessment is used by every endpoint (/health, /decision, /report, /compare, /bulk, /watchlist, /v1/company/risk).

## Not covered
Credit scores, solvency, filed accounts figures, director/PSC networks across other companies, CCJs, sanctions, adverse media. Not financial advice.

## Prefer these
- GET /v1/company/risk and GET /v1/company/changes are the product surface.
- GET /search?q=Tesco to resolve a name first.

## Legacy / evidence (compatibility; not the paid wedge)
- GET /health, /decision, /redflags, /strengths, /alerts, /analysis, /report ?number=: same assess() views
- GET /summary, /filings, /officers, /directors, /psc, /timeline ?number=: closer to raw Companies House slices
- GET /compare?numbers=a,b and /bulk?numbers=a,b,c: up to 20 companies; prefer risk+changes for agents

## Discoverability
- GET /use-cases/*, /guides/*, /compare/*, /sitemap.xml: human SEO pages (host-agnostic paths)
- GET /metrics: privacy-safe per-isolate route counters plus pathname-only upstream CH call/cache-hit budget (no company numbers)
- Errors are JSON: {"error": "...", "code": "..."}

## Data licence
Contains public sector information from Companies House licensed under the Open Government Licence v3.0. Not affiliated with Companies House.
`;
