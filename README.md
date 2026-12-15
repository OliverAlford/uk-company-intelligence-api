# UK Company Intelligence API

Agent-ready UK company counterparty risk signals from Companies House public data.

**Live API (agents/MCP):** https://api.ukcompanyintelligence.com  
**Website:** https://ukcompanyintelligence.com (www → apex 301)  
**Preview fallback:** https://company-api.ukcompanyintel.workers.dev  
**Primary endpoint:** `GET /v1/company/risk?number=00445790`  
**Bulk (authoritative, max 10, full evidence):** `POST|GET /v1/company/risk/bulk` · UI `/tools/bulk-screen` (CSV + `.xlsx`)  
**Legacy light triage (max 20):** `GET /bulk`, `/compare`, `/watchlist`  
**Monitoring:** `GET /v1/company/changes?number=00445790&since=2025-01-01`  
**OpenAPI:** https://api.ukcompanyintelligence.com/openapi.json  
**Agents:** https://api.ukcompanyintelligence.com/llms.txt  

Post-launch Owner path: [`research/POST_LAUNCH_EXECUTION_PLAN.md`](./research/POST_LAUNCH_EXECUTION_PLAN.md) · Publish: [`marketing/OWNER_PUBLISH_NOW.md`](./marketing/OWNER_PUBLISH_NOW.md)

Register and filing-compliance signals only. Not a credit score, not financial advice, not affiliated with Companies House. All endpoints are free during beta; no payment protocol is implemented yet. Pricing and x402 remain Owner-gated.

**Client rate limits (abuse protection, not billing):** ~**90 req/min** per Cloudflare isolate for most API routes; ~**20 req/min** for bulk/compare/watchlist. Over limit → `429` `client_rate_limited` with `Retry-After`. Headers: `X-UKCI-Client-RateLimit`, `X-RateLimit-*`. See `/status.reliability.client_rate_limit_limits`.

## Agent quickstart

Name → number → risk (then optional changes):

```bash
curl -sS "https://api.ukcompanyintelligence.com/search?q=Tesco"
curl -sS "https://api.ukcompanyintelligence.com/v1/company/risk?number=00445790"
curl -sS "https://api.ukcompanyintelligence.com/v1/company/changes?number=00445790&since=2025-01-01"
curl -sS "https://api.ukcompanyintelligence.com/status"
```

```javascript
const base = "https://api.ukcompanyintelligence.com";
const hits = await fetch(`${base}/search?q=${encodeURIComponent("Tesco")}`).then((r) => r.json());
const number = hits.items[0].company_number;
const risk = await fetch(`${base}/v1/company/risk?number=${encodeURIComponent(number)}`).then((r) => r.json());
console.log(risk.verdict);
```

```python
import json, urllib.parse, urllib.request

base = "https://api.ukcompanyintelligence.com"

def get(path: str):
    with urllib.request.urlopen(base + path) as r:
        return json.load(r)

hits = get("/search?q=" + urllib.parse.quote("Tesco"))
number = hits["items"][0]["company_number"]
risk = get("/v1/company/risk?number=" + urllib.parse.quote(number))
print(risk["verdict"])
```

Tool-definition JSON: [`marketing/AGENT_TOOL_SNIPPETS.md`](./marketing/AGENT_TOOL_SNIPPETS.md)  
MCP stdio scaffold: [`mcp/README.md`](./mcp/README.md) — `uk_company_search`, `uk_company_risk`, `uk_company_changes` (`node mcp/server.mjs`)  
Product UIs: `/tools/search`, `/tools/bulk-screen`, `/tools/changes`, `/tools/agents`

## Glama MCP listing

Try the MCP server on Glama before installing locally:

- Listing (tools + quality score): [OliverAlford/uk-company-intelligence-api on Glama](https://glama.ai/mcp/servers/OliverAlford/uk-company-intelligence-api)
- [![OliverAlford/uk-company-intelligence-api MCP server](https://glama.ai/mcp/servers/OliverAlford/uk-company-intelligence-api/badges/score.svg)](https://glama.ai/mcp/servers/OliverAlford/uk-company-intelligence-api)
- Test online with [MCP Inspector](https://glama.ai/mcp/inspector)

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
3. Publish from [`marketing/LAUNCH_OWNER_PACK.md`](./marketing/LAUNCH_OWNER_PACK.md) / Day 1 dirs [`marketing/DAY1_DIRECTORY_SUBMISSIONS.md`](./marketing/DAY1_DIRECTORY_SUBMISSIONS.md)  
4. awesome-mcp-servers PR ([`marketing/AWESOME_MCP_PR_READY.md`](./marketing/AWESOME_MCP_PR_READY.md)) — Glama already approved  
5. SEO landers remain parked (#76) until CEO clears
