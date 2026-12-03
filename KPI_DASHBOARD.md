# UK Company Intelligence — KPI Dashboard

**Companion to:** [`CONTINUOUS_OPERATING_CYCLE.md`](./CONTINUOUS_OPERATING_CYCLE.md)  
**Updated:** 3 December 2026 (Europe/London)  
**Review:** Every Monday CEO weekly lock  

Owner decisions on **pricing**, **x402**, and **domain** are deferred. Revenue KPIs are readiness metrics, not team failures.

## Objective weights (autonomous operator)

| Objective | Weight while deferred | Primary owners |
|---|---|---|
| Product quality | Highest | Quality + Engineering |
| Traffic | High | Marketing + Engineering (SEO) |
| User growth | High | Marketing + Engineering (activation) |
| Revenue potential | Medium (prep) | Research + Engineering + CEO |

## Scorecard

| Pillar | KPI | Measure | Owner | Target / rule |
|---|---|---|---|---|
| Quality | Vitest pass rate | CI / `npm test` | QA + Eng | 100% on merge |
| Quality | Typecheck | `npm run typecheck` | Eng | Clean |
| Quality | Liquidation safety | Tests + live `13508008` | QA | 0 tolerance |
| Quality | Live probe pass rate | `npm run probes` | QA | 100% core; `--strict` after Wave 1 deploy |
| Quality | Honesty incidents | Lint + crawl | QA + Mkt | 0 |
| Traffic | SEO pages live | Count `/use-cases/*`, `/guides/*` | Mkt + Eng | Climb to 10+ |
| Traffic | Sitemap/robots present | `/sitemap.xml` | Eng | Required |
| Growth | Demo → risk CTA clarity | Homepage review | Mkt | Always present |
| Growth | Listing drafts ready | Count packs | Mkt | ≥3 |
| Growth | Agent docs freshness | OpenAPI / `llms.txt` match routes | Eng | Every RC |
| Revenue potential | Changes endpoint live | Prod probes | Eng + QA | After deploy |
| Revenue potential | Usage metrics hook | `/metrics` or equivalent | Eng | Present + tested |
| Revenue potential | Facilitator memo current | Research doc dated | Research | Refresh monthly |
| Revenue | Paid calls | Billing | CEO | **DEFERRED** |
| Ops | CI on every PR | Actions | Eng | Required |
| Ops | Competitor delta | Weekly file | Research | 1 / week |

## Monday snapshot (fill in)

```text
Week of: 2026-12-03 (Europe/London)
Quality: tests OK on open Wave PRs | probes core PASS (strict pending deploy) | honesty lint on PR #9
Traffic: landers on Wave PRs (4+; PR #9 expands toward 10)
Growth: listing drafts in ACQUISITION_LISTINGS.md | ICP freeze shipping on OS PR
Revenue potential: changes + metrics in Wave PRs | facilitator/GDPR memos shipping
Owner blockers: pricing | x402 | domain
Shipped this week: OS pack, autonomy policy, operating cycle, Research/Marketing briefs
Next: merge #7→#9→#8, deploy, strict probes
```
