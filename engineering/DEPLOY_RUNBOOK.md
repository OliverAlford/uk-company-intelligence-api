# Deploy runbook (Owner promote)

**Department:** Engineering · **Companion:** `CI_AND_DEPLOYMENT.md` · `RELEASE_CHECKLIST.md`

## Preconditions
1. PR merged to `main`  
2. `npm run ci` green  
3. Quality Go (checklist)  
4. No §3 Owner-gated changes in the diff (secrets/DNS/payments)

## Steps
1. From clean `main`: `npx wrangler deploy` (account already linked)  
2. Do **not** put `CH_API_KEY` in git — binding must already exist  
3. `npm run probes -- --strict` against production URL  
4. Spot-check liquidation `13508008` + Tesco `00445790`  
5. Note version in weekly KPI snapshot  

## Rollback
Cloudflare dashboard → prior Worker version. Never touch `wild-glade-df70`.

## Domain cutover (see `DOMAIN_CUTOVER_PLAN.md`)

Pre-DNS code can merge with `PUBLIC_*` **unset** (safe: relative sitemap/robots, workers.dev OpenAPI).

When Owner attaches custom domains and certs are Active:

1. Set Worker vars (plain text OK):
   - `PUBLIC_SITE_ORIGIN=https://ukcompanyintelligence.com`
   - `PUBLIC_API_ORIGIN=https://api.ukcompanyintelligence.com`
2. Optional secret: `CF_WEB_ANALYTICS_TOKEN` (after analytics PR / ANALYTICS.md).
3. Verify:
   ```bash
   node scripts/live-probes.mjs https://api.ukcompanyintelligence.com --strict
   node scripts/live-probes.mjs https://ukcompanyintelligence.com --strict
   ```
4. Confirm `/openapi.json` `servers[0].url` is the api origin and `/sitemap.xml` uses absolute site URLs.
5. Do **not** 301 workers.dev until Phase E (≥14 days soft cutover recommended).
