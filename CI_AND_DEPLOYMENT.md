# GitHub Actions strategy and deployment recommendations

**Owner:** Lead Developer  
**Date:** 3 December 2026 (Europe/London)  
**Worker:** `company-api` only — never `wild-glade-df70`

## Goals

| Goal | How it is met |
|---|---|
| Run tests on every PR | Workflow `CI` → job **Test** (`npm test`) |
| Run typecheck on every PR | Workflow `CI` → job **Typecheck** (`npm run typecheck`) |
| Block merges when tests fail | Require status check **CI** on `main` (branch protection — CEO must enable once) |
| Produce deployment recommendations | Job **Bundle dry-run** writes a Step Summary + uploads the dry-run artifact; never deploys |

## What is implemented in-repo (safe)

File: `.github/workflows/ci.yml`

Triggers: every `pull_request`, and every `push` to `main`.

Jobs:

1. **Typecheck** — `npm ci` → `npm run typecheck`
2. **Test** — `npm ci` → `npm test` (Vitest + mock Companies House; dummy key only)
3. **Honesty lint** — `npm run honesty` (forbidden payment / affiliation / credit-score overclaims)
4. **Changelog discipline** — contract paths require `CHANGES.md` updates on PRs
5. **Bundle dry-run** — `npx wrangler deploy --dry-run` into `$RUNNER_TEMP`, then deploy recommendations + artifact
6. **CI** — aggregate gate; fails unless all predecessors succeeded

Hard rules baked into CI:

- No Cloudflare deploy
- No `CH_API_KEY` in secrets, env, or logs
- No live Companies House calls
- `permissions: contents: read` only

Local parity:

```bash
npm ci
npm run ci          # typecheck + test + honesty + changelog-check
npm run preview:dry # wrangler dry-run + deploy recommendations (see engineering/WRANGLER_PREVIEW.md)
```

On GitHub Actions the dry-run outdir is `$RUNNER_TEMP/ukci-bundle` so the artifact upload is not skipped by `.gitignore`.

## Block merges when checks fail (CEO action required)

GitHub Actions alone does **not** block merges. You must require the **CI** check on `main`.

### Option A — GitHub UI (recommended)

1. Repo **Settings** → **Branches** → **Add branch protection rule** (or Rulesets)
2. Branch name pattern: `main`
3. Enable:
   - **Require a pull request before merging**
   - **Require status checks to pass before merging**
   - Required check: **`CI`** (appears after the workflow has run at least once on a PR)
   - **Do not allow bypassing the above settings** (recommended for a public product repo)
4. Optional but useful: require conversation resolution; disallow force pushes

Until this is enabled, red CI is visible but merge is still possible.

### Option B — after first green run

Open any PR, wait for checks, then in branch protection search for the check named exactly **`CI`** (the aggregate job). Prefer requiring **CI** over the individual Typecheck/Test jobs so one checkbox covers the gate.

## Deployment recommendations (summary)

Full text is generated on every CI run in the **Bundle dry-run** job summary. Standing guidance:

1. **Ship only when CI is green** on the commit you intend to deploy.
2. Prefer **version upload with `CH_API_KEY` inherit** → preview spot-check → promote to 100% (`PROJECT_VISION.md` §11). Do not commit secrets.
3. Manual fallback: `wrangler login` → `npm test` → `npx wrangler deploy` (targets `company-api` from `wrangler.toml`).
4. Post-deploy spot-checks: liquidation `13508008` → severe; Tesco `00445790` → low/100; path injection 400; unknown path 404; POST 405; honest x402 404.
5. **Do not** add Cloudflare API tokens to GitHub Actions for auto-deploy until CEO approves a least-privilege token and a separate deploy workflow. Auto-deploy is intentionally **out of scope** for this CI.

## Explicit non-goals (this change)

- Automatic production deploy from GitHub
- Preview Worker deploy to Cloudflare from PRs
- Changing DNS, credentials, or billing
- Touching Worker `wild-glade-df70`

## Success criteria

- [x] Workflow file present and runnable without secrets
- [x] Tests and typecheck on every PR
- [x] Aggregate **CI** job for a single required check
- [x] Deployment recommendations published on each run
- [ ] Branch protection requires **CI** on `main` (CEO enables after first workflow run)
