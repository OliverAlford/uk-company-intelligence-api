# Keyword map

**Owner:** Marketing  
**Status:** Ready for use  
**Updated:** 3 December 2026 (Europe/London)  
**Rule:** One primary keyword per URL. Secondaries support the page; do not create a new URL for them unless volume justifies it later.

## Hub

| Primary keyword | URL | Secondaries |
|---|---|---|
| uk company intelligence | `/` | ukcompanyintel; decision ready company verdict api |

## Build-first pages (LP-001 → LP-010)

| ID | Primary keyword | URL | Secondary keywords | Intent |
|---|---|---|---|---|
| LP-001 | uk company risk api | `/uk-company-risk-api` | uk counterparty risk api; uk company intelligence api; uk company red flags api; companies house risk scoring api; honest company risk api | Transactional |
| LP-002 | companies house api alternative | `/companies-house-api-alternative` | free uk company api for developers; companies house api for ai agents; cheap companies house enrichment api | Commercial |
| LP-003 | ai agent company check uk | `/ai-agents` | ai agent uk company lookup; mcp companies house; llms.txt company data; companies house api for ai agents | Commercial |
| LP-004 | uk kyb api | `/kyb-api` | know your business api uk; onboarding counterparty check uk; fintech kyb uk companies house; uk company due diligence api; uk company screening api | Transactional |
| LP-005 | supplier due diligence api uk | `/supplier-due-diligence` | uk supplier onboarding automation; uk company screening api | Commercial |
| LP-006 | uk company liquidation check api | `/liquidation-check` | check if uk company is in liquidation; what does company status liquidation mean; companies house insolvency api; uk company alerts insolvency | Transactional |
| LP-007 | companies house strike off check | `/strike-off-check` | proposal to strike off meaning; compulsory strike off gazette notice; gazette notice company strike off api | Informational → product |
| LP-008 | endole api alternative | `/vs/endole` | companies house vs endole | Commercial |
| LP-009 | companystack alternative | `/vs/companystack` | uk company data api comparison | Commercial |
| LP-010 | creditsafe api alternative uk | `/vs/creditsafe` | company watch alternative | Commercial |

## Wave-1 pages (LP-011 → LP-020)

| ID | Primary keyword | URL | Secondary keywords | Intent |
|---|---|---|---|---|
| LP-011 | invoice risk check uk company | `/invoice-risk` | onboarding counterparty check uk | Commercial |
| LP-012 | bulk uk company check api | `/bulk-screening` | uk company compare api; uk company batch screening csv; uk company watchlist api | Transactional |
| LP-013 | openai tool companies house | `/openai-tool` | cursor agent company risk | Commercial |
| LP-014 | claude mcp uk companies | `/claude-mcp` | mcp companies house; x402 company data api | Commercial |
| LP-015 | how to vet a uk limited company | `/how-to-vet-uk-company` | is company active companies house; build kyb workflow uk companies house | Informational |
| LP-016 | red flags when dealing with uk company | `/red-flags` | uk company directors churn risk; registered office churn meaning; uk company name change risk signal | Informational |
| LP-017 | best uk company data api 2026 | `/best-uk-company-data-apis` | uk company data api comparison; companypulse alternative; companytrack vs companies house; opencorporates uk alternative; company check alternative free | Commercial |
| LP-018 | uk filing compliance score | `/filing-compliance-score` | companies house filing overdue check; confirmation statement overdue meaning; check uk company accounts overdue; uk company filing history analysis | Commercial |
| LP-019 | marketplace seller verification uk | `/marketplace-seller-verification` | insurance underwriting company data uk | Commercial |
| LP-020 | uk company data api pricing | `/pricing` | pay per call uk company api; free uk company api for developers | Commercial |

## Supporting content keywords (no dedicated LP yet)

Map these into calendar articles that internally link to the LP above.

| Keyword | Target article slug | Links to |
|---|---|---|
| phoenix company detection uk | `/guides/phoenix-companies` | LP-001, LP-003 |
| serial director risk uk | `/guides/serial-directors` | LP-001, future network endpoint |
| material changes since date companies house | `/guides/monitoring-without-webhooks` | LP-001, future changes endpoint |
| uk company monitoring without webhooks | `/guides/monitoring-without-webhooks` | LP-001 |
| companies house rate limit workaround | `/guides/companies-house-rate-limits` | LP-002 |
| integrate companies house into saas | `/guides/integrate-companies-house` | LP-001, LP-002 |
| administration vs liquidation uk company | `/guides/administration-vs-liquidation` | LP-006 |
| outstanding charges companies house meaning | `/guides/outstanding-charges` | LP-001, LP-016 |
| director disqualification check uk | `/guides/director-disqualification` | LP-001 (honest: not covered yet) |
| psc look through uk api | `/guides/psc-control-chains` | LP-004 (roadmap ownership) |
| parse companies house accounts api | `/guides/accounts-figures` | LP-001 (roadmap financials) |
| ixbrl accounts figures api uk | `/guides/accounts-figures` | LP-001 |
| uk company ownership chain api | `/guides/psc-control-chains` | LP-004 |
| uk company financial distress indicators | `/guides/accounts-figures` | LP-001 |
| agentic payments company data | `/guides/x402` | LP-003, LP-020 |
| autonomous agent pay per api call | `/guides/x402` | LP-020 |
| accountant client company risk check | `/guides/how-to-vet-uk-company` | LP-015 |
| uk company status api | `/uk-company-risk-api` | LP-001 secondary |
| uk company openapi | `/ai-agents` | LP-003 secondary |
| uk company evidence linked risk | `/uk-company-risk-api` | LP-001 secondary |
| self serve uk company intelligence | `/` | Hub |
| uk company risk concern escalate | `/uk-company-risk-api` | LP-001 FAQ |
| coverage not checked company api | `/uk-company-risk-api` | LP-001 FAQ |
| companies house json api wrapper | `/companies-house-api-alternative` | LP-002 (position against wrappers) |
| companies house api 600 requests | `/guides/companies-house-rate-limits` | LP-002 |
| companies house search by name api | `/` demo + `/search` docs | Hub |
| psc persons with significant control api | `/guides/psc-control-chains` | LP-004 |
| uk aml company screening api | `/kyb-api` | LP-004 (honest scope) |

## Cannibalisation rules

1. Do not create both `/uk-company-risk-api` and `/uk-counterparty-risk-api`.
2. Comparison keywords live only under `/vs/*` or `/best-uk-company-data-apis`.
3. Liquidation vs strike-off stay on separate URLs (different SERP intent).
4. `/pricing` must not claim x402 until Engineering verifies payments.
