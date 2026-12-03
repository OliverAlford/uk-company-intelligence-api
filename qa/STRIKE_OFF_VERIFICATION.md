# Strike-off / Gazette live verification pack

**Department:** QA · **Date:** 3 December 2026 (Europe/London)  
**Closes:** Handover gap — “not verified anywhere” for live struck-off / strike-off-notice companies

## Invariant under test
Companies with compulsory/voluntary strike-off signals must not be marketed as Low / Proceed. Flags should surface Gazette / status-detail evidence when present in CH data.

## Fixture coverage (mock) — already in suite
- `12345678` STRIKE RISK LTD — `active-proposal-to-strike-off` + gazette compulsory notice

## Live pack (run manually / future probes)

| Step | Action | Pass |
|---|---|---|
| 1 | Search CH for a company with recent Gazette compulsory strike-off notice | Number recorded in private QA notes (do not commit PII beyond public company number) |
| 2 | `GET /v1/company/risk?number=…` | Not Low/Proceed if adverse; flags include strike-off / gazette when filings present |
| 3 | `GET /v1/company/changes?number=…&since=` (90d) | Strike-off / gazette codes appear if in window |
| 4 | Honesty | No copy claims “all strike-offs detected” |

## Automation path
Add optional `scripts/live-probes.mjs` case behind env `QA_STRIKE_OFF_NUMBER` so CI does not depend on a unstable live example by default.

## Status
- Mock: covered  
- Live: procedure ready; number selection = QA ops each quarter  
