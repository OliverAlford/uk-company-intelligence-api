# Launch owner pack (review only)

**Date:** 10 December 2026 (Europe/London)  
**Status:** Prepared for Owner — **do not auto-publish · $0 spend**  
**CEO lock:** SEO lander generation paused (#76 held). Tip live through carpentry.  
**Campaign:** `launch_w1`  
**Honesty (every channel):** Free during beta · not affiliated with Companies House · not a credit score · no payment live  
**Glama:** approved — https://glama.ai/mcp/servers/OliverAlford/uk-company-intelligence-api  
**Next dirs:** [`DAY1_DIRECTORY_SUBMISSIONS.md`](./DAY1_DIRECTORY_SUBMISSIONS.md) · [`AWESOME_MCP_PR_READY.md`](./AWESOME_MCP_PR_READY.md)

This file is the **in-repo paste source of truth** for channel copy + UTMs.

---

## UTM sheet

| Channel | URL |
|---|---|
| Product Hunt try | `https://ukcompanyintelligence.com/?utm_source=ph&utm_medium=listing&utm_campaign=launch_w1&utm_content=cta_try` |
| Product Hunt OpenAPI | `https://api.ukcompanyintelligence.com/openapi.json?utm_source=ph&utm_medium=listing&utm_campaign=launch_w1&utm_content=openapi` |
| Show HN try | `https://ukcompanyintelligence.com/?utm_source=hn&utm_medium=social&utm_campaign=launch_w1&utm_content=cta_try` |
| Show HN guide | `https://ukcompanyintelligence.com/guides/free-uk-company-api?utm_source=hn&utm_medium=social&utm_campaign=launch_w1&utm_content=guide` |
| LinkedIn try | `https://ukcompanyintelligence.com/?utm_source=linkedin&utm_medium=social&utm_campaign=launch_w1&utm_content=cta_try` |
| LinkedIn agents | `https://ukcompanyintelligence.com/use-cases/agent-tools?utm_source=linkedin&utm_medium=social&utm_campaign=launch_w1&utm_content=agents` |
| Reddit SideProject | `https://ukcompanyintelligence.com/?utm_source=reddit&utm_medium=social&utm_campaign=launch_w1&utm_content=sideproject` |
| Reddit saas | `https://ukcompanyintelligence.com/?utm_source=reddit&utm_medium=social&utm_campaign=launch_w1&utm_content=saas` |
| Reddit artificial | `https://ukcompanyintelligence.com/use-cases/agent-tools?utm_source=reddit&utm_medium=social&utm_campaign=launch_w1&utm_content=artificial` |
| Indie Hackers | `https://ukcompanyintelligence.com/?utm_source=indiehackers&utm_medium=social&utm_campaign=launch_w1&utm_content=cta_try` |
| API directory guide | `https://ukcompanyintelligence.com/guides/free-uk-company-api?utm_source=api_dir&utm_medium=listing&utm_campaign=launch_w1` |
| API directory OpenAPI | `https://api.ukcompanyintelligence.com/openapi.json?utm_source=api_dir&utm_medium=listing&utm_campaign=launch_w1&utm_content=openapi` |
| MCP / agent dir | `https://ukcompanyintelligence.com/use-cases/agent-tools?utm_source=mcp_dir&utm_medium=listing&utm_campaign=launch_w1` |
| MCP llms.txt | `https://ukcompanyintelligence.com/llms.txt?utm_source=mcp_dir&utm_medium=listing&utm_campaign=launch_w1&utm_content=llms` |
| Awesome-style list | `https://ukcompanyintelligence.com/?utm_source=awesome_agents&utm_medium=listing&utm_campaign=launch_w1` |
| Dev.to | `https://ukcompanyintelligence.com/?utm_source=devto&utm_medium=article&utm_campaign=launch_w1&utm_content=cta_try` |
| X | `https://ukcompanyintelligence.com/?utm_source=x&utm_medium=social&utm_campaign=launch_w1&utm_content=cta_try` |

Severe demo:

```bash
curl -sS "https://api.ukcompanyintelligence.com/v1/company/risk?number=13508008" | jq .verdict
```

---

## Channel copy (short)

### Product Hunt

- **Tagline:** Agent-ready UK company risk verdicts from Companies House  
- **Body:** One API call returns concern, action, evidence-linked flags, and what was not checked. Poll `/v1/company/changes` (no webhooks). Free during beta. Not a credit score. Not affiliated with Companies House.  
- **First comment:** Liquidation invariant + OpenAPI + PH try UTM + curl `13508008`.

### Show HN

- **Title:** `Show HN: UK company risk API for agents (Companies House → concern + action)`  
- **Body beats:** misread raw CH → verdict API → risk + changes → HN try/guide UTMs → ask what they’d pay for · honesty lines.

### LinkedIn founder

Shipping UK Company Intelligence — register-based counterparty gate for agents (not a credit score). Try + agent-tools UTMs. Free beta · not affiliated with Companies House · no payments yet.

### Reddit

- **r/SideProject / Indie Hackers:** free-beta agent risk API; SideProject / IH UTMs.  
- **r/saas:** feedback ask for automated onboarding builders; saas UTM.  
- **r/artificial:** OpenAPI + llms agent gate; artificial UTM.  
Stagger posts; engage replies.

### API directory

**One-liner:** Agent-ready UK company risk verdicts from Companies House public data.  
**Long:** concern/action/flags/coverage · `/v1/company/risk` + pollable `/changes` · OpenAPI 3.1 + llms.txt · free beta · not credit score · not CH-affiliated.  
Homepage: API-dir guide UTM · Docs: OpenAPI UTM · Base: `https://api.ukcompanyintelligence.com`.

### AI / MCP directory

**Title:** UK Company Intelligence — counterparty risk for agents  
**One-liner:** Free beta API: Companies House → concern + action + evidence for agent gates.  
URL: MCP agent-tools UTM · llms: MCP llms UTM.

---

## ROI rank ($0)

1. Show HN · 2. MCP/AI directories · 3. LinkedIn + warm DMs · 4. API directories · 5. Dev.to · 6. Reddit · 7. Product Hunt · 8. X · 9. Paid (paused)

## 7-day sequence

| Day | Owner actions |
|---|---|
| **1** | WA check · submit 1–2 MCP/API listings · **Show HN** · reply 2–4h |
| **2** | LinkedIn post · 10 warm DMs · one of SideProject/IH |
| **3** | Dev.to · awesome-list submit · one other Reddit |
| **7** | Review UTMs/WA · pay-intent asks · decide PH later or double down · **landers stay paused** until CEO clears |

## Fastest path to 10 users

**Same day: Show HN + 10 warm DMs + 1 MCP listing.**  
User = real demo completion or `/v1/company/risk` call (not Owner probes).

---

## Related drafts

[`PRODUCT_HUNT_DRAFT.md`](./PRODUCT_HUNT_DRAFT.md) · [`SHOW_HN_NARRATIVE.md`](./SHOW_HN_NARRATIVE.md) · [`LINKEDIN_LAUNCH_POST.md`](./LINKEDIN_LAUNCH_POST.md) · [`DAY2_OWNER_ACTIONS.md`](./DAY2_OWNER_ACTIONS.md) · [`ACQUISITION_PASTE_PACKS.md`](./ACQUISITION_PASTE_PACKS.md) · [`DEVTO_ARTICLE_DRAFT.md`](./DEVTO_ARTICLE_DRAFT.md) · [`UTM_CONVENTIONS.md`](./UTM_CONVENTIONS.md) · [`OWNER_PUBLISH_NOW.md`](./OWNER_PUBLISH_NOW.md)
