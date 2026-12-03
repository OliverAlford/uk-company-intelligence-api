# Engineering build queue (execution)

Do these in order. Specs/data already exist.

## Sprint A — foundation (unblock everything)

| Step | Deliverable | Input | Done when |
|---|---|---|---|
| A1 | Ship **LP-001** | `marketing/specs/LP-001-uk-company-risk-api.md` | Live `/uk-company-risk-api` |
| A2 | Shared renderer | `PAGE_TEMPLATE.md` + `render-contract.md` | `renderMarketingPage(page)` exists |
| A3 | Registry loader | all `*.json` in this folder | Paths registered from JSON |
| A4 | Sitemap generator | ready pages only | `/sitemap.xml` lists them |

## Sprint B — competitor gaps (P0 differentiators)

Build all `competitor-gaps.json` pages (`CG-001`…`CG-008`).  
These are the fastest SEO wins that match live product truth.

## Sprint C — backlink assets (P0 link magnets)

Build `BL-001` flags encyclopedia, `BL-002` samples, `BL-003` methodology, `BL-006` comparison table.  
Defer `BL-005` MCP until packaging status is decided (`needs_copy_pass`).

## Sprint D — next 50 landing pages

Render `landing-pages-021-070.json`.

Suggested batches:

1. **Signals** LP-021…035  
2. **Use cases** LP-036…045  
3. **Comparisons** LP-046…052  
4. **Integrations** LP-053…060  
5. **Geo** LP-061…065 (P2 — keep claims honest)  
6. **Industry** LP-066…070 (P2)

## Sprint E — content opportunities

Render `content-opportunities.json` (`CO-001`…`CO-015`).

## Still blocked

| ID | Path | Blocker |
|---|---|---|
| LP-020 | `/pricing` | CEO price / wallet / facilitator |
| BL-005 | `/tools/mcp` | MCP packaging not confirmed |

## Counts

| Pack | Count | File |
|---|---|---|
| Next SEO LPs | 50 | `landing-pages-021-070.json` |
| Content opportunities | 15 | `content-opportunities.json` |
| Competitor gap pages | 8 | `competitor-gaps.json` |
| Backlink assets | 8 | `backlink-assets.json` |
| Outreach targets | 10 | inside `backlink-assets.json` |
| **Total buildable pages** | **81** | (+ LP-001 spec already separate) |
