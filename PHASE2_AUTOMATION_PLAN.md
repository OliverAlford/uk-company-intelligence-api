# Phase 2 Automation Plan

**Issued:** 4 December 2026 (Europe/London)  
**Goal:** Maximise autonomous execution while keeping Owner §3 hard gates  
**Builds on:** [`AUTONOMOUS_EXECUTION_POLICY.md`](./AUTONOMOUS_EXECUTION_POLICY.md) · [`AUTONOMOUS_CONTINUITY.md`](./AUTONOMOUS_CONTINUITY.md) · Phase 1 hourly timer (`ukci-auto-queue-hourly`)

---

## Snapshot (why Phase 2 exists)

| Layer | Status |
|---|---|
| Phase 1 wake | **Armed** — recurring hourly Auto-only timer |
| Auto queue | Through Q47 done on execution tip; Q48+ ready |
| Soft merge trap | **Active** — stacked PRs #9/#11 merged into feature branch `cursor/unblocked-execution-11b4`, **not** `main` |
| `main` tip | Still Wave #7 only (`2d79133`) until recovery PR merges |
| Production | `/v1/company/changes` + `/metrics` stay dark until **deploy** after `main` catches up |
| Agent merge power | **None** — Cursor agents cannot merge GitHub PRs |
| GitHub auto-merge | **Off** (`allow_auto_merge: false`) |

Phase 2 is the unlock between “agents keep coding on branches” and “value reaches `main` and (optionally) production without Owner sitting at the keyboard.”

---

## 1. What still requires Owner intervention

### A. Hard §3 gates (never remove)

| Gate | Why permanent |
|---|---|
| Production credentials / who can deploy | Account takeover risk |
| Secret create/rotate (`CH_API_KEY`, WA token values) | Credential exposure |
| Billing / paid vendors | Money |
| DNS / domain purchase & bind | Brand + irreversible routing |
| Payment / x402 enablement | Legal + honesty + money |
| Irreversible prod ops | Delete Workers, wipe stores, touch `wild-glade-df70` |

### B. Soft / process Owner actions (Phase 2 targets)

| Action | Why Owner today | Can Phase 2 reduce? |
|---|---|---|
| **Merge PRs into `main`** | Agents lack merge scope; auto-merge disabled | **Yes** — settings + optional Action |
| **Retarget stacked PRs to `main`** | Stack UX left base on feature branches | **Yes** — policy + checklist + recovery PR |
| **Production `wrangler deploy`** | No deploy token in agent seat; Quality Go | **Partially** — Owner one-shot token or manual promote |
| **Cursor “Create PRs” / Enable Auto-Merge clicks** | Dashboard defaults | **Yes** — one-time dashboard settings |
| **Pricing / domain / x402 product decisions** | Product strategy | **No** — prep only |
| **Live directory / brand publish** | Domain + brand | **No** until domain gate |

### C. False Owner asks (must not wait)

Docs, SEO landers, tests, honesty lint, OpenAPI, Research memos, Marketing drafts, MCP scaffolding, queue advancement — **Auto=Yes**. Do not escalate these.

---

## 2. What can be automated next

Ordered for implementation by agents (no §3):

