# Wave 1 — top traffic × commercial pages

Build these before the long tail. Paths come from `page-inventory.json` `build_first_20` plus two core money pages.

## Ordered list

| # | Path | Primary keyword | Type | Opp. score |
|---|---|---|---|---|
| 1 | `/company-check` | company check | landing | 460 |
| 2 | `/check-company-number` | check company number | landing | 425 |
| 3 | `/companies-house-api-alternative` | companies house api | comparison | 375 |
| 4 | `/liquidation-check` | company in liquidation check | status_signal | 350 |
| 5 | `/guides/liquidation-meaning` | company in liquidation | guide | 350 |
| 6 | `/directors/check` | check company directors | directors | 340 |
| 7 | `/strike-off-check` | strike off check | status_signal | 340 |
| 8 | `/vs/endole` | endole | comparison | 320 |
| 9 | `/how-to-vet-uk-company` | how to vet a uk limited company | guide | 320 |
| 10 | `/guides/limited-company-vetting` | how to vet… | guide | 320 |
| 11 | `/due-diligence-checklist` | due diligence checklist uk company | guide | 310 |
| 12 | `/still-trading-check` | is a company still trading | status_signal | 288 |
| 13 | `/guides/still-trading` | is a company still trading | guide | 288 |
| 14 | `/directors/search` | company directors search uk | directors | 300 |
| 15 | `/vs/creditsafe` | creditsafe | comparison | 234 |
| 16 | `/free-beta-company-risk-api` | free company check uk | product | 248 |
| 17 | `/kyb-api` | kyb api | use_case | 270 |
| 18 | `/uk-company-risk-api` | uk company risk api / enrichment | product | 300+ |
| 19 | `/due-diligence/uk-company` | company due diligence uk | use_case | 290 |
| 20 | `/guides/strike-off-explained` | companies house strike off | guide | 272 |
| 21 | `/supplier-due-diligence` | supplier due diligence uk | use_case | 250 |
| 22 | `/guides/who-owns-uk-company` | who owns a uk company | guide | 264 |

> If `build_first_20` in JSON differs slightly after regen, **JSON wins**. This table is the human checklist.

## Per-page minimum (all Wave 1)

1. Unique `seo_title`, `meta_description`, `h1`, canonical  
2. Demo module (`/app.js`)  
3. FAQ ≥ 3 + FAQPage JSON-LD  
4. Footer legal lines  
5. Sitemap entry  
6. Internal link from `/` or hub cluster  

## Directors pages — locked honesty copy

Include verbatim on `/directors/*`:

> Director network scoring and disqualification bureau data are not claimed here unless listed as live. Today UKCI provides company-level risk verdicts plus officer/filing evidence endpoints.

## Comparison pages — locked honesty copy

> UK Company Intelligence is not a credit reference agency. It returns register and filing-compliance signals with evidence links.

## Acceptance

- [ ] All Wave-1 paths 200  
- [ ] Liquidation demo shows escalate / null score for 13508008  
- [ ] No page claims x402 or credit scores  
- [ ] Tests cover route registration for Wave-1 set  
