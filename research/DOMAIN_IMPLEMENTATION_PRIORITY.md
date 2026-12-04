# Domain implementation priority — `ukcompanyintelligence.com`

**Date:** 4 December 2026 (Europe/London)  
**Primary:** purchased · **NS:** propagating to Cloudflare · **Worker bind:** not yet  
**Index:** [`DOMAIN_CUTOVER.md`](./DOMAIN_CUTOVER.md)

---

## Ranked actions (ROI)

| Rank | Action | Gate | Why now |
|---|---|---|---|
| **1** | Merge open green PRs → **deploy** `main` to `company-api` | Owner merge + deploy | Product live; host-aware code ready |
| **2** | Wait CF zone **Active** (NS already set) | Propagation | Certs / custom domains |
| **3** | Attach `api.` + apex (+ www) custom domains on Worker | **Owner §3** (one dashboard step) | Brand host serves Worker; www 301 is in Worker code |
| **4** | (Optional) WA site → `wrangler secret put CF_WEB_ANALYTICS_TOKEN` + redeploy | Owner credential | Beacon already in code |
| **5** | (Optional) Search Console domain verify + submit sitemap | **Owner** | Organic measurement |
| **6** | Live directory / HN / PH submit with UTM | **Owner go** | Acquisition under brand URL |
| **7** | Allow auto-merge + optional `AUTOMERGE_TOKEN` | **Owner** | Reduce merge latency |
| **8** | Optional buy `.co.uk` / `.uk` → 301 to `.com` | Owner §3 | Defensive UK type-in |
| **9** | Rate-limit / WAF on custom host | Later | After traffic baseline |

**No separate “migration PR” required for OpenAPI/llms/sitemap** — host-aware serving ships in this cutover-ready PR.

---

## Owner input required (checklist)

| ID | Owner action | Blocks |
|---|---|---|
| O1 | Merge + deploy product tip (incl. host-aware cutover code) | Live product + brand-ready Worker |
| O2 | Confirm CF zone Active (NS already set) | Custom domain certs |
| O3 | Add Worker custom domains `api.` + apex (+ www) | Brand HTTPS / Cache API |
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
