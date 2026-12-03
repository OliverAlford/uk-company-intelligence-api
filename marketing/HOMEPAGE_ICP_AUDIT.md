# Homepage message hierarchy vs ICP

**Department:** Marketing · **Date:** 3 December 2026 (Europe/London)  
**ICP freeze:** `POSITIONING_ICP.md`

## Desired hierarchy (agent-first)

1. Brand: UK Company Intelligence  
2. Promise: counterparty **verdict** in one call (concern / action / evidence / coverage)  
3. Primary CTA: try demo → `/v1/company/risk`  
4. Secondary: OpenAPI / `llms.txt` / changes monitoring  
5. Boundaries: not credit score; free beta; no payments  

## Audit notes (live homepage pattern)

| Element | Fit to ICP | Action |
|---|---|---|
| Hero emphasises agent counterparty check | Strong | Keep |
| Live demo | Strong activation | Keep; ensure liquidation sample remains |
| API / tool definition blocks | Strong for builders | Keep synced with `AGENT_TOOL_SNIPPETS.md` |
| Proxy-era endpoints listed prominently | Weak — dilutes wedge | Demote (Wave 1 follow-up PR) |
| Payment language | Must stay absent/negative | Honesty lint |

## Pass criteria

Homepage can be read by an MCP builder in <60s and they know: call risk, poll changes, read OpenAPI, what is not covered.
