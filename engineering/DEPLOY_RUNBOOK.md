# Deploy runbook (Owner promote)

**Department:** Engineering · **Companion:** `CI_AND_DEPLOYMENT.md` · `RELEASE_CHECKLIST.md`  
**Updated:** 5 December 2026 — apex + `api.` already live

## Preconditions
1. PR merged to `main`  
2. `npm run ci` green  
3. Quality Go (checklist)  
4. No §3 Owner-gated changes in the diff (secrets/DNS/payments)

## Steps
1. From clean `main`: `npx wrangler deploy` (Worker `company-api`)  
2. Do **not** put `CH_API_KEY` in git — binding must already exist  
3. `npm run probes -- --base https://api.ukcompanyintelligence.com --strict`  
4. Spot-check liquidation `13508008` + Tesco `00445790`  
5. After PR #26: confirm newest landers 200 (see `marketing/OWNER_PUBLISH_NOW.md`)  
6. Note version in weekly KPI snapshot  

## Hosts (already bound)

| Host | Role |
|---|---|
| `https://api.ukcompanyintelligence.com` | API + landers |
| `https://ukcompanyintelligence.com` | Apex human/SEO |
| `www` | 301 → apex |
| `*.workers.dev` | Preview / fallback |

## Optional analytics

```text
npx wrangler secret put CF_WEB_ANALYTICS_TOKEN
npx wrangler deploy
```

Done when view-source on apex/api homepage shows `cloudflareinsights.com/beacon.min.js`.

## Rollback
Cloudflare dashboard → prior Worker version. Never touch `wild-glade-df70`.
