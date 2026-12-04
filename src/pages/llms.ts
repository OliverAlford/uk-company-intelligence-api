import { LEGACY_WORKERS_ORIGIN, apiOrigin, siteOrigin, type PublicOriginEnv } from "../lib/public-origin";

function llmsBody(apiBase: string, siteBase: string): string {
  return `# UK Company Intelligence API

> Agent-ready UK counterparty risk from Companies House public data. One call returns a decision-ready verdict, evidence-linked flags, and an explicit list of what was not checked.

Base URL: ${apiBase}
OpenAPI 3.1: ${apiBase}/openapi.json
Homepage / live demo: ${siteBase}/
MCP scaffold (stdio): see repo mcp/README.md — tools uk_company_risk + uk_company_changes only
Cost: free during beta. No payment protocol (x402 or otherwise) is implemented; do not send payment headers.
Auth: none.

## Why this API
- Built for agents and KYB-style counterparty checks, not a human BI dashboard.
- Liquidation / not-active companies are never scored Low or Proceed.
- Every adverse flag cites the Companies House field or filing it came from.
- Monitoring is poll-based (/v1/company/changes) — no webhooks, low OpEx.

## Start here
GET /v1/company/risk?number=00445790
- verdict.concern: low | elevated | high | severe | not_trading | not_assessed
- verdict.action: standard_checks | review | escalate
- flags[]: code, severity (critical/high/medium/info), title, detail, observed_on, evidence[]
- compliance: score (0-100 or null), risk (Low/Medium/High/Not assessed), recommendation
- coverage: what was checked, what was not, upstream calls used
- sources: public Companies House URLs to verify each fact

GET /v1/company/changes?number=00445790&since=2025-01-01
- Ranked material changes since since= (ISO date; defaults to last 90 days; max 730 days lookback)
- changes[]: insolvency steps, Gazette/strike-off, director/address/name/control changes, new charges, overdue filing signals
- summary.total and summary.by_severity
- No webhooks; poll for monitoring (production deploy may lag the OpenAPI docs)

GET /search?q=Tesco — resolve a name to a company number first.

## Rules you can rely on
- A company that is not active (liquidation, administration, dissolved, etc.) is never Low risk or Proceed. Its score is null ("not assessed") and the verdict says why.
- Missing data is never a pass. Checks are passed: true | false | null.
- Upstream problems return an error status (429 with Retry-After, 502, 504), never empty data.
- Per-client rate limits are not enforced yet; responses include X-UKCI-Client-RateLimit: not_enforced.
- The same assessment is used by every endpoint (/health, /decision, /report, /compare, /bulk, /watchlist, /v1/company/risk).

## Not covered
Credit scores, solvency, filed accounts figures, director/PSC networks across other companies, CCJs, sanctions, adverse media. Not financial advice. Not affiliated with Companies House.

## Legacy / evidence (compatibility; not the product wedge)
- GET /health, /decision, /redflags, /strengths, /alerts, /analysis, /report ?number=: same assess() views
- GET /summary, /filings, /officers, /directors, /psc, /timeline ?number=: closer to raw Companies House slices
- GET /compare?numbers=a,b and /bulk?numbers=a,b,c: up to 20 companies; prefer risk+changes for agents

## Discoverability
- GET /use-cases/*, /guides/*, /compare/*, /sitemap.xml: human SEO pages (host-agnostic paths until PUBLIC_SITE_ORIGIN is set)
- GET /status: liveness JSON (payments_enabled: false)
- GET /metrics: privacy-safe per-isolate route counters plus pathname-only upstream CH call/cache-hit budget (no company numbers)
- Static HTML/JS/docs support ETag / If-None-Match (304)
- Errors are JSON: {"error": "...", "code": "..."}

## Data licence
Contains public sector information from Companies House licensed under the Open Government Licence v3.0.
`;
}

/** Default static body (workers.dev) for tests and unset-env deploys. */
export const LLMS_TXT = llmsBody(LEGACY_WORKERS_ORIGIN, LEGACY_WORKERS_ORIGIN);

/** Env-aware llms.txt for domain cutover (PUBLIC_API_ORIGIN / PUBLIC_SITE_ORIGIN). */
export function llmsTxt(env: PublicOriginEnv = {}): string {
  return llmsBody(apiOrigin(env), siteOrigin(env));
}
