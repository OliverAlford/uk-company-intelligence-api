# GDPR checklist — `/v1/company/network` (design gate)

**Dept:** Research · **Backlog:** T022 / T083 · **Date:** 5 December 2026 (Europe/London)  
**Status:** Checklist ready — **Fail until Pass criteria below** (blocks Engineering network build)  
**Related:** [`../engineering/OWNERSHIP_SPIKE_PLAN.md`](../engineering/OWNERSHIP_SPIKE_PLAN.md) · OGL disclaimer review

## Scope under review

A future `GET /v1/company/network` that walks **related companies** via officers / PSC links — not same-company PSC list (already in risk coverage / ownership spike).

## Pass / Fail criteria

| # | Criterion | Pass if | Current |
|---|---|---|---|
| 1 | Lawful basis documented | Documented legitimate interest or contract necessity memo for B2B counterparty tooling | Fail — memo not Owner-approved |
| 2 | Personal data minimisation | No home addresses, DOB, nationality, or residential PSC details in API JSON | Fail — design TBD |
| 3 | Purpose limitation | Network edges only for counterparty risk / KYB register context; not marketing profiles | Fail — design TBD |
| 4 | Retention | No durable person graph store without retention policy | Pass for now — no store exists |
| 5 | Transparency rights path | Owner has process stub if a person requests erasure of cached graph | Fail — no stub |
| 6 | Cross-border | No intentional non-UK person enrichment from third-party people DBs | Pass intent — CH OGL only |
| 7 | Honesty | Docs never claim “director risk score” or credit | Pass — honesty lint |

## Auto recommendation

Keep **T083 Engineering design Parked** until Owner marks rows 1–3 and 5 **Pass**. Ownership spike stays **same-company only**.

## Interim safe Auto work

- Same-company PSC honesty (`/guides/uk-psc-check-limits`) — shipped  
- Ownership spike plan — same-company only — shipped  
- Do **not** ship HTTP `/v1/company/network` routes
