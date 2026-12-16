# Content calendar

**Owner:** Marketing  
**Timezone:** Europe/London  
**Window:** 8 December 2026 → 27 February 2027 (12 weeks)  
**Dependency:** Custom domain preferred from Week 1; if delayed, still ship LP-001 on `workers.dev` and canonicalize later.

**Status codes:** `Draft` · `Ready` · `In eng` · `Live` · `Blocked`

## Week 1 — 8–12 Dec 2026

| Day | Asset | Type | Primary keyword | Owner | Status | Notes |
|---|---|---|---|---|---|---|
| Mon 8 Dec | **LP-001 `/uk-company-risk-api`** | Landing | uk company risk api | Eng (spec ready) | Ready | **Build this first** |
| Tue 9 Dec | Internal link pass: homepage → LP-001 | Site | — | Eng | Ready | Nav + footer + CTA |
| Wed 10 Dec | Sitemap + robots update for LP-001 | Tech SEO | — | Eng | Ready | Include only live URLs |
| Thu 11 Dec | LP-001 FAQ answers (5) | Copy | coverage not checked company api | Marketing | Ready | Included in LP-001 spec |
| Fri 12 Dec | Submit LP-001 URL in Search Console | Ops | — | Marketing | Blocked | Needs domain / GSC property |

## Week 2 — 15–19 Dec 2026

| Day | Asset | Type | Primary keyword | Owner | Status |
|---|---|---|---|---|---|
| Mon 15 Dec | LP-002 `/companies-house-api-alternative` | Landing | companies house api alternative | Eng | Ready |
| Tue 16 Dec | LP-003 `/ai-agents` | Landing | ai agent company check uk | Eng | Ready |
| Wed 17 Dec | Guide: Companies House rate limits | Article | companies house rate limit workaround | Marketing | Ready |
| Thu 18 Dec | LP-006 `/liquidation-check` | Landing | uk company liquidation check api | Eng | Ready |
| Fri 19 Dec | Social/dev: “one verdict for agents” post | Distribution | — | Marketing | Ready |

## Week 3 — 22–26 Dec 2026

| Day | Asset | Type | Primary keyword | Owner | Status |
|---|---|---|---|---|---|
| Mon 22 Dec | LP-007 `/strike-off-check` | Landing | companies house strike off check | Eng | Ready |
| Tue 23 Dec | LP-004 `/kyb-api` | Landing | uk kyb api | Eng | Ready |
| Wed 24 Dec | Hold / light ops only | — | — | — | — |
| Fri 26 Dec | LP-005 `/supplier-due-diligence` | Landing | supplier due diligence api uk | Eng | Ready |

## Week 4 — 29 Dec 2026 – 2 Jan 2027

| Day | Asset | Type | Primary keyword | Owner | Status |
|---|---|---|---|---|---|
| Mon 29 Dec | LP-008 `/vs/endole` | Landing | endole api alternative | Eng | Ready |
| Tue 30 Dec | LP-009 `/vs/companystack` | Landing | companystack alternative | Eng | Ready |
| Wed 31 Dec | LP-010 `/vs/creditsafe` | Landing | creditsafe api alternative uk | Eng | Ready |
| Fri 2 Jan | Comparison fact-check pass (all `/vs/*`) | QA | — | Marketing | Ready |

## Week 5 — 5–9 Jan 2027

| Day | Asset | Type | Primary keyword | Owner | Status |
|---|---|---|---|---|---|
| Mon 5 Jan | LP-015 `/how-to-vet-uk-company` | Landing/guide | how to vet a uk limited company | Eng + Marketing | Ready |
| Wed 7 Jan | LP-016 `/red-flags` | Landing/guide | red flags when dealing with uk company | Eng + Marketing | Ready |
| Fri 9 Jan | Guide: administration vs liquidation | Article | administration vs liquidation uk company | Marketing | Ready |

## Week 6 — 12–16 Jan 2027

