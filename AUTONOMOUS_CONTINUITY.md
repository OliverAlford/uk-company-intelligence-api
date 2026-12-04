# Autonomous continuity — why the queue stops offline, and how to fix it

**Date:** 3 December 2026 (Europe/London)  
**Mission:** Maximise autonomous execution while preserving Owner safety gates  
**Related:** [`CONTINUOUS_EXECUTION_QUEUE.md`](./CONTINUOUS_EXECUTION_QUEUE.md) · [`AUTONOMOUS_EXECUTION_POLICY.md`](./AUTONOMOUS_EXECUTION_POLICY.md)

---

## 1. Technical limitation that stops continuous execution

**Cloud agents are turn-based, not a always-on process.**

| What people assume | What actually happens |
|---|---|
| “The queue keeps running overnight” | The agent **stops when the turn ends** |
| “Autonomy policy = continuous compute” | Policy authorises *what* may run; it does not schedule *when* |
| “CI subscriptions keep building product” | Subscriptions only **wake** the agent on events; they do not themselves code |

Between turns there is **no worker loop** executing `CONTINUOUS_EXECUTION_QUEUE.md`. Progress resumes only when something **enqueues a new turn**:

1. Owner / human message  
2. Coordinator message to this agent  
3. GitHub PR/CI subscription delivery  
4. **`subscribe_timer`** (cron / delay) — Cursor *does* support this  

So the queue “stops when the owner leaves” because **no wake signal was scheduled** after the last turn — not because Auto tasks are forbidden.

### Secondary technical limits

| Limit | Effect |
|---|---|
| Subscription expiry (~days) | Timers/PR watches die unless renewed |
| No auto-merge on `main` | Even finished Auto PRs sit until a reviewer merges |
| No auto-deploy | Production stays stale without promote |
| Wrangler/Cloudflare auth in this seat | Deploy may be unavailable even when merge lands |
| Context / cost budgets | Infinite loops without ROI caps are unsafe |

---

## 2. Approvals that block progress

### A. Soft block (review, not §3)

| Block | Needed from |
|---|---|
| Merge PR stack `#7 → #9 → #11 → #8` | Owner or authorised reviewer |
| Production deploy after merge | Owner or deploy-capable agent turn |

These are **process** gates. They are not listed as Owner hard gates in autonomy policy, but current operating practice still waits for merge/review.

### B. Hard Owner §3 gates (must not auto-bypass)

| Gate | Blocks |
|---|---|
| Production credentials | Account/permission changes |
| Billing | Paid plans, vendors |
| DNS / domain | Custom host, Cache API activation |
| Database deletions | Irreversible data loss |
| Secret rotations | `CH_API_KEY` etc. |
| Payment integrations | x402 / metering enablement |
| Irreversible production ops | Delete Workers, touch `wild-glade-df70` |

### C. False “blocks” (should not stop the queue)

Docs, SEO landers, tests, CI, Research memos, Marketing drafts, MCP *scaffolding*, `/status`, honesty lint — **Auto=Yes**. These stalled only due to missing wake signals.

---

## 3. Tasks that can safely auto-execute

Safe while Owner is offline (branch → PR → CI only; **no** merge/deploy/§3):

| Class | Examples |
|---|---|
| Product | Next SEO landers, MCP wrapper scaffold, shrink `app.js`, batch risk tests, OpenAPI sync |
| Marketing | Drafts (HN/PH), rebuttals, SEO briefs, listing packs (no live submit) |
| Research | Competitor deltas, SERP notes, GDPR/facilitator memos |
| QA | Probe expansions, flakiness rules, honesty lint, contract tests |

**Not safe to auto-execute:** merge to `main`, production deploy, enabling payments, DNS, secret put, claiming payments work, live directory publish under final brand.

---

## 4. Does Cursor / Cloud Agent support autonomous queue progression?

**Yes — with explicit wake mechanisms.**

