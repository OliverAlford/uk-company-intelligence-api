# Partner embed one-pager

**Dept:** Marketing · **Backlog:** T069 · **Auto:** Yes · **Status:** Draft for partners (not a signed agreement)

## What partners get

A free, agent-native UK counterparty check they can link or call from onboarding / KYB / agent workflows:

| Surface | Use |
|---|---|
| `GET /v1/company/risk?number=` | Decision: concern, action, evidence-linked flags |
| `GET /v1/company/changes?number=&since=` | Poll monitoring (no webhooks) |
| `/llms.txt` + `/openapi.json` | Agent discovery |
| Homepage live demo | Human QA of the same endpoint |

**Base URL (beta):** `https://company-api.ukcompanyintel.workers.dev`

## Embed patterns (honest)

1. **Deep link** — send users to `/?number={co}#try` (demo) or document curl in your docs.
2. **Server-side call** — your backend `GET`s risk/changes; never expose a pretend “official CH” badge.
3. **MCP** — point at repo `mcp/server.mjs` (stdio scaffold) with `UKCI_BASE_URL` set.

UTM: follow [`UTM_CONVENTIONS.md`](./UTM_CONVENTIONS.md), e.g. `utm_source=partner&utm_medium=embed&utm_campaign={partner_slug}`.

## Copy they may reuse

> UK Company Intelligence turns Companies House public data into a counterparty verdict (concern, action, evidence, coverage gaps) for automated workflows. Free during beta. Not a credit score. Not affiliated with Companies House. Data under OGL v3.0.

## Must not say

- Payments / x402 work
- Credit scores, solvency guarantees, “KYC complete”
- Affiliation or endorsement by Companies House

## Commercial note

Pricing and paid plans are **Owner-deferred**. Partners should treat current access as free beta. No revenue share terms in this draft.
