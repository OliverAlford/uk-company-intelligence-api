# Browser vs agent traffic — hypothesis note

**Dept:** Research · **Backlog:** T088 · **Auto:** Yes · **Date:** 4 December 2026 (Europe/London)

## Hypothesis

Most valuable early usage is **machine** (agents, scripts, MCP), while **browser** traffic is secondary (demo, SEO, human QA). Product and docs should optimise for agent success first; human pages exist to explain and acquire, not as the primary SKU surface.

## Observable proxies (today)

| Signal | Source | Interpretation |
|---|---|---|
| `/v1/company/risk` + `/v1/company/changes` counts | `/metrics` routes | Agent / API demand |
| `/`, `/app.js`, landers | `/metrics` routes | Browser / SEO |
| `/llms.txt`, `/openapi.json` | `/metrics` routes | Agent discovery |
| `/search` | `/metrics` | Mixed (demo + agents) |
| Upstream CH calls by route | `/metrics.upstream` | Intensity per surface |

Caveats: `/metrics` is **per-isolate**, not durable or cross-colo (see durable counters design). No User-Agent logging (privacy).

## Expected early pattern

1. After Show HN / listings: spike on `/` and landers, then lagging rise in `/v1/*` if agents adopt.
2. Healthy product-market signal: **`/v1/company/risk` request share grows vs `/`** over weeks.
3. Red flag: high `/` with flat `/v1/*` → messaging attracts tourists, not integrators.

## Experiments (Auto-safe)

1. Keep UTM on outbound listings; compare lander vs API path mixes after campaigns.
2. Watch `/llms.txt` + `/openapi.json` as leading indicators of agent interest.
3. Do **not** store User-Agents or IPs to “prove” agents — use path mix + partner feedback instead.

## Decision implication

CEO priority lock stays: product quality of risk/changes → SEO/docs → acquisition. Browser polish (a11y, storyboard) supports trust; it does not replace agent contract work.
