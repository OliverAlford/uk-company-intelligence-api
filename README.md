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
| [`BUSINESS_PLAN.md`](./BUSINESS_PLAN.md) | Commercial model; monetisation deferred notes |
| [`ROADMAP.md`](./ROADMAP.md) | Sequenced waves |
| [`BACKLOG.md`](./BACKLOG.md) | Living inventory — automate / approve / execute-now |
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
