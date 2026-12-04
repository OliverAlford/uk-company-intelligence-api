# SERP spot-check plan — post brand-host cutover

**Dept:** Research · **Date:** 4 December 2026 (Europe/London)  
**Brand host (purchased, bind pending):** `ukcompanyintelligence.com`  
**Live today:** `company-api.ukcompanyintel.workers.dev`  
**Related:** [`KEYWORDS_P0.md`](./KEYWORDS_P0.md) · [`SERP_SPOTCHECK.md`](./SERP_SPOTCHECK.md) · cutover pack

---

## Goal

After Owner binds DNS + Search Console, measure whether brand-host landers appear for P0 queries and capture competitor SERP features — without paid SEO tools.

## When to run

| Trigger | Action |
|---|---|
| GSC domain property verified | Baseline within 7 days |
| +14 days after bind | Full P0 table below |
| +30 / +60 days | Re-score CTR + new lander gaps |
| Before Show HN / PH | Spot-check brand query + product name |

## Method (manual, free)

1. Incognito / clean profile; UK locale if available.  
2. Query each keyword in Google.  
3. Record: rank band (1–3 / 4–10 / 11–20 / none), URL if ours, SERP features (PAA, sitelinks, ads).  
4. Note whether result is workers.dev (should disappear over time) vs `.com`.  
5. File gaps → Marketing SEO briefs → Eng landers.

## P0 check table (fill after cutover)

| # | Query | Ours? (Y/N) | Host | Band | Notes |
|---|---|---|---|---|---|
| 1 | uk company risk api | | | | |
| 2 | companies house api alternative | | | | |
| 3 | uk counterparty risk api | | | | |
| 4 | uk company intelligence api | | | | brand |
| 5 | ai agent company check uk | | | | |
| 6 | companies house risk scoring api | | | | |
| 7 | uk kyb api | | | | |
| 8 | supplier due diligence api uk | | | | |
| 9 | uk company liquidation check api | | | | |
| 10 | companies house strike off check | | | | |
| 11 | gazette notice company api | | | | new lander |
| 12 | companystack alternative | | | | |
| 13 | uk company overdue accounts api | | | | |
| 14 | counterparty monitoring api uk | | | | |
| 15 | openapi companies house risk | | | | |

## Success signals (90 days)

| Signal | Target |
|---|---|
| Brand query shows `.com` | At least one organic hit |
| workers.dev in SERP for product queries | Declining |
| ≥3 P0 queries in top 20 | Stretch |
| GSC: landers indexed | Majority of sitemap |

## Explicit non-actions

- No paid ads / rank-buy services (Owner billing).  
- Do not claim affiliation with Companies House in titles.  
- Do not run spot-check as “indexed on `.com`” until bind + GSC confirm.

## Owner dependency

DNS bind + Search Console verify (§3 / credential). Research may draft this plan anytime (Auto); filled results wait on cutover.
