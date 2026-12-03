# UK Company Intelligence API

Agent-ready UK company counterparty risk signals from Companies House public data.

**Live:** https://company-api.ukcompanyintel.workers.dev  
**Primary endpoint:** `GET /v1/company/risk?number=00445790`  
**OpenAPI:** https://company-api.ukcompanyintel.workers.dev/openapi.json  
**Agents:** https://company-api.ukcompanyintel.workers.dev/llms.txt

Register and filing-compliance signals only. Not a credit score, not financial advice, not affiliated with Companies House. Free during beta; no payment protocol is implemented yet.

## Company operating system

| Document | Role |
|---|---|
| [`PROJECT_VISION.md`](./PROJECT_VISION.md) | Mission, principles, org (CEO / Engineering / Marketing / Quality / Research) |
| [`AUTONOMOUS_EXECUTION_POLICY.md`](./AUTONOMOUS_EXECUTION_POLICY.md) | What runs automatically vs Owner-only gates |
| [`CONTINUOUS_OPERATING_CYCLE.md`](./CONTINUOUS_OPERATING_CYCLE.md) | Dept recurring work, weekly objectives, KPIs, no-approval tasks |
| [`KPI_DASHBOARD.md`](./KPI_DASHBOARD.md) | Weekly scorecard (traffic, growth, quality, revenue potential) |
| [`TRAFFIC_MEASUREMENT_PLAN.md`](./TRAFFIC_MEASUREMENT_PLAN.md) | Analytics inventory + simplest visitor/source/page/conversion stack |
| [`BUSINESS_PLAN.md`](./BUSINESS_PLAN.md) | Commercial model; monetisation deferred notes |
| [`ROADMAP.md`](./ROADMAP.md) | Sequenced waves |
| [`BACKLOG.md`](./BACKLOG.md) | Living inventory — automate / approve / execute-now |
| [`BACKLOG_100.md`](./BACKLOG_100.md) | 100 ROI-ranked tasks (Product / Marketing / Research / QA) |
| [`marketing/POSITIONING_ICP.md`](./marketing/POSITIONING_ICP.md) | Frozen ICP / positioning |
| [`research/`](./research/) | Competitor deltas, facilitator memo, GDPR checklist |
| [`HANDOVER.md`](./HANDOVER.md) | Detailed technical handover (3 Dec 2026) |
| [`CEO_INSTRUCTIONS.md`](./CEO_INSTRUCTIONS.md) | Owner mandate and hard gates |

## Local development

```bash
npm install
npm test
npm run typecheck
```

Worker name: `company-api`. Companies House key is the Cloudflare secret binding `CH_API_KEY` (never commit it).

## Licence note

Contains public sector information from Companies House licensed under the Open Government Licence v3.0.
