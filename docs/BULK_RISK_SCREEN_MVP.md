# Bulk counterparty risk screen — MVP

**Positioning:** UK company risk API for automated counterparty gates  
**Status:** Implemented on branch (API + noindex tool UI)  
**Not in scope:** SEO landers/guides, Ask AI, payments, >10 full-evidence rows

## Why this feature (ranking summary)

| Feature | Pay probability | Retention | Effort | Verdict |
|---|---|---|---|---|
| **Bulk screening** | Highest — ops shortlists + agent batch gates map to ICP | High — repeat supplier/onboarding lists | Medium | **Build** |
| Spreadsheet export | Medium as standalone; high as bulk delivery | Medium | Low–medium | **Ship inside bulk** |
| Ask AI | Low for API buyers; fights “not AI decision infrastructure” | Low | High (cost/liability) | **Do not build** |

## User flow

1. Open `/tools/bulk-screen` (or call the API).  
2. Paste company numbers / names, or upload CSV.  
3. Screen → table sorted by concern severity.  
4. Download CSV or XLSX for ops review.  
5. Automate: `POST /v1/company/risk/bulk` from the agent/workflow.

## API

| Method | Path | Notes |
|---|---|---|
| GET/POST | `/v1/company/risk/bulk` | JSON results |
| GET/POST | `/v1/company/risk/bulk.csv` | CSV download |
| GET/POST | `/v1/company/risk/bulk.xlsx` | XLSX download |

**Limits:** 10 unique numbers (full evidence; Worker CH budget ≈ 45). 5 names. Concurrency 2.  
**Names:** resolved only when search returns one clear match; otherwise `ambiguous` / `not_found`.  
**Upload:** JSON, `text/csv`, multipart CSV. `.xlsx` upload → honest 400 (save as CSV).

## Data model (per row)

`company` · `verdict.concern` · `verdict.action` · `verdict.headline` · actionable `flags[]` (code, severity, evidence) · `coverage` · `sources` · or `error`.

## Rate limiting / fair use

- Client rate limit still `X-UKCI-Client-RateLimit: not_enforced`.  
- Upstream CH 429 fails the request with Retry-After.  
- Cap 10 + concurrency 2 protects shared CH quota.  
- Fair use: free beta; split larger lists; prefer `/v1/company/risk` + `/changes` for ongoing gates.

## Launch plan

1. Merge + deploy Worker.  
2. Point warm leads / Show HN replies at `/tools/bulk-screen`.  
3. Ask: “Would you pay for higher bulk limits or scheduled re-screens?”  
4. Later: auth keys, higher paid limits, true Excel parse if demanded.
