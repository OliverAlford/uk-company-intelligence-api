# Release checklist

Quality gate before merge to `main` or any production deploy. Owner hard gates (delete, credentials, billing, destructive data, DNS) still require Owner approval — this checklist does not replace them.

## Pre-merge (every PR)

- [ ] `npm ci` (or `npm install`) succeeds
- [ ] `npm run ci` (`typecheck` + `test`) is green locally
- [ ] GitHub Actions CI is green on the PR branch (when workflow is on `main`)
- [ ] OpenAPI paths match router (`tests/http.test.ts` OpenAPI sync)
- [ ] No secrets, API keys, or wallet addresses in the diff
- [ ] `CHANGES.md` updated if callers could notice a contract change
- [ ] Pricing / x402 / DNS changes absent unless Owner explicitly approved

## Pre-deploy (Worker `company-api`)

- [ ] Deploy target confirmed (staging vs production)
- [ ] `CH_API_KEY` secret already bound in Cloudflare (do not rotate without Owner)
- [ ] Run `npm run probes` against the URL about to go live (or current production before cutover)
- [ ] Spot-check: liquidation `13508008` → `verdict.concern=severe`, never Low/Proceed
- [ ] Spot-check: Tesco `00445790` → assessed, not severe
- [ ] Spot-check: `/v1/company/changes?number=13508008&since=2020-01-01` returns insolvency steps
- [ ] Spot-check: `/openapi.json` and `/llms.txt` load; `/sitemap.xml` lists landers
- [ ] Rollback plan known (previous Worker version in Cloudflare dashboard)

## After deploy

- [ ] Re-run `npm run probes -- --base https://api.ukcompanyintelligence.com --strict`
- [ ] Spot-check apex `https://ukcompanyintelligence.com/` 200; www → 301
- [ ] After PR #26: verify newest landers 200 (see `marketing/OWNER_PUBLISH_NOW.md` curls)
- [ ] Optional: confirm WA beacon in view-source if `CF_WEB_ANALYTICS_TOKEN` was set
- [ ] Note deploy time and version in weekly KPI notes

## Probe failures

Treat any probe failure as a release blocker. File under Quality; do not “fix” by weakening the liquidation/never-Proceed invariant.

## Live strike-off / Gazette verification (EX-14)

Mocks cover Gazette slug matching. After each production promote, Quality should also:

1. Find a currently active company with a recent compulsory or voluntary Gazette strike-off notice on the public register (or a proposal-to-strike-off status).
2. Call `GET /v1/company/risk?number=…` and confirm the expected flag (`compulsory_strike_off_notice`, `voluntary_strike_off_application`, or `proposal_to_strike_off`).
3. Record the company number, observed flag codes, and date in the weekly Trust Report.
4. If no live example is available that week, note **“no live strike-off sample”** — do not mark the gap as closed.
