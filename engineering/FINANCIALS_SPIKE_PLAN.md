# `/v1/company/financials` — accounts-distress spike plan

**Dept:** Engineering · **Backlog:** T082 · **Auto:** Yes (plan only) · **Build:** after risk+changes live in prod + demand signal  
**Research input:** [`research/FINANCIALS_COVERAGE.md`](../research/FINANCIALS_COVERAGE.md)

## Problem

Agents want “are the accounts healthy?” Signals exist in filing *metadata* and (sometimes) iXBRL. Full figure extraction is high effort and incomplete for micro-entities.

## Spike goal (1–2 PRs max when unlocked)

Ship a **distress-signal** endpoint that never pretends completeness:

```
GET /v1/company/financials?number=00445790
```

### Proposed response sketch

| Field | Source | Notes |
|---|---|---|
| `company` | profile | number, name, status |
| `accounts` | profile.accounts | overdue, next_due, last_accounts type/date if present |
| `signals[]` | profile + filing-history categories | e.g. `accounts_overdue`, `accounts_type_micro`, `late_accounts_history` |
| `figures` | always explicit | `{ available: false, reason: "…" }` until a parser exists |
| `coverage` | required | what was / was not checked |
| `disclaimer` | required | not credit/solvency advice |

## Phase A (metadata only — preferred first ship)

1. Reuse `requireProfile` + `loadFilings`.
2. Emit flags from overdue + filing description/category patterns (accounts, late filing).
3. `figures.available = false` with honest reason.
4. OpenAPI + llms + probes + CHANGES.md.

## Phase B (optional later)

- Document retrieval + iXBRL extract for a **narrow** set (full/IFRS only).
- Hard coverage: if parse fails → `null` checks, never pass.
- Quota: 1 document fetch max per request; cache via KV design (T071).

## Non-goals

- Credit score, bank-grade underwriting, guaranteed P&L for micro-entities
- Payment gating (Owner §3)

## Exit criteria for “build now”

1. `/v1/company/changes` live in prod (merge/deploy)
2. Research still recommends distress-over-figures
3. CEO priority lock vs MCP polish / ownership

## Test plan (when building)

- Liquidation company: never “healthy” framing
- Overdue accounts → elevated/high signal
- Micro-entity: figures unavailable, not empty success
