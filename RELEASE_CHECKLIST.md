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

- [ ] Re-run `npm run probes`
- [ ] Note deploy time and version in weekly KPI notes
- [ ] If Cache API still inactive (`*.workers.dev`), leave domain decision deferred — do not invent DNS

## Probe failures

Treat any probe failure as a release blocker. File under Quality; do not “fix” by weakening the liquidation/never-Proceed invariant.
