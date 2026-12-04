# Domain implementation priority — `ukcompanyintelligence.com`

**Date:** 4 December 2026 (Europe/London)  
**Primary:** purchased · **Bind:** not yet  
**Index:** [`DOMAIN_CUTOVER.md`](./DOMAIN_CUTOVER.md)

---

## Ranked actions (ROI)

| Rank | Action | Gate | Why now |
|---|---|---|---|
| **1** | Merge open green PRs → **deploy** `main` to `company-api` | Owner merge + deploy | Product (risk+changes+metrics) live before brand traffic |
| **2** | Cloudflare zone + NS for `ukcompanyintelligence.com` | **Owner §3** | Unlocks TLS, Cache API, trust host |
| **3** | Attach `api.` + apex custom domains; www→apex 301 | **Owner §3** | Brand host serves Worker |
| **4** | Web Analytics site + token → Eng beacon PR | Owner token · Eng Auto | Measure visitors on brand host |
| **5** | Search Console domain property + sitemap | **Owner** | Organic measurement |
| **6** | Migration PR: OpenAPI / llms / README / UTM / absolute sitemap | **Auto** after #2–3 | Stop advertising workers.dev |
| **7** | Live directory / HN / PH submit with UTM | **Owner go** | Acquisition under brand URL |
| **8** | Allow auto-merge + optional `AUTOMERGE_TOKEN` | **Owner** | Reduce merge latency (independent of DNS) |
| **9** | Optional buy `.co.uk` / `.uk` → 301 to `.com` | Owner §3 | Defensive UK type-in |
| **10** | Rate-limit / WAF on custom host | Later | After traffic baseline |

---

## Owner input required (checklist)

| ID | Owner action | Blocks |
|---|---|---|
| O1 | Merge + deploy current product tip | Live monitoring/metrics on any host |
| O2 | Point NS / add CF zone for `.com` | All brand HTTPS |
| O3 | Add Worker custom domains + www redirect | Cache API, brand trust |
| O4 | Create WA site; give Eng token privately | Visitor analytics |
| O5 | Verify Search Console (DNS TXT) | Query/index reporting |
| O6 | Approve go-live for directory submits | Acquisition |
| O7 | (Optional) Allow auto-merge + `AUTOMERGE_TOKEN` | Zero-click merges |
| O8 | (Optional) Purchase `.co.uk` defensive | UK type-in / peer TLD |

## Auto now (no Owner)

| ID | Agent / dept task |
|---|---|
| A1 | Keep cutover docs + brand URL templates current (this PR) |
| A2 | Host-agnostic SEO landers + dual CTAs |
| A3 | Draft listings with **planned** `.com` URLs marked not-live |
| A4 | Automerge workflow (no-op without token) |
| A5 | Queue / roadmap updates; honesty lint |
| A6 | Prepare migration PR draft (OpenAPI/llms swap) **but do not merge until O3** |

## Do not do yet

- Advertise `.com` as live in README/OpenAPI/`llms` before O3 validates  
- Submit directories on `.com` before O3–O5  
- Claim Cache API / brand SSL live  
- Touch `ukcompanyintel.co.uk` or `wild-glade-df70`
