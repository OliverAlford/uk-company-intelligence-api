# Load / chaos under Companies House 429

**Dept:** QA · **Backlog:** T075 · **Auto:** Yes

## Automated

`tests/chaos-429.test.ts` (mock CH):

- Burst of `/v1/company/risk` under global 429 → always 429 + `Retry-After`
- `/bulk` and `/compare` under 429 → no invented Low/Proceed companies
- Filings-only 429 on risk → not an empty successful verdict

## Manual / live (after deploy)

1. Prefer not to force live CH 429 (shared quota).
2. If observed: confirm JSON error + Retry-After; probes fail closed.
3. Document flake vs real 429 in PR notes (`PROBE_FLAKINESS.md`).
