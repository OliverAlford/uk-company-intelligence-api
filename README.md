# UK Company Intelligence API

Agent-ready UK company counterparty risk signals from Companies House public data.

**Live API:** https://api.ukcompanyintelligence.com  
**Preview fallback:** https://company-api.ukcompanyintel.workers.dev  
**Brand apex (Worker attach pending — currently 521):** `ukcompanyintelligence.com`  
**Primary endpoint:** `GET /v1/company/risk?number=00445790`  
**Monitoring (after deploy of current tip):** `GET /v1/company/changes?number=00445790&since=2025-01-01`  
**OpenAPI:** https://api.ukcompanyintelligence.com/openapi.json  
**Agents:** https://api.ukcompanyintelligence.com/llms.txt  

Post-bind plan: [`research/POST_BIND_EXECUTION_PLAN.md`](./research/POST_BIND_EXECUTION_PLAN.md)

Register and filing-compliance signals only. Not a credit score, not financial advice, not affiliated with Companies House. All endpoints are free during beta; no payment protocol is implemented yet. Pricing and x402 remain Owner-gated.

## Agent quickstart

```bash
curl -sS "https://api.ukcompanyintelligence.com/v1/company/risk?number=13508008"
curl -sS "https://api.ukcompanyintelligence.com/llms.txt"
# After deploy of current tip:
# curl -sS "https://api.ukcompanyintelligence.com/v1/company/changes?number=13508008&since=2025-01-01"
# curl -sS "https://api.ukcompanyintelligence.com/metrics"
```

Tool-definition JSON: [`marketing/AGENT_TOOL_SNIPPETS.md`](./marketing/AGENT_TOOL_SNIPPETS.md)  
MCP stdio scaffold: [`mcp/README.md`](./mcp/README.md) (`node mcp/server.mjs`)

## Local development

```bash
npm install
npm run ci       # typecheck + tests
npm run demo     # mock data at http://127.0.0.1:8788
npm run probes -- --base https://api.ukcompanyintelligence.com
```

Worker name: `company-api`. Companies House key is the Cloudflare secret binding `CH_API_KEY` (never commit it). Optional: `CF_WEB_ANALYTICS_TOKEN` for Web Analytics.

## Company governance

- [`ROADMAP.md`](./ROADMAP.md) — wave sequencing
- [`BACKLOG.md`](./BACKLOG.md) — execute / automate / approval inventory
- [`BACKLOG_100.md`](./BACKLOG_100.md) — 100 ROI-ranked tasks (Product / Marketing / Research / QA)
- [`CONTINUOUS_EXECUTION_QUEUE.md`](./CONTINUOUS_EXECUTION_QUEUE.md) — Auto task queue (no Owner wait)
- [`AUTONOMOUS_CONTINUITY.md`](./AUTONOMOUS_CONTINUITY.md) — why the queue stops offline + timer-based continuity design
- [`AUTONOMOUS_EXECUTION_POLICY.md`](./AUTONOMOUS_EXECUTION_POLICY.md) — Auto vs Owner §3 gates
- [`EXECUTION_PLAN.md`](./EXECUTION_PLAN.md) — unblocked work while pricing/x402/domain are deferred
- [`GOVERNANCE.md`](./GOVERNANCE.md) — official operating system (CEO, Marketing, Engineering, Quality)
- [`KPI_DASHBOARD.md`](./KPI_DASHBOARD.md) — weekly KPI scorecard
- [`RELEASE_CHECKLIST.md`](./RELEASE_CHECKLIST.md) — Quality pre-merge / pre-deploy gate
- [`CI_AND_DEPLOYMENT.md`](./CI_AND_DEPLOYMENT.md) · [`engineering/DEPLOY_RUNBOOK.md`](./engineering/DEPLOY_RUNBOOK.md)
- [`ACQUISITION_LISTINGS.md`](./ACQUISITION_LISTINGS.md) — Marketing directory drafts (hold live submit)
- [`CEO_INSTRUCTIONS.md`](./CEO_INSTRUCTIONS.md) — Owner mandate and hard approval gates
- [`PROJECT_VISION.md`](./PROJECT_VISION.md) — product handover and architecture
- [`CHANGES.md`](./CHANGES.md) — contract and behaviour changes
- [`research/POST_BIND_EXECUTION_PLAN.md`](./research/POST_BIND_EXECUTION_PLAN.md) — measurement → growth → SEO
- [`research/EXEC_BRIEFING_POST_API_BIND.md`](./research/EXEC_BRIEFING_POST_API_BIND.md) — next 10 ROI actions

## CI locally

```bash
npm run ci   # typecheck + vitest + honesty lint
```

## Licence note

Contains public sector information from Companies House licensed under the Open Government Licence v3.0.
