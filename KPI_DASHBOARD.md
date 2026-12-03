# UK Company Intelligence — KPI Dashboard

**Companion to:** `GOVERNANCE.md` §6  
**Updated:** 3 December 2026 (Europe/London)  
**Review:** Every Monday CEO weekly review  

Owner decisions on **pricing**, **x402**, and **domain finalisation** are deferred. Commercial conversion KPIs are tracked as blocked, not as team failures.

## This week’s operating priorities (CEO)

1. Product quality  
2. SEO (host-agnostic prep; indexation waits on domain)  
3. Documentation  
4. CI/CD  
5. User acquisition  

## Scorecard

| Pillar | KPI | How to measure | Owner | Status rule while domain/pricing/x402 deferred |
|---|---|---|---|---|
| Quality | Vitest pass rate | `npm test` in CI / local | Quality + Engineering | Must be 100% on `main` |
| Quality | Typecheck | `npm run typecheck` | Engineering | Must be clean |
| Quality | Liquidation safety | Tests + live `13508008` → severe/escalate | Quality | 0 tolerance |
| Quality | Live probe pass rate | Nightly script vs public Worker | Quality | Target 100% once script ships |
| Quality | Honesty incidents | Crawl `/`, `/llms.txt`, pricing/x402 messages | Quality + Marketing | Target 0 |
| SEO | Landers 1–10 shipped | Count routes+copy | Marketing + Engineering | Count progress; do not require custom domain to draft |
| SEO | Custom domain live | DNS + Worker route | Owner + Engineering | **DEFERRED** |
| Docs | README / OpenAPI / llms.txt current | Diff vs live behaviour | Engineering + Marketing | Required every RC |
| Docs | Governance current | `GOVERNANCE.md` matches practice | CEO | Monthly |
| CI/CD | CI on every PR | GitHub Actions | Engineering | Required after CI workflow merges |
| CI/CD | Preview-before-prod | RC checklist | Quality + Engineering | Required for prod promote |
| Acquisition | Listing drafts | Count prepared | Marketing | L1 allowed |
| Acquisition | Listings published | Live directories | Marketing | Needs Owner brand OK |
| Acquisition | Competitor delta filed | Weekly note | Marketing | 1 / week |
| Revenue | Paid calls | x402 / billing | CEO | **DEFERRED** |

## Monday snapshot template

```text
Week of: YYYY-MM-DD (Europe/London)
Quality: tests __/__ | probes __% | honesty __ | OpenAPI drift __
Docs: README Y/N | OpenAPI/llms reviewed Y/N | GOVERNANCE drift Y/N
CI/CD: CI green __ | failed checks __ | promotes __
SEO: landers __/10 | domain: DEFERRED
Acquisition: listing drafts __ | competitor delta Y/N
Owner blockers: pricing | x402 | domain
Shipped:
Next briefs:
```
