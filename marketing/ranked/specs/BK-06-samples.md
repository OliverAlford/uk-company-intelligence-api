# BK-06 — `/samples` Verdict Gallery (build now)

**Purpose:** Embeddable / citable example responses.

## Implement

- Static page listing at least:
  - `00445790` — low / Proceed path
  - `13508008` — severe / escalate / null score
  - `06481087` — not_trading
- Show trimmed JSON in `<pre>` (escape HTML)
- Buttons “Try live” deep-linking to `/uk-company-risk-api#try` or on-page demo
- Do not invent fields; copy from real `/v1/company/risk` shapes

## Acceptance

- [ ] Three examples render
- [ ] Liquidation example shows null score / escalate
- [ ] Sitemap + OGL footer
