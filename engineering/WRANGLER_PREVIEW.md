# Wrangler preview environment (CI-aligned)

**Dept:** Engineering · **Backlog:** T092 · **Auto:** Yes · **Deploy to prod:** Owner / Quality Go only

## What CI already does

`.github/workflows/ci.yml` **Bundle dry-run** job:

```bash
npx wrangler deploy --dry-run --outdir "$RUNNER_TEMP/ukci-bundle"
node scripts/ci-deploy-recommendations.mjs
```

- Proves the Worker **bundles**
- Uploads artifact `worker-dry-run-bundle`
- **Never** deploys, never reads `CH_API_KEY`

Local parity: `npm run preview:dry`

## Preview vs production

| Step | Who | Command / action |
|---|---|---|
| Dry-run bundle | CI / Eng | `npm run preview:dry` |
| Version upload (inherit secret) | Owner-capable operator | Wrangler version upload — not in this workflow |
| Spot-check | QA | Live probes against preview URL |
| Promote 100% | Owner after Quality Go | Deploy `company-api` only |

## Hard rules

- Worker name: **`company-api`** only — never `wild-glade-df70`
- No Cloudflare API tokens in GitHub Actions until Owner unlocks a least-privilege deploy workflow
- Preview with real CH needs the existing secret binding; do not put keys in git or CI env

## See also

- [`CI_AND_DEPLOYMENT.md`](../CI_AND_DEPLOYMENT.md)
- [`DEPLOY_RUNBOOK.md`](./DEPLOY_RUNBOOK.md)
