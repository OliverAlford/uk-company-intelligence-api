# Day 2 — Owner paste actions (acquisition)

**Dept:** Marketing · **Campaign:** `launch_w1`  
**Date:** 10 December 2026 (Europe/London)  
**Do not auto-publish · $0 spend**  
**Depends on Day 1:** fix awesome-mcp [#22064](https://github.com/punkpeye/awesome-mcp-servers/pull/22064) · freepublicapis · ideally Show HN live  
**Related:** [`LAUNCH_OWNER_PACK.md`](./LAUNCH_OWNER_PACK.md) · [`LINKEDIN_LAUNCH_POST.md`](./LINKEDIN_LAUNCH_POST.md) · [`DAY1_DIRECTORY_SUBMISSIONS.md`](./DAY1_DIRECTORY_SUBMISSIONS.md)

**Positioning short:** UK company risk API for automated counterparty checks, AI agents and onboarding workflows.

---

## Order (same day)

1. LinkedIn founder post (below)  
2. **10 warm DMs** (template + personalise)  
3. One of: r/SideProject **or** Indie Hackers (not both same hour)  
4. Reply to Day 1 Show HN / directory comments if any  

**Skip today:** Product Hunt · paid ads · new landers · PulseMCP (submissions paused) · Smithery / remote MCP lists.

---

## 1) LinkedIn — paste

**Where:** LinkedIn → Start a post (personal founder account)

```text
Shipping in public: UK Company Intelligence is live.

If you build agents or KYB-style gates for UK counterparties, “Companies House returned 200” is not enough. You need a decision — how worried to be, what to do next, which register fields drove it, and what was never checked.

That’s what we return in one API call. After you accept a company, poll /changes for material register moves (no webhooks).

Free during beta. Not a credit score. Not affiliated with Companies House. No payments yet.

Try the demo: https://ukcompanyintelligence.com/?utm_source=linkedin&utm_medium=social&utm_campaign=launch_w1&utm_content=cta_try

Agent / MCP entry: https://ukcompanyintelligence.com/use-cases/agent-tools?utm_source=linkedin&utm_medium=social&utm_campaign=launch_w1&utm_content=agents

If you’re wiring an agent this week, I’d love a brutal take on the OpenAPI.
```

---

## 2) Warm DMs — 10× paste skeleton

**Who:** builders doing UK onboarding / KYB-lite / marketplace seller checks / agent tools (people you already know or who engaged Day 1).

```text
Hey {name} — shipping a free UK company risk API for agent/counterparty gates (Companies House → concern + action + evidence, honest coverage gaps). Not a credit score.

Would you try one company number and tell me what breaks?
https://ukcompanyintelligence.com/?utm_source=linkedin&utm_medium=dm&utm_campaign=launch_w1&utm_content=warm_dm
```

**Track locally (Owner notepad):** name · sent · replied · demo done · risk call done.

---

## 3) Reddit r/SideProject — paste

**Where:** https://www.reddit.com/r/SideProject/submit  
**Title:**

```text
UK company risk API for agents — Companies House → concern + action (free beta)
```

**Body:**

```text
Built a small UK company risk API for automated counterparty gates.

One call returns concern + action + evidence-linked flags + honest coverage (what was not checked). After accept, poll /v1/company/changes — no webhooks.

Not a credit score. Not affiliated with Companies House. Free during beta; payments not live.

Demo: https://ukcompanyintelligence.com/?utm_source=reddit&utm_medium=social&utm_campaign=launch_w1&utm_content=sideproject
OpenAPI: https://api.ukcompanyintelligence.com/openapi.json?utm_source=reddit&utm_medium=social&utm_campaign=launch_w1&utm_content=openapi

Would love brutal feedback from anyone wiring agent onboarding.
```

**Alt (Indie Hackers):** same body; UTM `utm_content=indiehackers` on the demo link.

---

## 4) Directory notes (do not burn Day 2 time)

| Channel | Status |
|---|---|
| Glama | Done (approved) |
| awesome-mcp #22064 | Owner fix still required if not done Day 1 |
| freepublicapis / public-apis | Day 1 — see [`API_DIRECTORY_PASTE.md`](./API_DIRECTORY_PASTE.md) |
| PulseMCP | **Submissions paused** — publish Official MCP Registry later; they auto-ingest when open |
| Official MCP Registry | Defer — needs `mcp-publisher` + GitHub/DNS auth (Owner) |
| Smithery / awesome-remote | Defer — needs remote Streamable-HTTP MCP |

---

## Honesty lines (keep in every post)

Free during beta · not affiliated with Companies House · not a credit score · no payment live.
