# Domain cutover pack — `ukcompanyintelligence.com`

**Date:** 4 December 2026 (Europe/London)  
**Status:** Zone **Active** · **`api.` custom domain live** · apex attach pending · tip deploy pending  
**Primary:** `ukcompanyintelligence.com`  
**Live API:** `https://api.ukcompanyintelligence.com`  
**Next plan:** [`POST_BIND_EXECUTION_PLAN.md`](./POST_BIND_EXECUTION_PLAN.md) · briefing [`EXEC_BRIEFING_POST_API_BIND.md`](./EXEC_BRIEFING_POST_API_BIND.md)

---

## Host map

| Host | Role | Status |
|---|---|---|
| `ukcompanyintelligence.com` | Canonical human + SEO | **CF zone Active** |
| `www.ukcompanyintelligence.com` | 301 → apex | Pending attach / redirect |
| `api.ukcompanyintelligence.com` | API + landers | **Live** (stale tip until deploy) |
| `*.workers.dev` | Fallback / preview | Live |

---

## Done (Owner)

- [x] Purchase `ukcompanyintelligence.com`
- [x] Cloudflare nameservers / zone **Active**
- [x] Connect `api.` to Worker `company-api`

## Remaining Owner (only when necessary)

| # | Action |
|---|---|
| 1 | Merge PR #25 + `wrangler deploy` (unlocks `/metrics`, landers, `/changes`) |
| 2 | Attach apex (+ www) custom domains |
| 3 | WA site + `CF_WEB_ANALYTICS_TOKEN` |
| 4 | Search Console verify |
| 5 | Optional: automerge settings |

## Proceed immediately (Auto)

Host-aware Worker, SEO landers, marketing templates, checklists, automerge no-op — see implementation plan § Immediate vs Owner.

## Checklists

| Item | File |
|---|---|
| Exact plan (bind / WA / GSC / refs) | [`DOMAIN_ACTIVE_IMPLEMENTATION.md`](./DOMAIN_ACTIVE_IMPLEMENTATION.md) |
| Cloudflare | [`DOMAIN_CLOUDFLARE_CHECKLIST.md`](./DOMAIN_CLOUDFLARE_CHECKLIST.md) |
| Analytics | [`DOMAIN_ANALYTICS_CHECKLIST.md`](./DOMAIN_ANALYTICS_CHECKLIST.md) |
| Search Console | [`DOMAIN_SEARCH_CONSOLE_CHECKLIST.md`](./DOMAIN_SEARCH_CONSOLE_CHECKLIST.md) |
| Priority | [`DOMAIN_IMPLEMENTATION_PRIORITY.md`](./DOMAIN_IMPLEMENTATION_PRIORITY.md) |
