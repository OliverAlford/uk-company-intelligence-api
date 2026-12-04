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