| Day | Asset | Type | Primary keyword | Owner | Status |
|---|---|---|---|---|---|
| Mon 12 Jan | LP-011 `/invoice-risk` | Landing | invoice risk check uk company | Eng | Ready |
| Wed 14 Jan | LP-012 `/bulk-screening` | Landing | bulk uk company check api | Eng | Ready |
| Fri 16 Jan | LP-018 `/filing-compliance-score` | Landing | uk filing compliance score | Eng | Ready |

## Week 7 — 19–23 Jan 2027

| Day | Asset | Type | Primary keyword | Owner | Status |
|---|---|---|---|---|---|
| Mon 19 Jan | LP-013 `/openai-tool` | Landing | openai tool companies house | Eng | Ready |
| Wed 21 Jan | LP-014 `/claude-mcp` | Landing | claude mcp uk companies | Eng | Ready |
| Fri 23 Jan | Agent pack distribution (forums / lists) | Distribution | mcp companies house | Marketing | Ready |

## Week 8 — 26–30 Jan 2027

| Day | Asset | Type | Primary keyword | Owner | Status |
|---|---|---|---|---|---|
| Mon 26 Jan | LP-017 `/best-uk-company-data-apis` | Landing | best uk company data api 2026 | Eng + Marketing | Ready |
| Wed 28 Jan | LP-019 `/marketplace-seller-verification` | Landing | marketplace seller verification uk | Eng | Ready |
| Fri 30 Jan | Guide: outstanding charges | Article | outstanding charges companies house meaning | Marketing | Ready |

## Week 9 — 2–6 Feb 2027

| Day | Asset | Type | Primary keyword | Owner | Status |
|---|---|---|---|---|---|
| Mon 2 Feb | LP-020 `/pricing` | Landing | uk company data api pricing | Eng | Blocked | Needs CEO price decision |
| Wed 4 Feb | Guide: monitoring without webhooks | Article | uk company monitoring without webhooks | Marketing | Ready |
| Fri 6 Feb | Guide: integrate Companies House into SaaS | Article | integrate companies house into saas | Marketing | Ready |

## Week 10 — 9–13 Feb 2027

| Day | Asset | Type | Primary keyword | Owner | Status |
|---|---|---|---|---|---|
| Mon 9 Feb | Guide: phoenix companies | Article | phoenix company detection uk | Marketing | Ready |
| Wed 11 Feb | Guide: serial directors | Article | serial director risk uk | Marketing | Ready |
| Fri 13 Feb | Refresh all `/vs/*` pricing claims | QA | — | Marketing | Ready |

## Week 11 — 16–20 Feb 2027

| Day | Asset | Type | Primary keyword | Owner | Status |
|---|---|---|---|---|---|
| Mon 16 Feb | Guide: accounts figures (roadmap honest) | Article | parse companies house accounts api | Marketing | Ready |
| Wed 18 Feb | Guide: PSC control chains (roadmap honest) | Article | psc look through uk api | Marketing | Ready |
| Fri 20 Feb | Flag encyclopedia v1 (all live flag codes) | Linkable asset | uk company red flags api | Eng + Marketing | Ready |

## Week 12 — 23–27 Feb 2027

| Day | Asset | Type | Primary keyword | Owner | Status |
|---|---|---|---|---|---|
| Mon 23 Feb | Agent-safety post-mortem draft | Distribution | — | Marketing | Ready | CEO approval before publish |
| Wed 25 Feb | Directory submissions batch | Backlinks | — | Marketing | Ready |
| Fri 27 Feb | Quarter review: ranks, demos, next 20 URLs | Ops | — | Marketing | Ready |

## Standing weekly ops (every Friday)

1. Check Search Console coverage for new URLs  
2. Spot-check LP demos against `/v1/company/risk` for 00445790 and 13508008  
3. Update comparison tables if competitor pricing changed  
4. Log new keyword opportunities into `KEYWORD_MAP.md`
