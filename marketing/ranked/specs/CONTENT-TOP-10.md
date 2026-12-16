# Top 10 content pieces — Engineering spec

**Source:** `../top-10-content.json` (ranked by traffic_score)  
**Template:** `../../build/PAGE_TEMPLATE.md` (`page_type: guide`)

## Build order

| Rank | ID | Path | Primary keyword | traffic_score |
|---|---|---|---|---|
| 1 | C10-01 | `/guides/how-to-search-companies-house` | companies house search | 88 |
| 2 | C10-02 | `/guides/still-trading` | is a company still trading | 72 |
| 3 | C10-03 | `/guides/liquidation-meaning` | company in liquidation | 70 |
| 4 | C10-04 | `/guides/strike-off-explained` | strike off companies house | 68 |
| 5 | C10-05 | `/guides/limited-company-vetting` | how to check a limited company | 64 |
| 6 | C10-06 | `/guides/confirmation-statement-overdue` | confirmation statement overdue | 58 |
| 7 | C10-07 | `/guides/accounts-overdue` | accounts overdue companies house | 56 |
| 8 | C10-08 | `/guides/companies-house-rate-limits` | companies house rate limit | 37 |
| 9 | C10-09 | `/guides/administration-vs-liquidation` | administration vs liquidation | 34 |
| 10 | C10-10 | `/guides/red-flags-uk-company` | red flags uk limited company | 24 |

## Rules

- Every guide includes live demo module.
- End with curl to `/v1/company/risk`.
- Internal link to matching T20 landing page when it exists.
- No credit/solvency claims.

## Acceptance

- [ ] All 10 paths 200
- [ ] Each H1 matches JSON
- [ ] Sitemap includes `/guides/*`
- [ ] Tests: spot-check 3 guides contain disclaimer strings
