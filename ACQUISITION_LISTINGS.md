# Acquisition listing drafts

Marketing drafts for directories and marketplaces. **Do not submit live** until Owner confirms the public brand URL (domain decision deferred). Use the current workers.dev host only if a listing explicitly allows a temporary URL.

**Live base (temporary):** `https://company-api.ukcompanyintel.workers.dev`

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
curl -sS "https://company-api.ukcompanyintel.workers.dev/v1/company/risk?number=13508008" | jq .verdict
curl -sS "https://company-api.ukcompanyintel.workers.dev/v1/company/changes?number=13508008&since=2020-01-01" | jq .summary
```

## UTM’d public links (draft — temporary workers.dev host)

Use these in listing drafts so `/metrics.utm_sources` and WA can attribute campaigns. See [`marketing/UTM_CONVENTIONS.md`](./marketing/UTM_CONVENTIONS.md) and [`marketing/TRAFFIC_VISIBILITY.md`](./marketing/TRAFFIC_VISIBILITY.md).

| Channel | Draft URL |
|---|---|
| RapidAPI | `https://company-api.ukcompanyintel.workers.dev/?utm_source=rapidapi&utm_medium=listing&utm_campaign=wave1_beta&utm_content=cta_try` |
| Awesome / agent indexes | `https://company-api.ukcompanyintel.workers.dev/llms.txt?utm_source=awesome_agents&utm_medium=listing&utm_campaign=wave1_beta` |
| MCP directory | `https://company-api.ukcompanyintel.workers.dev/use-cases/agent-tools?utm_source=mcp_dir&utm_medium=listing&utm_campaign=wave1_beta` |
| Dev.to | `https://company-api.ukcompanyintel.workers.dev/guides/companies-house-risk-api?utm_source=devto&utm_medium=article&utm_campaign=wave1_beta&utm_content=cta_try` |
| Show HN | `https://company-api.ukcompanyintel.workers.dev/?utm_source=hn&utm_medium=social&utm_campaign=wave1_beta&utm_content=cta_try` |
| Product Hunt | `https://company-api.ukcompanyintel.workers.dev/?utm_source=ph&utm_medium=listing&utm_campaign=wave1_beta&utm_content=cta_try` |

**Live submit still waits on Owner domain/brand.** Drafts may use workers.dev with UTMs marked temporary.

## Claims we will not make

- Guaranteed solvency or creditworthiness
- Affiliation with Companies House
- That x402 or paid metering is live (deferred)
- That Cache API / custom-domain rate limits are active on workers.dev

## Next Marketing actions (unblocked)

1. Turn this doc into platform-specific paste packs (one file per directory) once URL is final.
2. Draft the Dev.to technical post from `/guides/companies-house-risk-api` copy.
3. Collect screenshot/GIF of homepage demo after next production deploy that includes landers.
