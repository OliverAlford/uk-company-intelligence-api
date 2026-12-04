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
3. Optional: add repo secret **`AUTOMERGE_TOKEN`** (fine-grained PAT: contents + PRs on this repo) so `.github/workflows/automerge.yml` can merge labelled PRs  
4. Cursor: **Always create PRs**

Without (1), GitHub UI auto-merge cannot arm. Without (3), the Action **no-ops** (skips) — safe default.

## Agent behaviour

1. Open PR targeting **`main`** (never leave final merge base on a feature branch).  
2. Ensure CI green.  
3. Add label **`automerge`** only when the PR matches the eligibility table.  
4. Do **not** add the label to §3-adjacent PRs.  
5. Do not attempt `gh pr merge` from the agent seat.

## Workflow behaviour

`.github/workflows/automerge.yml`:

- Triggers on `automerge` label + CI completion.  
- If `AUTOMERGE_TOKEN` missing → log skip and exit 0.  
- If present → squash-merge when checks pass and label remains.

## Kill switch

- Remove label `automerge`, or  
- Delete secret `AUTOMERGE_TOKEN`, or  
- Turn off Allow auto-merge in repo settings.
