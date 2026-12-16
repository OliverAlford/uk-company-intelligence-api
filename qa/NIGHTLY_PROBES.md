# Production probes schedule

**Department:** QA · **Updated:** 16 December 2026 (Europe/London)  
**Preferred live bases:** `https://api.ukcompanyintelligence.com` and apex `https://ukcompanyintelligence.com`

## Command

```bash
npm run probes -- --base https://api.ukcompanyintelligence.com --strict
npm run probes -- --base https://ukcompanyintelligence.com --strict
```

## When

- **GitHub Actions:** `.github/workflows/probes.yml`
  - Cron every **6 hours** (`17 */6 * * *`)
  - On push to `main`
  - `workflow_dispatch`
  - Failure step writes an alert summary (primary tip uptime signal)
- **Post-deploy:** `--strict` required (no SKIP)
- **Pre-deploy / stale tip:** non-strict may SKIP undeployed routes

## What is asserted (high level)

- Liquidation / Tesco risk invariants
- Changes + why_material / truncation / poll_hint
- OpenAPI + llms
- `/metrics` shape + `/status` reliability (rate limits, companies_house, degraded/circuit when present)
- Search + tools/search
- Watchlist + v1 bulk smokes
- Risk latency budget via `X-UKCI-Latency-Ms` (strict)
- Honest `/pricing` 404

## Failures

Any FAIL on liquidation safety is a release blocker. Do not weaken invariants to go green.

## Optional

`QA_STRIKE_OFF_NUMBER` live strike-off case — see `qa/STRIKE_OFF_VERIFICATION.md`.
