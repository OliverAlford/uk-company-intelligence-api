# Dev.to draft — UK company risk API for agents

**Status:** Ready to publish — tip live on api. (Owner publishes)  
**UTM CTA:** `https://ukcompanyintelligence.com/?utm_source=devto&utm_medium=article&utm_campaign=growth_wa&utm_content=cta_try`

---

# A free UK company risk API for agents

Agents that onboard UK counterparties should not treat “Companies House returned 200” as a pass. They need a **verdict**: how worried to be, what to do next, which register fields drove the call, and what was never checked.

## Try it

```bash
curl -sS "https://api.ukcompanyintelligence.com/v1/company/risk?number=13508008" | jq .verdict
```

For a company in liquidation you should see `concern: "severe"` and `action: "escalate"` — never Low risk or Proceed.

## What you get

- **concern** + **action** for workflow gates  
- **flags** with evidence pointing at Companies House fields/filings  
- **coverage** so missing data is not silent success  

Primary docs: [OpenAPI](https://api.ukcompanyintelligence.com/openapi.json) and [llms.txt](https://api.ukcompanyintelligence.com/llms.txt).

## Monitoring without webhooks

After you accept a counterparty, poll:

```bash
curl -sS "https://api.ukcompanyintelligence.com/v1/company/changes?number=00445790&since=2024-01-01"
```

(Requires the current production tip; if you get 404, the monitoring route is not deployed yet.)

## Honest limits

Not a credit score. Not affiliated with Companies House. Filed accounts figures, CCJs, sanctions and adverse media are out of scope in v1. Free during beta — no payment protocol.

## Links

- Live demo: https://ukcompanyintelligence.com/?utm_source=devto&utm_medium=article&utm_campaign=growth_wa&utm_content=cta_try  
- API: https://api.ukcompanyintelligence.com/
- Guide: `/guides/companies-house-risk-api` (on the tip)  
- MCP vs risk: `/compare/companies-house-mcp-vs-risk-api`
