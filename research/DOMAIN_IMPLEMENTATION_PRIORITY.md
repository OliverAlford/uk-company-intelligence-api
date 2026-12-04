# Domain implementation priority — `ukcompanyintelligence.com`

**Date:** 4 December 2026 (Europe/London)  
**Primary:** purchased · **CF zone:** Active · **Worker bind:** not yet  
**Exact plan:** [`DOMAIN_ACTIVE_IMPLEMENTATION.md`](./DOMAIN_ACTIVE_IMPLEMENTATION.md)

---

## Ranked actions (ROI)

| Rank | Action | Gate | Why now |
|---|---|---|---|
| **1** | Merge PR #25 → **deploy** `company-api` | Owner merge + deploy | Host-aware + WA beacon code live |
| **2** | Attach `api.` + apex (+ www) custom domains on Worker | **Owner §3** | Brand HTTPS; Cache API |
| **3** | (Optional) WA site → `wrangler secret put CF_WEB_ANALYTICS_TOKEN` + redeploy | Owner credential | Beacon already in code |
| **4** | (Optional) Search Console domain verify + submit sitemap | **Owner** | Organic measurement |
| **5** | Live directory / HN / PH submit with UTM | **Owner go** | Acquisition under brand URL |
| **6** | Allow auto-merge + optional `AUTOMERGE_TOKEN` | **Owner** | Reduce merge latency |
| **7** | Optional buy `.co.uk` / `.uk` → 301 to `.com` | Owner §3 | Defensive UK type-in |
| **8** | Rate-limit / WAF on custom host | Later | After traffic baseline |

**No separate “migration PR” required for OpenAPI/llms/sitemap** — host-aware serving ships in this cutover-ready PR.

---

## Owner input required (checklist)

| ID | Owner action | Blocks |
|---|---|---|
| O1 | Merge + deploy product tip (incl. host-aware cutover code) | Live product + brand-ready Worker |
| O2 | Add Worker custom domains `api.` + apex (+ www) | Brand HTTPS / Cache API |
| O4 | (Optional) WA site + `CF_WEB_ANALYTICS_TOKEN` secret | Visitor analytics |
| O5 | (Optional) Search Console verify | Query/index reporting |
| O6 | Approve go-live for directory submits | Acquisition |
| O7 | (Optional) Allow auto-merge + `AUTOMERGE_TOKEN` | Zero-click merges |

## Auto done / no Owner

| ID | Task |
|---|---|
| A1 | Cutover docs + checklists for NS-propagating state |
| A2 | Host-aware OpenAPI / llms / sitemap / homepage |
| A3 | www→apex 301 in Worker |
| A4 | WA beacon gated on secret |
| A5 | SEO landers + dual CTAs + automerge no-op workflow |

## Do not do yet

- Live directory submit on `.com` before O3 HTTPS works  
- Claim Cache API / brand SSL live before O3  
- Touch `ukcompanyintel.co.uk` or `wild-glade-df70`
