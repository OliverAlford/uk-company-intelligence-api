# Social thread drafts (X / LinkedIn)

**Dept:** Marketing · **Backlog:** T081 · **Auto:** Yes · **Status:** Drafts only — hold publish  
**Voice:** [`BRAND_VOICE.md`](./BRAND_VOICE.md)

## Hard bans

No payment / x402 / “buy” / credit score / “official Companies House” / fake metrics.

---

## Thread A — X (builder)

1/ We rebuilt UK company checks for agents: one call → concern, action, evidence-linked flags, and an explicit “not checked” list.

2/ The bug that mattered: some flows could treat a company in liquidation as Low / Proceed. One `assess()` now backs every route. Not-active ⇒ never Low.

3/ Primary surface: `GET /v1/company/risk?number=…`  
Monitoring: poll `GET /v1/company/changes` (no webhooks).

4/ Free during beta. OGL v3.0 data. Not a credit score. Not affiliated with Companies House.  
Demo + OpenAPI: company-api.ukcompanyintel.workers.dev

---

## Thread B — LinkedIn (KYB / ops)

**Hook:** Counterparty checks fail quietly when APIs hide gaps.

UK Company Intelligence is an agent-native verdict layer on the Companies House register: concern + recommended action + flags tied to the exact field or filing + coverage of what was not examined.

Built for automated onboarding and agent tools — not a human BI suite. Liquidation and other not-active statuses are never scored as Low risk.

Free beta · OpenAPI · llms.txt · poll-based monitoring · no payment protocol yet.

---

## Thread C — single post (Show HN echo)

“Show HN-style: UK counterparty risk API for agents — evidence-linked flags, honest coverage, liquidation never Low. Free beta, no payments. https://company-api.ukcompanyintel.workers.dev”

## UTM

Append listing UTMs per [`UTM_CONVENTIONS.md`](./UTM_CONVENTIONS.md) when publishing.
