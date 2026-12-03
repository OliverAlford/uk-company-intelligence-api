# Landing page backlog

**Owner:** Marketing  
**Updated:** 3 December 2026 (Europe/London)  
**Conversion rule:** Every page CTAs to live demo of `GET /v1/company/risk` (reuse `/app.js` behaviour).

**Execution pack:** Next 50 pages (LP-021…070) + gaps/content/backlinks are machine-readable in `marketing/build/`. Follow `marketing/build/BUILD_QUEUE.md`.

## Now

| Rank | ID | URL | Title | Primary keyword | Status | Spec | Blocker |
|---|---|---|---|---|---|---|---|
| 1 | LP-001 | `/uk-company-risk-api` | UK Company Risk API | uk company risk api | **Ready for Engineering** | `marketing/specs/LP-001-uk-company-risk-api.md` | None |

## Build-first queue

| Rank | ID | URL | Title | Primary keyword | Status | Depends on |
|---|---|---|---|---|---|---|
| 2 | LP-002 | `/companies-house-api-alternative` | Companies House API Alternative | companies house api alternative | Spec next | LP-001 template |
| 3 | LP-003 | `/ai-agents` | For AI Agents | ai agent company check uk | Spec next | LP-001 template |
| 4 | LP-006 | `/liquidation-check` | UK Liquidation & Insolvency Check | uk company liquidation check api | Queued | LP-001 template |
| 5 | LP-007 | `/strike-off-check` | Strike-Off & Gazette Notice Check | companies house strike off check | Queued | LP-001 template |
| 6 | LP-004 | `/kyb-api` | UK KYB API | uk kyb api | Queued | LP-001 template |
| 7 | LP-005 | `/supplier-due-diligence` | Supplier Due Diligence API | supplier due diligence api uk | Queued | LP-001 template |
| 8 | LP-008 | `/vs/endole` | UKCI vs Endole | endole api alternative | Queued | Comparison template |
| 9 | LP-009 | `/vs/companystack` | UKCI vs CompanyStack | companystack alternative | Queued | Comparison template |
| 10 | LP-010 | `/vs/creditsafe` | UKCI vs Creditsafe | creditsafe api alternative uk | Queued | Comparison template |

## Wave 1

| Rank | ID | URL | Title | Primary keyword | Status | Blocker |
|---|---|---|---|---|---|---|
| 11 | LP-015 | `/how-to-vet-uk-company` | How to Vet a UK Limited Company | how to vet a uk limited company | Queued | — |
| 12 | LP-016 | `/red-flags` | Red Flags When Dealing with a UK Company | red flags when dealing with uk company | Queued | — |
| 13 | LP-011 | `/invoice-risk` | Invoice & Counterparty Risk Check | invoice risk check uk company | Queued | — |
| 14 | LP-012 | `/bulk-screening` | Bulk UK Company Screening | bulk uk company check api | Queued | — |
| 15 | LP-018 | `/filing-compliance-score` | UK Filing Compliance Score | uk filing compliance score | Queued | — |
| 16 | LP-013 | `/openai-tool` | OpenAI / ChatGPT Tool Integration | openai tool companies house | Queued | — |
| 17 | LP-014 | `/claude-mcp` | Claude MCP for UK Companies | claude mcp uk companies | Queued | MCP packaging decision |
| 18 | LP-017 | `/best-uk-company-data-apis` | Best UK Company Data APIs (2026) | best uk company data api 2026 | Queued | Fact table ready Week 8 |
| 19 | LP-019 | `/marketplace-seller-verification` | Marketplace Seller Verification (UK) | marketplace seller verification uk | Queued | — |
| 20 | LP-020 | `/pricing` | Pricing (Beta → Paid) | uk company data api pricing | **Blocked** | CEO: price, wallet, facilitator |

## Definition of Ready (Marketing → Engineering)

- [ ] Primary keyword + URL locked in `KEYWORD_MAP.md`
- [ ] Spec file in `marketing/specs/` with copy, SEO, modules, acceptance tests
- [ ] No payment/coverage claims beyond live product
- [ ] Internal links listed (from/to)
- [ ] Sample company numbers for demo listed

## Definition of Done

- [ ] Route live on Worker; returns 200 HTML
- [ ] Unique `<title>`, meta description, H1
- [ ] Demo works (name search + number → `/v1/company/risk`)
- [ ] OGL + not affiliated + not financial advice in footer
- [ ] Linked from homepage and sitemap
- [ ] `npm test` + typecheck green
- [ ] Spot-check on preview/live: 00445790 and 13508008

## First build decision

**Build LP-001 first.**  
Reason: highest-intent transactional keyword mapped to the only paid-path product endpoint already live; establishes the reusable landing template all later pages clone.
