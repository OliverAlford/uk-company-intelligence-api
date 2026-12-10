# UK Company Intelligence API

Agent-ready UK company counterparty risk signals from Companies House public data.

**Live API:** https://api.ukcompanyintelligence.com  
**Brand apex:** https://ukcompanyintelligence.com (www → apex 301)  
**Preview fallback:** https://company-api.ukcompanyintel.workers.dev  
**Primary endpoint:** `GET /v1/company/risk?number=00445790`  
**Monitoring:** `GET /v1/company/changes?number=00445790&since=2025-01-01`  
**OpenAPI:** https://api.ukcompanyintelligence.com/openapi.json  
**Agents:** https://api.ukcompanyintelligence.com/llms.txt  

Post-launch Owner path: [`research/POST_LAUNCH_EXECUTION_PLAN.md`](./research/POST_LAUNCH_EXECUTION_PLAN.md) · Publish: [`marketing/OWNER_PUBLISH_NOW.md`](./marketing/OWNER_PUBLISH_NOW.md)

Register and filing-compliance signals only. Not a credit score, not financial advice, not affiliated with Companies House. All endpoints are free during beta; no payment protocol is implemented yet. Pricing and x402 remain Owner-gated.

## Agent quickstart

```bash
curl -sS "https://api.ukcompanyintelligence.com/v1/company/risk?number=13508008"
curl -sS "https://api.ukcompanyintelligence.com/v1/company/changes?number=13508008&since=2025-01-01"
curl -sS "https://api.ukcompanyintelligence.com/llms.txt"
curl -sS "https://api.ukcompanyintelligence.com/metrics"
curl -sS "https://api.ukcompanyintelligence.com/status"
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

Worker name: `company-api`. Companies House key is the Cloudflare secret binding `CH_API_KEY` (never commit it). Optional: `CF_WEB_ANALYTICS_TOKEN` for Web Analytics (Owner puts secret + redeploys).

## License

Software in this repository is licensed under the [MIT License](./LICENSE).

Companies House register data used by the API remains public sector information under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Not affiliated with Companies House.

## Owner soft-gates (not Auto)

1. Google Search Console domain verify + sitemap  
2. `CF_WEB_ANALYTICS_TOKEN` + redeploy  
3. Merge PR #26 + redeploy (newest SEO landers)  
4. Publish listings / Show HN (`marketing/OWNER_PUBLISH_NOW.md`)