| # | Automation | Mechanism |
|---|---|---|
| 1 | **Land Wave tip on `main`** | Open/maintain recovery PR: `cursor/unblocked-execution-11b4` → `main` (contains #9+#11) |
| 2 | **Always target `main` for mergeable PRs** | Stack only while parent is open; **retarget to `main` the moment parent merges to `main`** (or never stack onto feature branches for final merge) |
| 3 | **Continue Auto queue Q48+** | Hourly timer; 1–3 items/wake; branch → PR → CI |
| 4 | **Self-heal CI** | Keep CI/PR subscriptions; fix-forward on failure wakes |
| 5 | **Renew timer before expiry** | Each wake: if subscription &lt; 48h left, re-subscribe |
| 6 | **Close superseded PRs** | After recovery: close #2/#3/#4/#10 when content absorbed; rebase #13 onto `main` |
| 7 | **Reconcile OS docs (#8)** | Cherry-pick unique files after product tip is on `main` |
| 8 | **Preview dry-run / probe docs** | Already in CI; expand matrix without live promote |
| 9 | **Label-based automerge workflow** | After Owner enables PAT + `allow_auto_merge` (see §3) |
| 10 | **Dept cycle prompts on timer** | Marketing/Research/QA one Auto item per night wave |

---

## 3. What approvals can safely be removed

| Approval / habit | Remove? | Replacement control |
|---|---|---|
| “CEO must approve every PR before merge” | **Yes** for Auto=Yes PRs | Required status check `CI` + honesty lint; 0 required reviewers |
| “Wait for Owner to start next Auto task” | **Yes** | Hourly timer (Phase 1) — keep |
| “Stack merge into parent feature branch is fine” | **Remove as practice** | Final merge base must be `main` |
| Manual “looks good” on docs/SEO/test PRs | **Yes** | CI + honesty |
| Owner click for every green PR | **Yes, after settings** | GitHub Allow auto-merge + Enable Auto-Merge / Action |
| Quality Go before **git merge** | **Yes** (conflated today) | Quality Go stays for **production promote only** |
| Quality Go before **production deploy** | **Keep** | Non-negotiable process |
| §3 gates | **Never remove** | Hard shell |

### Exact Owner one-time settings (highest leverage)

1. GitHub → Settings → General → Pull Requests → **Allow auto-merge = On**  
2. GitHub → Ruleset on `main`: require check **`CI`**, **0** approvals, block force-push  
3. Cursor Dashboard → Cloud Agents → **Always create PRs**  
4. Merge recovery PR (`unblocked-execution` → `main`) then Enable Auto-Merge on future green Auto PRs  
5. Optional later: Actions automerge via fine-grained PAT (Owner credential gate once)

---

## 4. How to increase overnight productivity

| Lever | Impact | Detail |
|---|---|---|
| **Merge recovery → `main` before night** | Critical | Otherwise overnight PRs stack on a tip that never reaches users |
| **Keep hourly timer** | High | Caps: 1–3 Auto queue items per wake; no merge/deploy/§3 in prompt |
| **Arm auto-merge** | High | Green Auto PRs land while Owner sleeps |
| **Night wave prompt** | Medium | Timer prompt: “prefer QA + docs + Research; avoid large refactors after 00:00 Europe/London” |
| **CI fix-forward** | Medium | Failed CI wakes agent immediately; don’t wait for next hour |
| **Subscription hygiene** | Medium | Renew PR/CI/timer subs each wake; expiry kills overnight |
| **Do not auto-deploy overnight** | Safety | Deploy is high blast-radius; batch to Owner morning + Quality Go |
| **Cost cap** | Medium | Max N wakes/day or stop after M commits; log in queue |

### Overnight safe allow-list

- Queue Auto rows (tests, docs, landers, research, marketing drafts)  
- CI failure fixes  
- Honesty lint expansions  
- OpenAPI / llms sync  

### Overnight deny-list

- Merge to `main` (until auto-merge armed **and** policy allows)  
- `wrangler deploy` / secret put  
- Payment, DNS, billing, domain  
- Force-push, branch delete of `main`, touch `wild-glade-df70`

---

## Ranked recommendations (by impact)

| Rank | Recommendation | Impact | Owner effort | Risk |
|---|---|---|---|---|
| **1** | **Merge recovery PR: execution tip → `main`** (lands #9+#11) | **Critical** — unblocks all shipped Auto work | 1 click (after retarget/open) | Low (CI green tip; local merge clean) |
| **2** | **Enable GitHub Allow auto-merge + `CI` ruleset (0 approvals)** | **Critical** — removes merge soft-block | ~5 min settings | Low if honesty+CI required |
| **3** | **Cursor: Always create PRs** | High — removes dashboard wait | 1 toggle | None |
| **4** | **Policy: never leave mergeable PRs based on feature branches** | High — prevents repeat #9/#11 trap | Process only | None |
| **5** | **Owner deploy once + `probes --strict` after (1)** | High — product live | Manual deploy | Medium (prod change; Quality Go) |
| **6** | **Keep/renew hourly Auto timer + night wave prompt** | High — overnight coding | 0 after armed | Cost only |
| **7** | **Label `automerge` GitHub Action (PAT)** | Medium-High — zero-click merges | One credential grant | Medium (PAT scope) |
| **8** | **Close superseded PRs; rebase #13; fold #8-only docs** | Medium — repo hygiene | Review closes | Low |
| **9** | **Auto-deploy Workers builds / previews only** | Medium — faster validate | Optional token | Medium |
| **10** | **Production auto-promote** | High value / **high risk** | Explicit Owner | **Keep gated** — not Phase 2 default |

---

## Phase 2 success criteria

1. `main` contains Wave #9+#11 tip (metrics, honesty CI, Auto queue docs, SEO).  
2. New Auto PRs target **`main`**, go green, and can auto-merge without Owner online.  
3. Hourly timer still Auto-only; §3 never in allow-list.  
4. Production promote remains Quality Go + Owner/deploy path.  
5. Overnight: ≥1 meaningful Auto PR merged or opened per night without human chat.

---

## Immediate next actions

| Who | Action |
|---|---|
| **Owner** | Merge recovery PR → `main`; flip Allow auto-merge + CI ruleset; Always create PRs |
| **Owner** | After merge: deploy `company-api` + `npm run probes -- --strict` when ready |
| **Agent / CEO** | Continue Q48+ on timer; retarget/rebase stragglers; never stack-final onto feature branches |
| **Agent / CEO** | Do **not** implement payments, DNS, secrets, or auto-promote |

---

## Safety model (unchanged)

```
Timer / CI / PR wake
  → Auto=Yes only
  → Branch + PR + CI
  → Merge only if Owner-enabled auto-merge path
  → Deploy only with Quality Go + deploy authority
  → NEVER §3 / wild-glade-df70
```

**Phase 2 maximises autonomy by removing process friction, not safety gates.**
