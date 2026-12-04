# SERP spot-check plan — post brand-host cutover

**Dept:** Research · **Date:** 4 December 2026 (Europe/London)  
**Live API host:** `https://api.ukcompanyintelligence.com`  
**Apex:** `ukcompanyintelligence.com` still 521 (Owner bind)  
**Related:** [`KEYWORDS_P0.md`](./KEYWORDS_P0.md) · [`SERP_SPOTCHECK.md`](./SERP_SPOTCHECK.md) · [`IMMEDIATE_VS_OWNER_TOP10.md`](./IMMEDIATE_VS_OWNER_TOP10.md)

---

## Goal

Measure competitor landscape for P0 queries and capture SERP features — without paid SEO tools. Brand-host rank bands for *our* landers wait on Owner deploy (#25) + apex + GSC.

## When to run

| Trigger | Action |
|---|---|
| Now (Auto) | Competitor landscape fill (below) |
| GSC domain property verified | Baseline within 7 days |
| +14 days after apex bind | Full P0 “Ours?” table |
| +30 / +60 days | Re-score CTR + new lander gaps |
| Before Show HN / PH | Spot-check brand query + product name |

## Method (manual, free)

1. Incognito / clean profile; UK locale if available.  
2. Query each keyword in Google.  
3. Record: rank band (1–3 / 4–10 / 11–20 / none), URL if ours, SERP features (PAA, sitelinks, ads).  
4. Note whether result is workers.dev (should disappear over time) vs `.com` / `api.`.  
5. File gaps → Marketing SEO briefs → Eng landers.

## Auto fill — 4 Dec 2026 (competitor landscape; not GSC ranks)

| # | Query | Ours live? | Competitor flavour (web research) | Auto follow-up |
|---|---|---|---|---|
| 1 | uk company risk api | N (landers undeployed) | Rotuli risk signals; Stratum 0–100 score; Fulcrums risk band; Black Flag R-Score; Senserity grades + MCP | Shipped `/compare/uk-company-risk-api` |
| 2 | companies house api alternative | N | CH docs + wrappers; MCP servers (npm `companies-house-mcp`, Registrum, OpenCompanies) | Keep `/compare/companies-house-vs-ukci` |
| 3 | uk counterparty risk api | N | Credit/KYB vendors dominate | Use-cases landers after deploy |
| 4 | uk company intelligence api | N | Brand thin; Fulcrums “intelligence as a feed” | Brand host + homepage after apex |
| 5 | ai agent company check uk | N | MCP / agent tooling rising | `/guides/agent-uk-company-onboarding` |
| 6 | companies house risk scoring api | N | Paid score products | `/guides/free-companies-house-risk-layer` |
| 7 | uk kyb api | N | KYB suites; Senserity Professional+ | `/use-cases/aml-kyb-checks` honesty |
| 8 | supplier due diligence api uk | N | DD report vendors | `/use-cases/supplier-vetting` |
| 9 | uk company liquidation check api | N | Insolvency data vendors | `/guides/companies-house-liquidation-api` |
| 10 | companies house strike off check | N | CH + gazette tooling | `/guides/uk-company-strike-off-check` |
| 11 | gazette notice company api | N | Gazette + aggregator pages | `/guides/uk-gazette-notice-company-check` |
| 12 | companystack alternative | N | Brand SERP for competitor | `/compare/companystack-alternative` |
| 13 | uk company overdue accounts api | N | Filing-compliance pages | `/guides/uk-company-overdue-accounts-api` |
| 14 | counterparty monitoring api uk | N | Watchlist/webhook products | `/use-cases/uk-company-monitoring-api` |
| 15 | openapi companies house risk | N | Sparse; opportunity | `/guides/openapi-uk-company-intelligence` |
| — | companies house mcp server | N | Strong: official-style MCP docs, GitHub MCP servers, hosted Registrum | Next brief: MCP positioning (no fake CH affiliation) |

**Ours? = indexed on brand host.** Until Owner merges/deploys #25, landers 404 on live api.; apex still 521.

## P0 check table (fill after apex + GSC)

| # | Query | Ours? (Y/N) | Host | Band | Notes |
|---|---|---|---|---|---|
| 1–15 | see list above | | | | Re-run with Google UK after deploy |

## Success signals (90 days)

| Signal | Target |
|---|---|
| Brand query shows `.com` or `api.` | At least one organic hit |
| workers.dev in SERP for product queries | Declining |
| ≥3 P0 queries in top 20 | Stretch |
| GSC: landers indexed | Majority of sitemap |

## Explicit non-actions

- No paid ads / rank-buy services (Owner billing).  
- Do not claim affiliation with Companies House in titles.  
- Do not claim “indexed on `.com`” until bind + GSC confirm.

## Owner dependency

Merge/deploy #25 + apex bind + Search Console verify. Research competitor fills are Auto now; “Ours?” rank bands wait on cutover.
