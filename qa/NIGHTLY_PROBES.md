# Nightly probe schedule

**Department:** QA · **Date:** 3 December 2026 (Europe/London)

## Command

```bash
npm run probes -- --strict
# or
node scripts/live-probes.mjs https://company-api.ukcompanyintel.workers.dev --strict
```

## When

- **Pre-deploy / undeployed routes:** `npm run probes` (allows SKIP)  
- **Post Wave 1 deploy:** `--strict` required (no SKIP)  
- **Cadence:** nightly once deploy path is stable (GitHub scheduled workflow optional — Engineering Auto)

## Failures

Any FAIL is a release blocker. Do not weaken liquidation invariants to go green.

## Optional

`QA_STRIKE_OFF_NUMBER` live strike-off case — see `qa/STRIKE_OFF_VERIFICATION.md` when present on OS branch.
