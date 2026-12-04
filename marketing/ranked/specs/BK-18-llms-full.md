# BK-18 — `/llms-full.txt` (build now)

**Purpose:** Expanded agent documentation for AI crawlers and citations.

## Implement

1. Add static route `GET /llms-full.txt` (`text/plain`).
2. Content must include:
   - Base URL, OpenAPI link, auth/cost honesty (free beta, no x402)
   - Main endpoint `/v1/company/risk` field summary
   - Rules (non-active never Proceed; missing ≠ pass)
   - Full endpoint list (from OpenAPI paths)
   - Flag code list (link to `/flags` or inline)
   - Non-goals
   - OGL attribution
3. Link from `/llms.txt` (“Full document: /llms-full.txt”).
4. Optional HTML summary page `/llms-full` that mirrors it.

## Acceptance

- [ ] `curl /llms-full.txt` returns 200 text/plain
- [ ] States payments not implemented
- [ ] Lists `/v1/company/risk` first
