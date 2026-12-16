# Day 1 — exact directory submissions (Owner)

**Dept:** Marketing · **Campaign:** `launch_w1`  
**Date:** 10 December 2026 (Europe/London)  
**Do not auto-publish · $0 spend**  
**Related:** [`LAUNCH_OWNER_PACK.md`](./LAUNCH_OWNER_PACK.md) · [`ACQUISITION_PASTE_PACKS.md`](./ACQUISITION_PASTE_PACKS.md) · [`POSITIONING_ICP.md`](./POSITIONING_ICP.md) · [`AWESOME_MCP_PR_READY.md`](./AWESOME_MCP_PR_READY.md) · [`API_DIRECTORY_PASTE.md`](./API_DIRECTORY_PASTE.md)

**Product reality:** Live HTTP risk API + stdio MCP server (`npx -y uk-company-risk-mcp`, source `mcp/server.mjs`). Publish steps: `engineering/MCP_PUBLISH_RUNBOOK.md`.  
**Not live:** remote Streamable-HTTP MCP URL — skip Smithery / awesome-remote until that exists.  
**Repo license:** MIT on `main`.  
**Glama:** Approved — https://glama.ai/mcp/servers/OliverAlford/uk-company-intelligence-api

## Landing UTMs

| Asset | URL |
|---|---|
| Agent tools | `https://ukcompanyintelligence.com/use-cases/agent-tools?utm_source=mcp_dir&utm_medium=listing&utm_campaign=launch_w1` |
| llms.txt | `https://ukcompanyintelligence.com/llms.txt?utm_source=mcp_dir&utm_medium=listing&utm_campaign=launch_w1&utm_content=llms` |
| Free API guide | `https://ukcompanyintelligence.com/guides/free-uk-company-api?utm_source=api_dir&utm_medium=listing&utm_campaign=launch_w1` |
| OpenAPI | `https://api.ukcompanyintelligence.com/openapi.json?utm_source=api_dir&utm_medium=listing&utm_campaign=launch_w1&utm_content=openapi` |
| Repo (MCP) | `https://github.com/OliverAlford/uk-company-intelligence-api` |

---

## A. AI / MCP directories (priority)

| Pri | Directory | Submit URL | Status |
|---|---|---|---|
| **1** | Glama MCP Registry | https://glama.ai/mcp/servers/OliverAlford/uk-company-intelligence-api | **Done (approved)** |
| **2** | awesome-mcp-servers | https://github.com/punkpeye/awesome-mcp-servers/pull/22064 | **Open — needs Owner fix** (`missing-glama` / `missing-emoji`) — see [`AWESOME_MCP_PR_READY.md`](./AWESOME_MCP_PR_READY.md) |
| 3 | Official MCP Registry | https://registry.modelcontextprotocol.io/ | Skip Day 1 unless CLI + domain proof ready |
| — | PulseMCP | https://www.pulsemcp.com/submit | **Paused** (as of 2026-09) — publish Official Registry later for auto-ingest |
| — | Smithery / awesome-remote-mcp | https://smithery.ai/ · https://github.com/punkpeye/awesome-remote-mcp-servers | **Defer** (needs remote MCP HTTP) |

---

## B. API directories (priority)

| Pri | Directory | Submit URL | Notes |
|---|---|---|---|
| **1** | Free Public APIs | https://www.freepublicapis.com/new | Exact fields: [`API_DIRECTORY_PASTE.md`](./API_DIRECTORY_PASTE.md) §1 |
| **2** | public-apis | https://github.com/public-apis/public-apis · helper https://publicapis.lol/submit | Exact row: [`API_DIRECTORY_PASTE.md`](./API_DIRECTORY_PASTE.md) §2 |
| 3 | APIs.guru | https://apis.guru/ · https://github.com/APIs-guru/openapi-directory | Day 3+ |
| 4 | RapidAPI Studio | https://rapidapi.com/studio | Day 3+ (proxy friction) |

Suggested `public-apis` row (drop UTMs if the list rejects query strings):

```text
| [UK Company Intelligence](https://ukcompanyintelligence.com/guides/free-uk-company-api) | UK company risk verdicts from Companies House (concern, action, flags) | No | Yes | Unknown |
```

---

## C. Checklist (directories only)

- [x] Glama listing approved  
- [ ] Fix awesome-mcp PR #22064 ([`AWESOME_MCP_PR_READY.md`](./AWESOME_MCP_PR_READY.md))  
- [ ] freepublicapis.com/new  
- [ ] (optional) public-apis PR  
- [ ] Then Show HN from launch pack  

**Honesty:** free during beta · not affiliated with Companies House · not a credit score · no payment live.
