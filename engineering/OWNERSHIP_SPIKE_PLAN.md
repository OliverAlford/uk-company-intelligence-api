# `/v1/company/ownership` — PSC chain spike plan

**Dept:** Engineering · **Backlog:** T084 · **Auto:** Yes (plan only) · **Related:** existing `GET /psc`  
**Blocked sibling:** T083 network walk (GDPR) — ownership v1 stays **same-company** only

## Problem

Agents need “who controls this company?” today via raw `/psc`. Product wedge should return a **structured control summary** with evidence and coverage, not a cross-company graph (that is T083).

## Spike goal

```
GET /v1/company/ownership?number=00445790
```

### Proposed response sketch

| Field | Notes |
|---|---|
| `company` | number, name, status |
| `controllers[]` | name, kind, natures_of_control[], notified_on, ceased_on, evidence |
| `summary` | `active_count`, `ceased_count`, `has_corporate_psc`, `has_individual_psc` |
| `coverage` | PSC list fetched; **no** beneficial-owner walk across other numbers |
| `not_covered` | director networks, overseas registers, sanctions |
| `disclaimer` | register-derived; not KYC completeness |

## Implementation sketch

1. `loadPsc` (already exists) + `requireProfile`.
2. Map CH PSC items → controllers; keep natures_of_control arrays.
3. Do **not** follow `identification.registration_number` into other companies in v1 (GDPR / scope).
4. OpenAPI + llms + honesty: never claim UBO certainty.
5. CHANGES.md + probes.

## Quota

1–2 CH calls (profile optional if PSC 404 handling needs it — mirror `/psc` behaviour).

## vs `/psc`

| | `/psc` | `/v1/company/ownership` |
|---|---|---|
| Shape | thin list | verdict-ready summary + coverage |
| Product | legacy evidence | agent wedge companion to risk/changes |
| Graph | none | none in v1 |

## Exit criteria to build

1. risk+changes stable in prod
2. Research OK on same-company PSC disclosure (public register)
3. T083 remains gated until GDPR checklist pass

## Test plan (when building)

- Fixture with individual + corporate PSC
- Ceased PSC excluded from `active_count` but listed with `ceased_on`
- Empty PSC list → 200 with explicit coverage, not fake controller
- Liquidation company still returns PSC facts if CH does (no “safe owner” claim)
