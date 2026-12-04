# Case-study template (synthetic)

**Dept:** Marketing · **Backlog:** T080 · **Auto:** Yes · **Rule:** Mark every example as synthetic until a real customer consents in writing.

## Banner (required)

> **Synthetic illustration.** Not a real customer deployment. Numbers below are public Companies House fixtures / demo data.

## Title pattern

`How an [ICP role] stopped treating liquidation as “Low risk” with one UKCI call`

## Sections

1. **Context** — Who (persona), what workflow (agent / KYB / AP onboarding), volume assumption.
2. **Before** — Raw CH proxy or spreadsheet; risk of false Low/Proceed on not-active companies.
3. **Integration** — 5–10 lines: `GET /v1/company/risk`, optional `changes` poll; link OpenAPI / llms.txt.
4. **Outcome (illustrative)** — e.g. `13508008` → concern `severe`, action `escalate`, flags with evidence; coverage lists gaps.
5. **Honesty box** — Not a credit score; OGL v3.0; not affiliated with CH; free beta; no payments.
6. **CTA** — Try demo / curl / MCP scaffold — no “buy now”.

## Approved fixture set

| Number | Role in story |
|---|---|
| `13508008` | Liquidation / never Low |
| `00445790` | Active healthy contrast |
| `12345678` | Strike-off proposal (fixtures) |
| `06481087` | Dissolved / not_trading |

## Publish gate

Owner or Marketing lead must approve before posting under a real brand channel. Keep drafts in-repo until then.
