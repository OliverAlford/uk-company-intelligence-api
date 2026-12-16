# UK Company Intelligence

[![npm](https://img.shields.io/npm/v/uk-company-risk-mcp?label=npm%20MCP%20server)](https://www.npmjs.com/package/uk-company-risk-mcp)
[![Glama MCP score](https://glama.ai/mcp/servers/OliverAlford/uk-company-intelligence-api/badges/score.svg)](https://glama.ai/mcp/servers/OliverAlford/uk-company-intelligence-api)
[![CI](https://github.com/OliverAlford/uk-company-intelligence-api/actions/workflows/ci.yml/badge.svg)](https://github.com/OliverAlford/uk-company-intelligence-api/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

**UK company counterparty risk for AI agents and onboarding workflows.** One call turns Companies House register data into a decision: how worried to be, what to do next, which evidence drove it, and what was never checked.

Free during beta. No API key. No signup. Not a credit score. Not affiliated with Companies House.

- **Website and live demo:** <https://ukcompanyintelligence.com>
- **API:** <https://api.ukcompanyintelligence.com> ([OpenAPI 3.1](https://api.ukcompanyintelligence.com/openapi.json), [llms.txt](https://api.ukcompanyintelligence.com/llms.txt))
- **MCP server:** [`uk-company-risk-mcp`](./mcp/README.md) on npm, listed on [Glama](https://glama.ai/mcp/servers/OliverAlford/uk-company-intelligence-api)

## Install the MCP server in 60 seconds

Requires Node.js 18+.

```bash
# Claude Code
claude mcp add uk-company-risk -- npx -y uk-company-risk-mcp
```

Claude Desktop, Cursor, Windsurf and Cline:

```json
{
  "mcpServers": {
    "uk-company-risk": { "command": "npx", "args": ["-y", "uk-company-risk-mcp"] }
  }
}
```

Then ask: *"Check UK company 13508008 before we sign a contract."* VS Code config and tool details are in [`mcp/README.md`](./mcp/README.md).

| Tool | Purpose |
|---|---|
| `uk_company_search` | Company name to Companies House number |
| `uk_company_risk` | Verdict: concern, action, evidence-linked flags, coverage |
| `uk_company_changes` | Material register and filing changes since a date |
| `uk_company_risk_bulk` | Full-evidence verdicts for up to 10 companies |

## Use the HTTP API

```bash
curl -sS "https://api.ukcompanyintelligence.com/search?q=Tesco"
curl -sS "https://api.ukcompanyintelligence.com/v1/company/risk?number=00445790"
curl -sS "https://api.ukcompanyintelligence.com/v1/company/changes?number=00445790&since=2025-01-01"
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

def get(path):
    with urllib.request.urlopen(base + path) as r:
        return json.load(r)

hits = get("/search?q=" + urllib.parse.quote("Tesco"))
number = hits["items"][0]["company_number"]
print(get("/v1/company/risk?number=" + urllib.parse.quote(number))["verdict"])
```

### What a verdict looks like

`GET /v1/company/risk?number=13508008`

```json
{
  "company": { "company_number": "13508008", "company_name": "GLOBAL AIRLINES LTD", "company_status": "liquidation" },
  "verdict": {
    "concern": "severe",
    "action": "escalate",
    "headline": "Not assessed: company is in liquidation",
    "reasons": ["Company is in liquidation", "1 insolvency case(s) on record"]
  },
  "flags": [
    {
      "code": "in_insolvency_process",
      "severity": "critical",
      "title": "Company is in liquidation",
      "evidence": [{ "source": "company-profile", "field": "company_status", "value": "liquidation" }]
    }
  ],
  "coverage": {
    "checked": ["register_status", "overdue_accounts", "insolvency_cases", "charges"],
    "not_covered": ["Filed accounts figures are not analysed", "CCJs, sanctions and adverse media are not covered"]
  }
}
```

A company in liquidation is never reported as low concern or "proceed". Every flag links to the filing or register field behind it. The response is shortened here.

## Endpoints

| Endpoint | What it does |
|---|---|
| `GET /v1/company/risk?number=` | Counterparty verdict. Optional `prior_concern` (adds `concern_delta`) and `include_changes=1` |
| `GET /v1/company/changes?number=&since=` | Material changes with category, severity, evidence and recommended follow-up. ETag and `304` supported |
| `POST\|GET /v1/company/risk/bulk` | Full-evidence verdicts for up to **10** companies; `.csv` and `.xlsx` downloads |
| `GET /search?q=` | Name to company number |
| `GET /watchlist`, `/compare`, `/bulk` | Light triage for up to 20 companies (profile and insolvency only) |
| `GET /status` | Live health, Companies House status, circuit breaker, rate-limit documentation |

Browser tools: [`/tools/search`](https://ukcompanyintelligence.com/tools/search), [`/tools/bulk-screen`](https://ukcompanyintelligence.com/tools/bulk-screen), [`/tools/changes`](https://ukcompanyintelligence.com/tools/changes), [`/tools/agents`](https://ukcompanyintelligence.com/tools/agents).

## Monitoring without accounts

Store the `snapshot` from each risk response and send its concern back as `prior_concern` on the next check to get `concern_delta` (direction and why). Poll `/v1/company/changes` with `If-None-Match` to get cheap `304`s when nothing moved. There are no webhooks in beta.

## Reliability and limits

- Abuse protection per Cloudflare isolate: about **90 requests per minute** for most routes and **20 per minute** for bulk, compare and watchlist. Over the limit returns `429` `client_rate_limited` with `Retry-After`. These are not billing quotas.
- Companies House outages fail fast with `503 upstream_unavailable` and `Retry-After` rather than guessed results. See `/status`.
- Every response carries `X-UKCI-Latency-Ms`. Production probes run on a schedule (`probes.yml`).
- Free during beta; no payment protocol is implemented. Pricing and limits may change; changes are recorded in [`CHANGES.md`](./CHANGES.md).

## What this is not

Register and filing-compliance signals only. Not a credit score, not financial advice, not a sanctions or adverse-media screen, and not affiliated with Companies House. Accounts figures, CCJs and director networks are out of scope today; every response lists what was not covered.

## Development

```bash
npm install
npm run ci       # typecheck, tests, honesty lint, changelog check
npm run demo     # mock data at http://127.0.0.1:8788
npm run probes -- --base https://api.ukcompanyintelligence.com
```

The service is a Cloudflare Worker named `company-api`. The Companies House key is the Worker secret `CH_API_KEY` and is never committed. The MCP server in [`mcp/`](./mcp) is a separate zero-dependency npm package that proxies the public API.

Report bugs or integration problems in [GitHub Issues](https://github.com/OliverAlford/uk-company-intelligence-api/issues). If you integrated this into something, tell us; it shapes what gets built next.

Project operations, roadmap and internal notes: [`ROADMAP.md`](./ROADMAP.md), [`CHANGES.md`](./CHANGES.md), [`engineering/`](./engineering), [`marketing/`](./marketing), [`research/`](./research).

## License

Software in this repository is licensed under the [MIT License](./LICENSE).

Companies House register data used by the API remains public sector information under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Not affiliated with Companies House.
