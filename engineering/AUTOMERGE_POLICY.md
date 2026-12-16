# Low-risk automerge policy

**Dept:** Engineering + CEO · **Date:** 4 December 2026 (Europe/London)  
**Phase:** 2 automation · **Gate:** Owner must enable GitHub Allow auto-merge and (optional) `AUTOMERGE_TOKEN`  
**Related:** [`../AUTONOMOUS_EXECUTION_POLICY.md`](../AUTONOMOUS_EXECUTION_POLICY.md) · Phase 2 plan

---

## Goal

Reduce Owner merge clicks for **low-risk Auto PRs** after CI is green — without granting agents merge powers or weakening §3 gates.

## Eligibility (label `automerge`)

| Eligible | Not eligible |
|---|---|
| Docs, research, marketing drafts | Payments / x402 / pricing enablement |
| SEO landers, honesty lint, tests, CI | Secrets, DNS, billing, credential changes |
| Non-payment product under roadmap | Claims that payments work |
| Bugfixes that pass CI + honesty | Production deploy / Worker delete |
| Queue / OS markdown | Touching `wild-glade-df70` |

**Production `wrangler deploy` stays Quality Go + Owner path** even if git merge is automatic.

## Owner one-time setup

1. GitHub → Settings → General → Pull Requests → **Allow auto-merge = On**  
2. Ruleset on `main`: require check **`CI`**, **0** required approvals, block force-push  
3. No secret is needed: `.github/workflows/automerge.yml` uses the built-in `GITHUB_TOKEN` with only `contents: write`, `pull-requests: write`, `checks: read`, `statuses: read`. (If Settings > Actions > General > Workflow permissions is restricted by an organisation policy that blocks `contents: write`, the job fails safely and merges nothing.)  
4. Cursor: **Always create PRs**

Without (1), GitHub UI auto-merge cannot arm. The Action merges directly (squash) only after verifying the required checks on the labelled commit.

## Agent behaviour

1. Open PR targeting **`main`** (never leave final merge base on a feature branch).  
2. Ensure CI green.  
3. Add label **`automerge`** only when the PR matches the eligibility table.  
4. Do **not** add the label to §3-adjacent PRs.  
5. Do not attempt `gh pr merge` from the agent seat.

## Workflow behaviour

`.github/workflows/automerge.yml`:

- Triggers on `automerge` label + CI completion.  
- Adding the label triggers one run that verifies the required checks (Typecheck, Test, Honesty lint, Changelog discipline, Bundle dry-run, CI) on that exact commit, then squash-merges it with `--match-head-commit`.  
- Any missing, pending or failed check fails the run and merges nothing.  
- Merges made with `GITHUB_TOKEN` do not start other workflows (GitHub rule), so post-merge pushes to `main` do not trigger CI or probes automatically.

## Kill switch

- Remove label `automerge`, or  
- Disable the workflow in the Actions tab, or  
- Turn off Allow auto-merge in repo settings.
