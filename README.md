# UK Company Intelligence API

Agent-ready UK company counterparty risk signals from Companies House public data.

**Live:** https://company-api.ukcompanyintel.workers.dev  
**Primary endpoint:** `GET /v1/company/risk?number=00445790`  
**OpenAPI:** https://company-api.ukcompanyintel.workers.dev/openapi.json  
**Agents:** https://company-api.ukcompanyintel.workers.dev/llms.txt

Register and filing-compliance signals only. Not a credit score, not financial advice, not affiliated with Companies House. All endpoints are free during beta; no payment protocol is implemented yet.

## Local development

```bash
npm install
npm test
npm run typecheck
npm run demo   # mock data at http://127.0.0.1:8788
```

Worker name: `company-api`. Companies House key is the Cloudflare secret binding `CH_API_KEY` (never commit it).

## Company governance

- [`GOVERNANCE.md`](./GOVERNANCE.md) — official operating system (CEO, Marketing, Engineering, Quality)
- [`KPI_DASHBOARD.md`](./KPI_DASHBOARD.md) — weekly KPI scorecard
- [`CEO_INSTRUCTIONS.md`](./CEO_INSTRUCTIONS.md) — Owner mandate and hard approval gates
- [`PROJECT_VISION.md`](./PROJECT_VISION.md) — product handover and architecture
- [`CHANGES.md`](./CHANGES.md) — contract and behaviour changes

## Licence note

Contains public sector information from Companies House licensed under the Open Government Licence v3.0.