| Mechanism | Supports continuous queue? | Notes |
|---|---|---|
| Human chat turns | Yes | Stops when Owner leaves |
| `subscribe_github_ci` / `subscribe_github_pr` | Partial | Wakes on CI/PR events; good for fix-forward, not for “pick next backlog item” every hour |
| **`subscribe_timer`** (`cron` or `delaySeconds`) | **Yes** | Enqueues a prompt when the agent is free; can recur |
| Cursor Automations (dashboard) | Yes (team-dependent) | External schedule into an agent |
| Local always-on daemon | No (not this product) | Not how Cloud Agents work |

**Grok Build / coding agents** follow the same pattern: authorised work + turn triggers. They do not imply an unsupervised infinite process unless a timer/automation is configured.

---

## 5. Exact changes required for continuous execution

### Phase 0 — already done
- Autonomy policy (narrow Owner gates)  
- `CONTINUOUS_EXECUTION_QUEUE.md` + `BACKLOG_100.md`  
- CI + honesty lint on PRs  

### Phase 1 — wake the agent without Owner (implement now)

1. **Install a recurring `subscribe_timer`** on the CEO/worker agent:  
   - Example: every `3600`–`7200` seconds, or cron off-peak  
   - Prompt must say: read queue → execute next Auto items → push PR → refresh backlog → **do not** merge/deploy/§3 → renew timer if near expiry  
2. **Keep CI + PR subscriptions** so failures self-heal between timer fires  
3. **Cap work per wake** (e.g. 1–3 queue items) to control cost  

### Phase 2 — unblock value without §3 (Owner one-time)

1. Merge Wave stack `#7→#9→#11→#8` (and traffic PR if desired)  
2. Deploy Worker once  
3. Optional: enable GitHub auto-merge for green PRs from trusted bots / required checks only  

### Phase 3 — self-operating company (safe)

| Layer | Behaviour |
|---|---|
| **Brain** | Queue + backlog + KPI board as SoT |
| **Hands** | Timer-woken agent implements Auto tasks on branches |
| **Immune system** | CI, honesty lint, probes, Quality Go for promote |
| **Hard shell** | §3 Owner gates never in the timer prompt’s allow-list |
| **Heartbeat** | Timer + weekly KPI; re-subscribe before expiry |
| **Kill switch** | Owner removes Listening/Triggers timer; or sets `once` and stops |

### Phase 4 — optional later
- GitHub Action `schedule:` that opens an issue / dispatches `repository_dispatch` to nudge automation  
- Durable metrics (Analytics Engine) once traffic exists  
- Auto-deploy **previews** only; production promote still Quality-gated  

---

## Safety model (non-negotiable)

```
Timer / event wake
  → Only Auto=Yes tasks
  → Branch + PR + CI
  → NEVER: secrets, DNS, billing, payments enablement, irreversible prod, wild-glade-df70
  → Merge/deploy only if Owner has explicitly enabled that path
```

**Self-operating ≠ unsupervised production mutation.**  
It means **continuous progress on safe work** without Owner keystrokes, with **loud stops** at real risk.

---

## Recommended Owner decisions (minimal)

| Decision | Unlocks |
|---|---|
| Allow recurring CEO timer (Phase 1) | Queue progresses offline |
| Merge + deploy Wave stack (Phase 2) | Prod gains changes/metrics/SEO |
| (Optional) Trusted auto-merge when CI green | Less merge latency |
| Keep §3 list unchanged | Safety |

Pricing / x402 / domain can stay deferred forever without stopping Auto queue progress.

---

## Bottom line

| Question | Answer |
|---|---|
| Why stop when Owner leaves? | No wake timer; turn ended |
| Technical limit? | Turn-based agent runtime |
| Approvals blocking? | Merge/deploy soft-block; §3 hard-block for money/DNS/secrets/payments |
| Safe auto? | All Auto backlog items via PR |
| Cursor support? | Yes — `subscribe_timer` (+ CI/PR subs) |
| Exact fix? | Recurring timer prompt + merge/deploy once + keep §3 |
