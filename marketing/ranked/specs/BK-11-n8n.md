# BK-11 — n8n community template

## Engineering

1. Ship `/n8n-uk-company-risk` page (LP-053 in `marketing/build/landing-pages-021-070.json`).
2. Host a downloadable workflow stub at `/templates/n8n-uk-company-risk.json` (static JSON):
   - HTTP Request → `GET /v1/company/risk?number={{company_number}}`
   - IF node on `verdict.action`

## Acceptance

- [ ] Template JSON validates as JSON
- [ ] LP documents import steps
- [ ] No secrets in template
