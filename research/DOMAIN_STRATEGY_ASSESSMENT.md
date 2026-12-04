# Domain strategy assessment (no custom domain today)

**Date:** 4 December 2026 (Europe/London)  
**Department:** CEO + Marketing + Research + Engineering  
**Status:** Preferred primary **approved for planning** — **Owner §3** still required to purchase / DNS / bind  
**Planning primary:** `ukcompanyintelligence.co.uk`  
**Live today:** `https://company-api.ukcompanyintel.workers.dev`  
**Cutover pack:** [`DOMAIN_CUTOVER.md`](./DOMAIN_CUTOVER.md)  
**Related:** [`DOMAIN_FORK_AB.md`](./DOMAIN_FORK_AB.md) · [`AUTONOMOUS_EXECUTION_POLICY.md`](../AUTONOMOUS_EXECUTION_POLICY.md)

---

## Context

We ship product and SEO on **host-agnostic paths** (`/`, `/use-cases/*`, `/v1/...`). That was correct while pricing/domain were deferred. Lack of a **owned brand host** still caps trust, Search Console, Cache API, CF WAF/rate rules, and live directory publish.

**Non-authoritative DNS probes (4 Dec 2026):** `ukcompanyintel.co.uk` resolves (NS + A) — treat as **conflicted / do not claim** until Owner proves control. Several candidate names show no public NS (not proof of availability — verify at registrar).

---

## 1. Impact of having no custom domain

| Area | Impact without owned domain | Severity |
|---|---|---|
| **SEO** | Paths index on `*.workers.dev` (weak brand SERP, hard Search Console property, poor “UK site” ccTLD signal, directory scrapers distrust workers.dev) | **High** for organic growth |
| **Trust** | `workers.dev` reads as preview/sandbox to buyers, partners, and MCP directories | **High** for B2B / KYB ICP |
| **Branding** | Product name (“UK Company Intelligence”) ≠ URL (`ukcompanyintel.workers.dev`); collision risk with existing `ukcompanyintel.co.uk` registrant | **High** for identity clarity |
| **Traffic growth** | Host-agnostic landers still work; UTMs work; **WA + Search Console + listing submit** underperform or block | **Medium–High** |
| **Monetisation** | x402/pricing can ship on workers.dev technically; **buyers and facilitators prefer a stable brand host**; Cache API / edge rate limits stay weak on workers.dev | **Medium** now, **High** before paid launch |

**What is *not* blocked:** shipping `/risk` + `/changes`, honesty CI, Auto queue, in-Worker `/metrics`, draft SEO content.

---

## 2. Recommended domain names to register

Ranked **preferred shortlist** (Owner verifies availability/price; do not buy colliding brands):

| Rank | Candidate | Rationale | Risk |
|---|---|---|---|
| **1** | **`ukcompanyintelligence.co.uk`** | Matches product name; clear UK commercial signal; unlikely to confuse with Companies House | Longer to type; check .com/.uk defensive |
| **2** | **`ukci.co.uk`** | Short, agent-friendly, good `api.ukci.co.uk` | Acronym collision (many “UKCI”); needs brand education |
| **3** | **`ukcompanyrisk.co.uk`** | Outcome-led (risk/monitoring); SEO-adjacent | Narrower than full “intelligence” brand |
| **4** | **`getukci.com`** | Global TLD; easy for international agent builders | Weaker UK trust signal alone |
| **5** | **`ukcompanymonitor.com`** | Aligns with monitoring-as-core pillar | “Monitor” may sound like SaaS dashboard not API |

**Avoid as primary unless Owner already owns them:**

| Name | Why avoid as primary |
|---|---|
| `ukcompanyintel.co.uk` | **Resolves today** — historical collision note (Rapid Agentic Development Ltd); re-verify ownership before any claim |
| `companystack.*` / Endole-like marks | Competitor adjacency / confusion |
| Anything implying official CH affiliation | Honesty + legal risk |

**Defensive bundle (if primary chosen):** matching `.uk` + `.com` at standard retail price only (no aftermarket premiums unless strategy demands).

---

## 3. Primary domain recommendation

**Primary brand + docs host (planning baseline):** `ukcompanyintelligence.co.uk`.  
(`ukci.co.uk` remains a short-form alternative if Owner later prefers acronym marketing.)

**API host:** `api.ukcompanyintelligence.co.uk` → Cloudflare Worker route for `company-api`  
**WWW:** `www.ukcompanyintelligence.co.uk` → 301 to apex (apex canonical).

Keep Worker **name** `company-api` unchanged; only routes/custom domains change.

**Cutover runbooks:** DNS · Cloudflare · Analytics · Search Console · Migration — see [`DOMAIN_CUTOVER.md`](./DOMAIN_CUTOVER.md).

---

## 4. TLD recommendation: `.co.uk` vs `.com` vs other

