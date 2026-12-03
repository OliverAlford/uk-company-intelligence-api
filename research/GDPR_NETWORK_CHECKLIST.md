# GDPR checklist — `/v1/company/network` (prep)

**Department:** Research  
**Date:** 3 December 2026 (Europe/London)  
**Status:** Gate before Engineering designs network SKU  
**Product intent:** Facts about the **company** via officer/PSC links — not a person risk score

## Must-pass before build

| # | Check | Pass condition |
|---|---|---|
| 1 | Lawful basis | Document basis for processing public register-derived network facts |
| 2 | Data minimisation | Cap directors walked; cache per officer; no bulk people dossiers |
| 3 | No person scoring | Output must not assign risk scores to named individuals |
| 4 | Transparency | API docs state sources, limits, and what is not inferred |
| 5 | Retention | Prefer request-time compute + short cache; no permanent people DB without review |
| 6 | Special category data | Do not process; avoid sensitive inferences |
| 7 | Rights handling | Owner path for access/erasure requests if any stored personal data exists |
| 8 | DPIA trigger | If systematic monitoring of individuals emerges, stop and escalate to Owner |

## Engineering constraints (when unblocked)

- Return company-centric facts (shared appointments, failure counts of linked companies, disqualification flags from public data)  
- Hard cap on fan-out and upstream CH calls  
- Same honesty rules: missing data ≠ pass  

## CEO rule

Do not start network implementation until this checklist is marked Pass by Research + CEO note in the weekly cycle. Owner only needed if we store personal data long-term or change legal posture.
