# Domain cutover pack — `ukcompanyintelligence.com`

**Date:** 4 December 2026 (Europe/London)  
**Status:** Primary **purchased** · **Cloudflare NS updated** (propagation underway) · Worker bind still outstanding  
**Primary:** `ukcompanyintelligence.com`  
**Live today:** `https://company-api.ukcompanyintel.workers.dev` (until Worker custom domains attached + deploy)

---

## Host map

| Host | Role | Status |
|---|---|---|
| `ukcompanyintelligence.com` | Canonical human + SEO | Zone NS → CF (propagating) |
| `www.ukcompanyintelligence.com` | 301 → apex (Worker or CF rule) | Pending attach |
| `api.ukcompanyintelligence.com` | API + landers | Pending Worker custom domain |
| `*.workers.dev` | Fallback / preview | Live |

---

## What is already done (Owner)

- [x] Purchase `ukcompanyintelligence.com`
- [x] Point nameservers at Cloudflare (propagation underway)

## Remaining Owner clicks (minimised)

| # | Action | Why still Owner |
|---|---|---|
| 1 | Merge green PRs + `wrangler deploy` | Agents cannot merge/deploy |
| 2 | Workers → `company-api` → Add custom domains: `api.` + apex (+ optionally `www`) | Dashboard bind |
| 3 | (Optional) Create Web Analytics site → `wrangler secret put CF_WEB_ANALYTICS_TOKEN` | Credential |
| 4 | (Optional) Search Console domain verify (DNS TXT already possible on CF zone) | Google account |
| 5 | (Optional) Allow auto-merge + `AUTOMERGE_TOKEN` | Autonomy |

**Agents have prepared:** host-aware absolute URLs, www→apex redirect in Worker, WA beacon that activates when the secret exists, cutover checklists, SEO landers, automerge no-op workflow.

## Agent-side cutover (no further Owner unless listed above)

Once (1)+(2) complete, brand host self-describes:

- `/openapi.json` `servers[0].url` = request origin  
- `/llms.txt` + homepage curl examples rewrite to request origin  
- `/sitemap.xml` + `/robots.txt` use absolute brand URLs  
- HTML CSP widens only if `CF_WEB_ANALYTICS_TOKEN` is set  

## Checklists

| Deliverable | File |
|---|---|
| Cloudflare | [`DOMAIN_CLOUDFLARE_CHECKLIST.md`](./DOMAIN_CLOUDFLARE_CHECKLIST.md) |
| Analytics | [`DOMAIN_ANALYTICS_CHECKLIST.md`](./DOMAIN_ANALYTICS_CHECKLIST.md) |
| Search Console | [`DOMAIN_SEARCH_CONSOLE_CHECKLIST.md`](./DOMAIN_SEARCH_CONSOLE_CHECKLIST.md) |
| Priority | [`DOMAIN_IMPLEMENTATION_PRIORITY.md`](./DOMAIN_IMPLEMENTATION_PRIORITY.md) |
| Migration detail | [`DOMAIN_MIGRATION_PLAN.md`](./DOMAIN_MIGRATION_PLAN.md) |

## Explicit non-actions for agents

- No registrar/NS changes, no CF custom-domain attach from agent seat, no secret put, no live directory submit until bind confirmed.
