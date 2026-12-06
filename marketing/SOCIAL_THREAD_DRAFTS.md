# Social thread drafts (X / LinkedIn)

**Dept:** Marketing · **Backlog:** T081 · **Auto:** Yes · **Status:** Drafts only — Owner publish  
**Voice:** [`BRAND_VOICE.md`](./BRAND_VOICE.md) · Prefer apex CTAs

## Hard bans

No payment / x402 / “buy” / credit score / “official Companies House” / fake metrics.

---

## Thread A — X (builder)

1/ We rebuilt UK company checks for agents: one call → concern, action, evidence-linked flags, and an explicit “not checked” list.

2/ The bug that mattered: some flows could treat a company in liquidation as Low / Proceed. One `assess()` now backs every route. Not-active ⇒ never Low.

3/ Primary surface: `GET /v1/company/risk?number=…`  
Monitoring: poll `GET /v1/company/changes` (no webhooks).

4/ Free during beta. OGL v3.0 data. Not a credit score. Not affiliated with Companies House.  
Demo: https://ukcompanyintelligence.com/?utm_source=x&utm_medium=social&utm_campaign=growth_wa&utm_content=cta_try

---

## Thread B — LinkedIn (KYB / ops)

**Hook:** Counterparty checks fail quietly when APIs hide gaps.

UK Company Intelligence is an agent-native verdict layer on the Companies House register: concern + recommended action + flags tied to the exact field or filing + coverage of what was not examined.

Built for automated onboarding and agent tools — not a human BI suite. Liquidation and other not-active statuses are never scored as Low risk.

Free beta · OpenAPI · llms.txt · poll-based monitoring · no payment protocol yet.

Try: https://ukcompanyintelligence.com/?utm_source=linkedin&utm_medium=social&utm_campaign=growth_wa&utm_content=cta_try

---

## Thread C — single post (Show HN echo)

“Show HN-style: UK counterparty risk API for agents — evidence-linked flags, honest coverage, liquidation never Low. Free beta, no payments. https://ukcompanyintelligence.com/?utm_source=hn&utm_medium=social&utm_campaign=growth_wa”

---

## Thread D — X (free API / not a bureau)

1/ Looking for a free UK company API for agents — not another credit bureau?

2/ UKCI: one call → concern + action + evidence-linked flags from Companies House. Honest coverage of what was not checked. No credit score claims.

3/ Guide: https://ukcompanyintelligence.com/guides/free-uk-company-api?utm_source=x&utm_medium=social&utm_campaign=growth_wa&utm_content=free_api  
Compare (not Creditsafe/D&B/Experian): https://ukcompanyintelligence.com/compare/creditsafe-alternative?utm_source=x&utm_medium=social&utm_campaign=growth_wa

*(After PR #26 merge+redeploy — until then use homepage CTA.)*

---

## Thread E — LinkedIn (search → verdict)

**Hook:** Agents often search by name, then forget to gate on register status.

UK Company Intelligence: resolve with `/search`, then gate with `/v1/company/risk`. Liquidation and other not-active statuses are never Low.

Free beta · OpenAPI · poll `/changes` for monitoring.

Try: https://ukcompanyintelligence.com/?utm_source=linkedin&utm_medium=social&utm_campaign=growth_wa&utm_content=search_verdict
