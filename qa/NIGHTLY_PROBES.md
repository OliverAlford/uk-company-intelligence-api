# Nightly probe schedule

**Department:** QA · **Date:** 4 December 2026 (Europe/London)  
**Preferred live base:** `https://api.ukcompanyintelligence.com`

## Command

```bash
# Brand API custom domain (preferred)
npm run probes -- --base https://api.ukcompanyintelligence.com --strict

# Preview fallback
npm run probes -- --base https://company-api.ukcompanyintel.workers.dev --strict
```

## When

- **Pre-deploy / undeployed routes on tip:** allow non-strict if routes 404 on stale prod  
- **Post deploy of current tip to api.:** `--strict` required (no SKIP)  
- **Cadence:** nightly once deploy path is stable

## Current prod note (4 Dec 2026)

Live api. still serves OpenAPI **1.1.0** until Owner deploys PR #25 — expect `/metrics`, landers, `/changes` to fail strict probes until then. Risk path should still pass.

## Failures

Any FAIL on liquidation safety is a release blocker. Do not weaken invariants to go green.

## Optional

`QA_STRIKE_OFF_NUMBER` live strike-off case — see `qa/STRIKE_OFF_VERIFICATION.md`.
