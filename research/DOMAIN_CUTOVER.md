# Domain cutover pack — `ukcompanyintelligence.co.uk`

**Date:** 4 December 2026 (Europe/London)  
**Status:** Planning only — **Owner §3** for purchase, DNS, bind, credentials  
**Preferred primary (CEO planning assumption):** `ukcompanyintelligence.co.uk`  
**Live today:** `https://company-api.ukcompanyintel.workers.dev`  
**Related:** [`DOMAIN_STRATEGY_ASSESSMENT.md`](./DOMAIN_STRATEGY_ASSESSMENT.md) · [`DOMAIN_FORK_AB.md`](./DOMAIN_FORK_AB.md)

---

## Owner-approved planning baseline

CEO proceeds with **Fork B** using preferred primary **`ukcompanyintelligence.co.uk`**. Agents still **must not** purchase, claim, or bind the domain. Plans below are the runbook for when Owner executes §3.

| Host | Role |
|---|---|
| `ukcompanyintelligence.co.uk` | Canonical human + docs host (apex) |
| `www.ukcompanyintelligence.co.uk` | 301 → apex |
| `api.ukcompanyintelligence.co.uk` | Worker `company-api` (API + same HTML landers OK) |
| `*.workers.dev` | Preview / fallback only after cutover — stop advertising |

Optional defensive (Owner §3 if cheap): `ukcompanyintelligence.uk`, `ukcompanyintelligence.com` → 301 to primary.

---

## Plan index

| # | Plan | File | Gate |
|---|---|---|---|
| 1 | DNS implementation | [`DOMAIN_DNS_PLAN.md`](./DOMAIN_DNS_PLAN.md) | §3 registrar + DNS |
| 2 | Cloudflare setup | [`DOMAIN_CLOUDFLARE_PLAN.md`](./DOMAIN_CLOUDFLARE_PLAN.md) | §3 CF bind |
| 3 | Analytics setup | [`DOMAIN_ANALYTICS_PLAN.md`](./DOMAIN_ANALYTICS_PLAN.md) | §3 WA token value |
| 4 | Search Console setup | [`DOMAIN_SEARCH_CONSOLE_PLAN.md`](./DOMAIN_SEARCH_CONSOLE_PLAN.md) | Owner Google account |
| 5 | Domain migration | [`DOMAIN_MIGRATION_PLAN.md`](./DOMAIN_MIGRATION_PLAN.md) | §3 cutover day |

---

## Recommended sequence (Owner + agents)

1. **Deploy** current `main` to `company-api` on workers.dev (product live).  
2. **Register** primary (+ cheap defensive TLDs).  
3. **Cloudflare DNS** + custom domains on Worker (DNS + CF plans).  
4. **WA beacon** + **Search Console** on brand host.  
5. **Migration day:** swap marketing bases, 301s, sitemap/GSC, listings.  
6. Agents keep shipping host-agnostic paths until step 5.

## Explicit non-actions for agents

- No registrar purchase, NS change, CF custom-domain bind, or live listing submit to brand URL.  
- No claim that Cache API / brand SSL is live until Owner confirms bind.  
- Do not advertise `ukcompanyintel.co.uk` (conflicted / unowned assumption).
