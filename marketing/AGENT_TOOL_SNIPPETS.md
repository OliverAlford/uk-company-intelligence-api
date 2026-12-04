# Agent tool-definition snippets

**Department:** Marketing + Engineering · **Date:** 3 December 2026 (Europe/London)  
**Live API base:** `https://api.ukcompanyintelligence.com`  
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

## Discovery

- `{base}/llms.txt`
- `{base}/openapi.json`

## Honesty

Free during beta. No payment protocol. Not affiliated with Companies House. OGL v3.0 data.
