# UK Company Intelligence API

Agent-ready UK company counterparty risk signals from Companies House public data.

**Live:** https://company-api.ukcompanyintel.workers.dev  
**Primary endpoint:** `GET /v1/company/risk?number=00445790`  
**OpenAPI:** [/openapi.json](https://company-api.ukcompanyintel.workers.dev/openapi.json) · **Agents:** [/llms.txt](https://company-api.ukcompanyintel.workers.dev/llms.txt)

Register and filing-compliance signals only. Not a credit score, not financial advice, not affiliated with Companies House. All endpoints are free during beta; no payment protocol is implemented yet.

## Local development

```bash
npm install
npm test
npm run typecheck
npm run demo   # mock data at http://127.0.0.1:8788
```

Worker name: `company-api`. Companies House key is the Cloudflare secret binding `CH_API_KEY` (never commit it).

## Company docs

- [`ORGANISATION.md`](./ORGANISATION.md) — CEO / Marketing / Development / QA operating model
- [`ROADMAP.md`](./ROADMAP.md) — Immediate / high / future tasks by department
- [`PROJECT_VISION.md`](./PROJECT_VISION.md) — product handover and architecture
- [`CEO_INSTRUCTIONS.md`](./CEO_INSTRUCTIONS.md) — CEO mandate and approval gates
- [`CHANGES.md`](./CHANGES.md) — contract and behaviour changes

## Licence note

Contains public sector information from Companies House licensed under the Open Government Licence v3.0.
