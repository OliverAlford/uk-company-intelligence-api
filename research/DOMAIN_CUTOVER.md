# Domain cutover pack — `ukcompanyintelligence.com`

**Date:** 4 December 2026 (Europe/London)  
**Status:** Primary **purchased** — remaining gates: DNS / CF bind / measurement (Owner §3)  
**Primary (Owner-confirmed):** `ukcompanyintelligence.com`  
**Live today:** `https://company-api.ukcompanyintel.workers.dev`  
**Related:** [`DOMAIN_STRATEGY_ASSESSMENT.md`](./DOMAIN_STRATEGY_ASSESSMENT.md) · [`DOMAIN_FORK_AB.md`](./DOMAIN_FORK_AB.md)

---

## Host map

| Host | Role |
|---|---|
| `ukcompanyintelligence.com` | Canonical human + SEO + docs (apex) |
| `www.ukcompanyintelligence.com` | 301 → apex |
| `api.ukcompanyintelligence.com` | Worker `company-api` (API + landers OK) |
| `*.workers.dev` | Preview / fallback — stop advertising after cutover |

Optional defensive (Owner §3 if cheap): `ukcompanyintelligence.co.uk`, `ukcompanyintelligence.uk` → 301 to `.com`.  
Do **not** claim or advertise `ukcompanyintel.co.uk`.

---

## Deliverables in this pack

| # | Deliverable | File |
|---|---|---|
| 1 | Domain cutover plan | this file + [`DOMAIN_MIGRATION_PLAN.md`](./DOMAIN_MIGRATION_PLAN.md) |
| 2 | Cloudflare setup checklist | [`DOMAIN_CLOUDFLARE_CHECKLIST.md`](./DOMAIN_CLOUDFLARE_CHECKLIST.md) |
| 3 | Analytics setup checklist | [`DOMAIN_ANALYTICS_CHECKLIST.md`](./DOMAIN_ANALYTICS_CHECKLIST.md) |
| 4 | Search Console setup checklist | [`DOMAIN_SEARCH_CONSOLE_CHECKLIST.md`](./DOMAIN_SEARCH_CONSOLE_CHECKLIST.md) |
| — | DNS detail | [`DOMAIN_DNS_PLAN.md`](./DOMAIN_DNS_PLAN.md) |
| — | Prioritised task matrix | [`DOMAIN_IMPLEMENTATION_PRIORITY.md`](./DOMAIN_IMPLEMENTATION_PRIORITY.md) |

---

## Cutover plan (phases)

### Phase 0 — Done / in progress

| Item | Status | Who |
|---|---|---|
| Purchase `ukcompanyintelligence.com` | **Done (Owner)** | Owner |
| Host-agnostic SEO paths + dual CTAs | In repo / PRs | Eng |
| Cutover runbooks + brand URL templates | This PR | CEO / Mkt / Eng |
| Deploy latest `main` to workers.dev | Soft-block | Owner |

### Phase 1 — Point DNS at Cloudflare (Owner §3)

1. Add zone `ukcompanyintelligence.com` in Cloudflare (same account as Worker `company-api`).  
2. Set registrar nameservers to Cloudflare-assigned NS.  
3. Wait for delegation (`dig NS ukcompanyintelligence.com`).  
See [`DOMAIN_DNS_PLAN.md`](./DOMAIN_DNS_PLAN.md).

### Phase 2 — Bind Worker (Owner §3)

1. Attach custom domains `api.` + apex to Worker `company-api`.  
2. Redirect `www` → apex.  
3. Validate TLS + `/status` + risk/changes + probes.  
See [`DOMAIN_CLOUDFLARE_CHECKLIST.md`](./DOMAIN_CLOUDFLARE_CHECKLIST.md).

### Phase 3 — Measure (Owner + Eng)

1. Cloudflare Web Analytics site + token → Eng wires beacon (Auto after token).  
2. Google Search Console domain property + sitemap.  
See Analytics + GSC checklists.

### Phase 4 — Content cutover (Eng PR, after Phase 2)

Swap OpenAPI/`llms`/README/UTM live base to brand hosts; absolute sitemap locs; keep workers.dev as fallback note.

### Phase 5 — Acquisition (Owner go)

Live directory / HN / PH submits with UTM’d brand URLs only after Phases 2–4.

---

## Owner vs Auto (summary)

| Requires Owner | Auto (agents) |
|---|---|
| NS / DNS records / custom domain bind | Host-agnostic landers, docs, queue |
| WA token value, GSC account verify | Beacon + CSP after token; absolute-sitemap PR after bind |
| Production deploy, live listing publish | Draft listings, UTM templates, probes docs |
| Optional `.co.uk` defensive buy | Priority matrix, honesty lint, automerge no-op |

**Agents must not:** change registrar NS, attach CF custom domains, put secrets in PRs, or submit live brand listings before bind confirmation.

---

## Recommended Owner order (highest leverage)

1. Merge open green product/docs PRs + **deploy** `main` (workers.dev stays primary until Phase 2).  
2. Cloudflare zone + NS for `ukcompanyintelligence.com`.  
3. Custom domains on `company-api` + www redirect.  
4. WA + Search Console.  
5. Approve Eng migration PR (OpenAPI/llms/UTM swap).  
6. Allow auto-merge + optional `AUTOMERGE_TOKEN` (independent of DNS).
