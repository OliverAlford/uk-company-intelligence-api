# UK Company Intelligence — Roadmap Assignments

**Updated:** 3 December 2026 (Europe/London)  
**Rule:** Every task is owned by Marketing, Development, or QA.  
**Sequencing:** Ship `/v1/company/changes` before x402. Marketing pages wait on Development routes. No payment claims until QA E2E passes.

## Immediate (start now)

| ID | Task | Owner |
|---|---|---|
| I-01 | Build `GET /v1/company/changes` (tests, OpenAPI, `llms.txt`) | Development |
| I-02 | GitHub Actions CI (`npm test` + `typecheck` on PR/main) | Development |
| I-03 | Replace one-line README with product + developer quickstart | Development |
| I-04 | Refresh stale CHANGES / deploy wording | Development |
| I-05 | Instrument usage analytics hooks | Development |
| I-06 | Nightly live probe script (liq / active / injection / x402 honesty) | QA |
| I-07 | Honesty crawler for payment / affiliation / coverage claims | QA |
| I-08 | PR quality gate checklist on every engineering PR | QA |
| I-09 | Expand tests: churn / charges / strike-off coverage gaps | QA |
| I-10 | Finalize positioning + ICP (from marketing brief); keep payment-honest | Marketing |
| I-11 | Draft MCP / agent directory listing copy | Marketing |
| I-12 | Weekly competitor delta (CompanyStack first) | Marketing |

## High priority (next wave)

| ID | Task | Owner |
|---|---|---|
| H-01 | Custom-domain Worker route + Cache API (after DNS) | Development |
| H-02 | Per-client rate limiting | Development |
| H-03 | x402 preview spike on risk + changes (needs price/wallet/facilitator) | Development |
| H-04 | SEO landing page routes/templates in the Worker | Development |
| H-05 | MCP server wrapping `/v1/company/risk` (+ changes) | Development |
| H-06 | Demote / hide raw CH-proxy routes on homepage and docs | Development |
| H-07 | Batch risk pricing semantics + contract tests | Development |
| H-08 | Full payment E2E pack (success / fail / replay) | QA |
| H-09 | Release Go/No-Go automation + rollback SHA pack | QA |
| H-10 | Live strike-off / Gazette verification pack | QA |
| H-11 | OpenAPI ↔ router drift bot in CI | QA |
| H-12 | First 10 SEO landing pages → CTA to `/v1/company/risk` | Marketing |
| H-13 | Comparison pages vs Companies House / Endole / CompanyStack | Marketing |
| H-14 | Capped free-tier + `/pricing` honesty messaging | Marketing |
| H-15 | Publish approved directory / MCP listings | Marketing |

## Future (after monetisation basics)

| ID | Task | Owner |
|---|---|---|
| F-01 | `/v1/company/network` (facts; GDPR-checked) | Development |
| F-02 | `/v1/company/financials` (accounts distress) | Development |
| F-03 | `/v1/company/ownership` (PSC control chain) | Development |
| F-04 | Stripe / API-key metered billing path (if chosen) | Development |
| F-05 | Status page + uptime badge | Development |
| F-06 | Webhook-free signed poll watchlist tokens | Development |
| F-07 | Enterprise private Worker / higher quota offering | Development |
| F-08 | Premium SKU test matrices | QA |
| F-09 | Load / chaos testing under Companies House 429s | QA |
| F-10 | Subscription plan packaging copy | Marketing |
| F-11 | Partner embed / white-label outreach pack | Marketing |
| F-12 | Programmatic SEO policy for `/company/{n}` | Marketing |
| F-13 | Hackathon / template-repo kits | Marketing |
| F-14 | Launch campaigns (PH/HN) once paid path exists | Marketing |
| F-15 | International expansion research (IE/FR) — only after UK SaaS works | Marketing |

## Blocked on Oliver (still owned for prep)

- Custom domain / DNS (H-01)  
- x402 price, receiving wallet, facilitator (H-03 / H-08)  
- Billing / credentials / destructive deletes (hard gates)