| TLD | Use |
|---|---|
| **`.co.uk` as primary** | **Recommended.** UK register product; peers (e.g. CompanyStack) use `.co.uk`; Nominet commercial zone; UK SERP/geo signal; buyer trust for KYB |
| **`.uk`** | Register defensively; 301 → primary `.co.uk` |
| **`.com`** | Register if cheap; 301 → primary; useful for overseas agent builders who type `.com` by habit — **not** required as primary while ICP is UK Companies House |
| **`.dev` / `.io`** | Optional secondary for docs/playground only; weak for KYB trust as sole host |
| **`.ai`** | Skip for v1 (cost + hype mismatch with brand voice) |

**Rule:** One canonical hostname for humans + `api.` for the Worker. Everything else redirects.

---

## 5. Recommended Cloudflare DNS structure

Assume primary = `ukcompanyintelligence.co.uk` (substitute if Owner picks short form).

| Record | Type | Target / notes |
|---|---|---|
| `ukcompanyintelligence.co.uk` | Proxied **A/AAAA** or **CNAME** flattening | Apex → Worker custom domain / route for marketing+docs **or** redirect-only to `www` |
| `www` | CNAME (proxied) | → apex (or inverse) — single canonical |
| `api` | CNAME (proxied) | → Worker `company-api` custom domain |
| Optional `docs` | CNAME | Same Worker static docs **or** apex paths (`/llms.txt` stays on api or apex) |
| MX / email | As needed | Prefer Cloudflare Email Routing or Google Workspace later — not required for API launch |
| DNSSEC | On when stable | After cutover |
| SSL/TLS | Full (strict) | CF-managed certs on custom hostnames |

**Worker routing**

1. Add custom domains: `api.<primary>` (required), optionally apex/`www` for HTML landers.  
2. Keep `*.workers.dev` as fallback/preview; do not advertise it once brand host is live.  
3. Enable **Cache API** usefulness + optional **rate limiting / WAF** rules on the custom host (blocked on workers.dev).  
4. Point **Cloudflare Web Analytics** site token at the brand host.  
5. After cutover: Search Console property on primary; sitemap = `https://api.<primary>/sitemap.xml` or apex equivalent.

**Do not:** put `CH_API_KEY` in DNS TXT; touch `wild-glade-df70`; run two competing brand sites.

---

## 6. Prioritise domain acquisition now or later?

| Option | When it wins |
|---|---|
| **Now (next Owner action after/with deploy)** | Before Show HN / PH / directory submit; before paid/x402 marketing; to unlock Cache API + Search Console + trust |
| **Later** | If Owner must conserve cash/attention and accepts workers.dev for closed beta only |

**Recommendation:** **Prioritise soon — but after (or immediately with) production deploy of current `main`.**  

Reasoning: monitoring + risk are already on git `main`; domain does not unblock Auto coding, but it **does** unlock the growth/monetisation ceiling and engineering edge features. Delaying past first public acquisition pushes is costly (re-indexing, broken listing URLs, brand reset).

**Do first without domain:** deploy Worker tip, traffic `#18`, probes.  
**Do next (Owner §3):** register primary + defensive TLDs, Cloudflare DNS as above, bind Worker, WA + Search Console.  
**Do not wait for:** x402 price decision (domain helps either way).

---

## Ranked recommendations (ROI / business impact)

| Rank | Action | ROI / impact | Effort | Gate |
|---|---|---|---|---|
| **1** | Deploy current `main` (monitoring+risk live on workers.dev) | Critical product value | Low | Owner deploy |
| **2** | **Register primary `.co.uk`** (`ukcompanyintelligence.co.uk` or `ukci.co.uk`) + defensive `.uk` | High — trust, SEO, listings | Low £ / Owner time | §3 DNS |
| **3** | Bind `api.` (+ optional apex) on Cloudflare; cut marketing links | High — Cache API, WA, brand | Low–Medium | §3 |
| **4** | Search Console + WA on brand host; update UTM base URL | High — traffic measurement | Low | After #3 |
| **5** | Register cheap `.com` redirect if available | Medium — type-in / intl agents | Low | §3 |
| **6** | Live directory / MCP submit under brand URL | Medium–High acquisition | Medium | After #3–4 |
| **7** | Fight for / buy `ukcompanyintel.co.uk` if not owned | Speculative / legal risk | High | Avoid unless owned |
| **8** | Premium aftermarket short `.com` | Low ROI now | High £ | Skip |

---

## Answers (checklist)

1. **Best names:** `ukcompanyintelligence.co.uk`, `ukci.co.uk`, `ukcompanyrisk.co.uk` (+ defensive `.uk`/`.com`).  
2. **Primary:** `ukcompanyintelligence.co.uk` (clarity) **or** `ukci.co.uk` (brevity) — Owner pick; API on `api.<primary>`.  
3. **TLD:** **`.co.uk` primary**; `.uk` + `.com` defensive redirects.  
4. **CF DNS:** proxied apex/www + `api` → Worker; WA + certs on brand host.  
5. **When:** **Soon after deploy** — not a coding blocker, but **yes before public acquisition / monetisation push**.

---

## Explicit non-actions for agents

- Do not purchase domains, change DNS, or claim `ukcompanyintel.co.uk`.  
- Do not update live listing submissions to a final brand until Owner confirms.  
- Keep building host-agnostic paths until cutover day.
