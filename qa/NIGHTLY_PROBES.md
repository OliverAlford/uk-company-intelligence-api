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

### Non-strict run (Europe/London, same day)

```text
PASS  liquidation risk / severe / escalate / never Low
PASS  tesco risk 200 / not severe / has score
SKIP  changes, openapi-changes, llms-changes, sitemap, metrics, status (6)
PASS  pricing still honest 404
→ Core probes passed
```

CLI accepts `--base <url>` or a positional base URL (default `https://api.ukcompanyintelligence.com`).

## Failures

Any FAIL on liquidation safety is a release blocker. Do not weaken invariants to go green.

## Optional

`QA_STRIKE_OFF_NUMBER` live strike-off case — see `qa/STRIKE_OFF_VERIFICATION.md`.
