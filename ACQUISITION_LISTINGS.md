# Acquisition listing drafts

Marketing drafts for directories and marketplaces. **Tip is live** on `api.ukcompanyintelligence.com` (landers + `/metrics` + changes). **Live submit still needs Owner go** (third-party accounts). Prefer apex once attached (still 521).

**Live API:** `https://api.ukcompanyintelligence.com`  
**Preview fallback:** `https://company-api.ukcompanyintel.workers.dev`  
**Apex (attach pending):** `https://ukcompanyintelligence.com`  
**Templates:** [`marketing/BRAND_URLS.md`](./marketing/BRAND_URLS.md) · plan [`research/POST_BIND_EXECUTION_PLAN.md`](./research/POST_BIND_EXECUTION_PLAN.md)

## Positioning (one line)

UK Company Intelligence turns Companies House public data into an agent-ready counterparty verdict — concern, action, evidence-linked flags, and an honest coverage list.

## Short description (~300 chars)

Agent-ready UK company risk API. One call returns a counterparty verdict from Companies House register data: concern level, recommended action, evidence-linked flags, and what was not checked. Free during beta. OpenAPI + llms.txt. Not a credit score.

## Longer description

UK Company Intelligence is an HTTP API for AI agents and automated workflows that need to check UK counterparties before they commit.

- `GET /v1/company/risk?number=` — onboarding / vetting verdict
- `GET /v1/company/changes?number=&since=` — poll for material register changes (no webhooks)
- OpenAPI 3.1 at `/openapi.json`, agent guide at `/llms.txt`
- Same assessment everywhere: companies in liquidation are never “Low” or “Proceed”
- Data under Companies House Open Government Licence v3.0

Not a credit bureau. Not financial advice. Filed accounts figures, CCJs, sanctions and adverse media are out of scope today.

## Suggested directories (draft queue)

| Destination | Asset to submit | Blocker |
|---|---|---|
| RapidAPI / similar API hubs | Short + longer description, OpenAPI URL | Confirm brand URL |
| Awesome-lists / agent tool indexes | One-liner + `/llms.txt` | Confirm brand URL |
| Product Hunt (later) | Demo GIF of homepage try-it | Pricing story optional; domain preferred |
| Dev.to / Hashnode technical post | Guide lander content + curl examples | Can draft offline now |
| HN “Show HN” (later) | Honest beta framing, no payment claims | Wait for quality bar + domain |

## Curl examples for listings

```bash
curl -sS "https://api.ukcompanyintelligence.com/v1/company/risk?number=13508008" | jq .verdict
# After deploy of current tip:
# curl -sS "https://api.ukcompanyintelligence.com/v1/company/changes?number=13508008&since=2020-01-01" | jq .summary
```

## Claims we will not make

- Guaranteed solvency or creditworthiness
- Affiliation with Companies House
- That x402 or paid metering is live (deferred)
- That `/metrics`, SEO landers, or `/v1/company/changes` are live before the current tip is deployed  
- That apex `ukcompanyintelligence.com` is serving the Worker while it returns 521

## Next Marketing actions (unblocked)

1. Paste packs: [`marketing/ACQUISITION_PASTE_PACKS.md`](./marketing/ACQUISITION_PASTE_PACKS.md) (ready).
2. Dev.to draft: [`marketing/DEVTO_ARTICLE_DRAFT.md`](./marketing/DEVTO_ARTICLE_DRAFT.md) — publish after tip deploy.
3. Collect screenshot/GIF of homepage demo after next production deploy that includes landers.
4. Growth funnel + WA loop: [`marketing/GROWTH_FUNNEL.md`](./marketing/GROWTH_FUNNEL.md).
