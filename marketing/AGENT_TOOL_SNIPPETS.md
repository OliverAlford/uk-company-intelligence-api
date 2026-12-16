# Agent tool-definition snippets

**Department:** Marketing + Engineering · **Date:** 5 December 2026 (Europe/London)  
**Live API base:** `https://api.ukcompanyintelligence.com`  
**Brand apex:** `https://ukcompanyintelligence.com`  
**Preview fallback:** `https://company-api.ukcompanyintel.workers.dev`

## OpenAI-style function tool (risk)

```json
{
  "name": "uk_company_risk",
  "description": "Counterparty risk verdict for a UK company from Companies House public data. Returns concern, action, evidence-linked flags and coverage gaps. Not a credit score.",
  "parameters": {
    "type": "object",
    "properties": {
      "number": {
        "type": "string",
        "description": "8-character Companies House number, e.g. 00445790"
      }
    },
    "required": ["number"]
  }
}
```

Call: `GET {base}/v1/company/risk?number={number}`

## Monitoring tool (changes)

```json
{
  "name": "uk_company_changes",
  "description": "Material UK company register/filing changes since an ISO date. Poll for monitoring; no webhooks. Ranked by severity.",
  "parameters": {
    "type": "object",
    "properties": {
      "number": { "type": "string", "description": "8-character company number" },
      "since": { "type": "string", "description": "YYYY-MM-DD; defaults to last 90 days; max 730 days lookback" }
    },
    "required": ["number"]
  }
}
```

Call: `GET {base}/v1/company/changes?number={number}&since={since}`

## Optional: name → number (HTTP search, not MCP yet)

Call: `GET {base}/search?q={name}` then pass `company_number` into `uk_company_risk`.  
Guide (after PR #26): `/guides/uk-company-search-api`

## Discovery

- `{base}/llms.txt`
- `{base}/openapi.json`
- MCP server: `npx -y uk-company-risk-mcp` (source `mcp/server.mjs`, defaults to live API base)

## Honesty

Free during beta. No payment protocol. Not affiliated with Companies House. OGL v3.0 data.
