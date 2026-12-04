# Draft: Build an agent that won't onboard a company in liquidation

**Channel:** Dev.to / Hashnode (draft only — publish when Wave 1 is deployed)  
**UTM:** `?utm_source=devto&utm_medium=article&utm_campaign=wave1_beta&utm_content=cta_try`  
**Honesty:** Free during beta. Not a credit score. Not affiliated with Companies House. No payments live.

## Outline

1. **Hook** — Agents that trust raw Companies House JSON can still “Proceed” a company in liquidation if they mis-read status fields.
2. **Problem** — Free register data ≠ decision. Missing data must not look like a pass.
3. **Solution** — `GET /v1/company/risk?number=` returns `concern`, `action`, evidence-linked `flags`, and `coverage`.
4. **Invariant** — Liquidation → `severe` / `escalate`; never Low / Proceed.
5. **Repeat use** — `GET /v1/company/changes?number=&since=` for monitoring without webhooks.
6. **Try it** — curl examples + link to live demo (UTM’d).
7. **Limits** — No accounts figures, CCJs, sanctions, networks (yet). OGL v3.0.

## Curl block

```bash
curl -sS "https://company-api.ukcompanyintel.workers.dev/v1/company/risk?number=13508008" | jq .verdict
curl -sS "https://company-api.ukcompanyintel.workers.dev/v1/company/changes?number=13508008&since=2025-01-01" | jq .summary
```

## CTA

Try the homepage demo → OpenAPI → `llms.txt` for agent tool wiring.

## Do not include

Payment claims, credit-score language, “official Companies House” wording.
