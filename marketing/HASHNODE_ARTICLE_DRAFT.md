# Hashnode draft — UK counterparty risk for agents

**Status:** Ready to publish — tip + apex live (Owner publishes)  
**UTM CTA:** `https://ukcompanyintelligence.com/?utm_source=hashnode&utm_medium=article&utm_campaign=growth_wa&utm_content=cta_try`

---

# Gate a UK counterparty before your agent commits

Agents that treat “Companies House returned 200” as clearance will mis-fire on liquidation and strike-off. You want a **verdict**: concern, action, evidence, and what was never checked.

## Try it

```bash
curl -sS "https://api.ukcompanyintelligence.com/v1/company/risk?number=13508008" | jq .verdict
```

Expect `severe` / `escalate` for a company in liquidation — never Low or Proceed.

## Two product tools

1. **Gate:** `GET /v1/company/risk`  
2. **Monitor:** `GET /v1/company/changes?since=…` (poll; no webhooks)

Docs: [OpenAPI](https://api.ukcompanyintelligence.com/openapi.json) · [llms.txt](https://ukcompanyintelligence.com/llms.txt)

## Honest limits

Not a credit score. Not full KYB. Not affiliated with Companies House. Free during beta.

**CTA:** https://ukcompanyintelligence.com/?utm_source=hashnode&utm_medium=article&utm_campaign=growth_wa&utm_content=cta_try
