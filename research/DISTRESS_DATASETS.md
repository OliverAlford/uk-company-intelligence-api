# Academic / open datasets for distress signals

**Dept:** Research · **Backlog:** T087 · **Auto:** Yes · **Feeds:** [`FINANCIALS_SPIKE_PLAN.md`](../engineering/FINANCIALS_SPIKE_PLAN.md)  
**Date:** 4 December 2026 (Europe/London)

## Goal

Find **open** sources that could validate or enrich accounts-distress *signals* without claiming credit scores — and without purchasing paid bureaux.

## Tier 1 — already in product path

| Source | Licence / access | Use |
|---|---|---|
| Companies House register + filing history | OGL v3.0 via CH API | Overdue flags, strike-off, insolvency status, filing categories |
| CH insolvency / charges resources | Same | Cases and charge events |

These remain the only **live** inputs for UKCI Phase A financials.

## Tier 2 — research / offline validation (not wired)

| Source | Notes | Caution |
|---|---|---|
| CH Accounts data product / bulk | Richer accounts metadata; ops heavy | Parse cost; micro-entity gaps |
| FAME / Orbis-style academic access | Often university-licensed | Not open; don’t imply we have it |
| Bank of England / ONS firm distress papers | Methodology inspiration | Macro, not per-company API |
| Insolvency Service statistics | Aggregate | Not company-level verdicts |
| OpenCorporates (where OGL/open) | Cross-jurisdiction | Overlap analysis separate (T079); licence check required |

## Tier 3 — do not use for product claims

- Paid credit reference files
- Scraped PDFs without clear licence
- Social / adverse media (out of scope; honesty)

## Recommendation

1. Ship financials Phase A on CH metadata only (honest `figures.available: false`).
2. Use Tier 2 offline to **spot-check** false positives/negatives on overdue vs later insolvency — document methodology, don’t ship third-party data into the Worker without licence review.
3. Revisit bulk accounts only after risk+changes are live in prod and `/metrics` shows demand.

## Honesty

Any future dataset merge must keep coverage/disclaimer blocks and OGL attribution for CH-derived facts.
