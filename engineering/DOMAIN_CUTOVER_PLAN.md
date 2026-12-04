# Domain cutover plan — `ukcompanyintelligence.com`

**Status:** Ready to execute when Owner controls DNS  
**Targets (assumed):**
- Marketing / HTML canonical: `https://ukcompanyintelligence.com`
- API canonical: `https://api.ukcompanyintelligence.com`
- Optional: `www.ukcompanyintelligence.com` → apex 301

**Current live base:** `https://company-api.ukcompanyintel.workers.dev`  
**Worker:** `company-api` only (never `wild-glade-df70`)  
**Owner gates:** DNS / registrar / Cloudflare zone attach / secret puts / production promote  
**Companion:** `DEPLOY_RUNBOOK.md`, `RELEASE_CHECKLIST.md`, `ANALYTICS.md` (PR #13), `research/DOMAIN_FORK_AB.md`

---

## 1. Target topology (recommended)

Attach **all cutover hostnames to the same Worker** `company-api` for Day 1:

| Hostname | Role |
|---|---|
| `ukcompanyintelligence.com` | Canonical HTML (home, landers, sitemap) |
| `www.ukcompanyintelligence.com` | 301 → apex |
| `api.ukcompanyintelligence.com` | Canonical API docs base (OpenAPI `servers`, curl examples, MCP/`llms.txt`) |

Same Worker serves every path on every hostname on Day 1 (zero split-deploy risk).  
Later (optional): move pure HTML to a Pages/Worker split — **out of scope for cutover**.

### Why this shape

1. Unlocks Cloudflare **Cache API** (no-op on `*.workers.dev` today).  
2. Unlocks free/cheap **rate-limit rules** on a custom hostname.  
3. Gives Marketing a brand URL + Engineering a stable `api.` host for agents.  
4. Matches Research Fork A (`research/DOMAIN_FORK_AB.md`) without fighting `ukcompanyintel.co.uk`.

---

## 2. Cutover phases

### Phase A — Pre-DNS (Engineering + Marketing can finish **now**)

Everything below is code/docs/config **without** waiting for propagation.

| # | Work | Owner | Done when |
|---|---|---|---|
| A1 | This plan + public-origin helper (`PUBLIC_SITE_ORIGIN` / `PUBLIC_API_ORIGIN`) | Eng | Merged |
| A2 | Absolute sitemap + robots Sitemap URL when site origin set | Eng | Merged |
| A3 | OpenAPI `servers[]` lists api origin (+ workers.dev fallback during transition) | Eng | Merged |
| A4 | Host preference notes in `llms.txt` / README cutover section (env-driven, not hard flip) | Eng | Merged |
| A5 | Probe docs: `node scripts/live-probes.mjs https://api.ukcompanyintelligence.com --strict` | Eng/QA | Doc’d |
| A6 | UTM + acquisition paste packs: final-host examples marked “after cutover” | Marketing | Drafts ready |
| A7 | Redirect matrix (www→apex; optional workers.dev→brand) written | Eng | In this plan §4 |
| A8 | Cloudflare Web Analytics: create **site** for apex (token) — can create before traffic | Owner + Eng | Token ready |
| A9 | Search Console / Bing Webmaster: **property verify method chosen** (DNS TXT or HTML file) — TXT can be staged | Owner | Method chosen |
| A10 | Rate-limit rule **text** ready to paste (path `/v1/*`, threshold TBD) | Eng | `RATE_LIMIT_DESIGN.md` |
| A11 | Cutover probe script checklist + liquidation/Tesco spot checks | QA | Checklist |
| A12 | Confirm `#13` analytics stack merged/deployed or landed with cutover | Eng | `/metrics` v2 + beacon hook live |

**Hard rule for Phase A:** do **not** flip public docs to the new host as “live” until Phase C green.

### Phase B — Owner DNS + Cloudflare attach (blocked on Owner)

| # | Work | Who |
|---|---|---|
| B1 | Ensure zone `ukcompanyintelligence.com` is in **Cloudflare** (nameservers or CNAME setup) | Owner |
| B2 | Workers → `company-api` → **Custom Domains** / routes for apex, `www`, `api` | Owner (or Eng with Owner account) |
| B3 | DNS records (typical when zone on CF): | Owner |
| | `ukcompanyintelligence.com` — Worker custom domain (CF managed) | |
| | `www` — CNAME/alias → apex or Worker route | |
| | `api` — Worker custom domain | |
| B4 | TLS certificates provision (automatic on CF custom domains) | Cloudflare |
| B5 | Set Worker vars (non-secret OK as plain text vars): | Owner/Eng |
| | `PUBLIC_SITE_ORIGIN=https://ukcompanyintelligence.com` | |
| | `PUBLIC_API_ORIGIN=https://api.ukcompanyintelligence.com` | |
| | `CF_WEB_ANALYTICS_TOKEN=…` (secret) | |
| B6 | Wait for DNS propagation + cert **Active** in dashboard | Owner |

Do **not** delete `*.workers.dev` route in this phase.

### Phase C — Verify (before marketing flip)

```bash
# Against new API host
node scripts/live-probes.mjs https://api.ukcompanyintelligence.com --strict

# Against site host (HTML + same API paths)
node scripts/live-probes.mjs https://ukcompanyintelligence.com --strict
```

Spot checks:

1. `13508008` → `severe` / never Low·Proceed  
2. `00445790` → assessed  
3. `/openapi.json` `servers[0].url` is api origin  
4. `/sitemap.xml` absolute `https://ukcompanyintelligence.com/...`  
5. `/robots.txt` Sitemap line absolute  
6. Cache API: repeat risk call; observe lower CH upstream pressure via `/metrics.upstream` (best-effort)  
7. WA beacon present in HTML view-source when token set  

### Phase D — Soft cutover (docs + agents)

1. Update README / GOVERNANCE / MCP defaults to api + site origins.  
2. Keep workers.dev in OpenAPI `servers` as `"Legacy workers.dev (fallback)"` for ≥14 days.  
3. Marketing may submit directory listings with final UTM’d URLs.  
4. Search Console: submit sitemap `https://ukcompanyintelligence.com/sitemap.xml`.  

### Phase E — Hard cutover (optional, later)

1. 301 `company-api.ukcompanyintel.workers.dev/*` → brand hosts (path-preserving).  
2. Remove workers.dev from OpenAPI `servers`.  
3. Enable CF rate-limit rule on `api` hostname.  
4. Close “temporary base URL” language in acquisition docs.

---

## 3. DNS record cheat-sheet (Owner)

Exact UI clicks depend on whether the zone is Cloudflare-native:

### If nameservers point at Cloudflare

Use **Workers → company-api → Triggers / Custom domains → Add** for:

- `ukcompanyintelligence.com`
- `www.ukcompanyintelligence.com`
- `api.ukcompanyintelligence.com`

Cloudflare writes the DNS records. Prefer this path.

### If DNS stays at an external registrar (partial)

| Name | Type | Value |
|---|---|---|
| `api` | CNAME | `company-api.ukcompanyintel.workers.dev` *(only if CF documents this for your plan; prefer full zone on CF)* |
| `@` / `www` | per CF custom domain instructions | — |

**Prefer moving the zone to Cloudflare** for Worker custom domains + free certs + rate rules. External CNAME-only setups are fragile for apex.

---

## 4. Redirect matrix

| From | To | When |
|---|---|---|
| `https://www.ukcompanyintelligence.com/*` | `https://ukcompanyintelligence.com/$1` | Phase B/C |
| `https://api.ukcompanyintelligence.com/` (HTML home) | optional stay (same Worker) or 302 → site `/` | Phase D preference |
| `https://company-api.ukcompanyintel.workers.dev/*` | site or api host by path class | Phase E only |
| HTTP | HTTPS | CF always |

Path class for Phase E (if splitting redirects):

- `/v1/*`, `/openapi.json`, `/llms.txt`, `/metrics`, `/status` → `api.`  
- `/`, `/use-cases/*`, `/guides/*`, `/compare/*`, `/sitemap.xml`, `/robots.txt`, `/app.js` → site apex  

Until Phase E, serving everything on both hosts is correct.

---

## 5. Environment variables

| Name | Example | Purpose |
|---|---|---|
| `PUBLIC_SITE_ORIGIN` | `https://ukcompanyintelligence.com` | Absolute sitemap/canonicals/robots |
| `PUBLIC_API_ORIGIN` | `https://api.ukcompanyintelligence.com` | OpenAPI servers + agent base |
| `CF_WEB_ANALYTICS_TOKEN` | *(secret)* | Cookieless visitors on HTML |
| `CH_API_KEY` | *(existing secret)* | Unchanged |

Unset → keep today’s workers.dev behaviour (safe pre-DNS).

Implementation: `src/lib/public-origin.ts` + wiring in router/OpenAPI/landers.

---

## 6. Prerequisites completable **before** DNS propagation

### Engineering (no Owner DNS)

- [x] Cutover plan (this file)
- [x] Public-origin helper + absolute sitemap/OpenAPI dual servers (this PR; merge before DNS)
- [x] Rate-limit rule paste in `engineering/RATE_LIMIT_DESIGN.md`
- [x] Deploy runbook cutover section + wrangler var notes
- [ ] Merge analytics PR #13 (beacon + `/metrics` v2) if not already on `main`
- [ ] Deploy current `main` to workers.dev so cutover is a **hostname attach**, not a code surprise
- [ ] Dry-run probes command strings for both new hosts (will fail until DNS — expected)
- [ ] Host-rewrite checklist for README / MCP / acquisition (Phase D — `engineering/DOMAIN_CUTOVER_HOST_REWRITE.md`)

### Marketing

- [ ] Final UTM examples on `ukcompanyintelligence.com` / `api.` (docs only)
- [ ] Directory listing paste packs with final URLs (hold submit until Phase D)
- [ ] Homepage/ICP copy: brand host in hero secondary links (after Eng env flip)

### Quality

- [ ] Cutover probe sheet (api + site hosts)
- [ ] Honesty crawl of landers after absolute URL flip
- [ ] Strike-off live sample note on first post-cutover promote

### Owner (can start in parallel; finish unlocks Phase B)

- [ ] Registrar: confirm control of `ukcompanyintelligence.com`
- [ ] Add zone to Cloudflare account that owns Worker `company-api`
- [ ] Create Web Analytics site for apex; give Eng token
- [ ] Decide Search Console verify method (DNS TXT recommended)
- [ ] Approve Phase E workers.dev 301 timing (≥14 days after soft cutover recommended)

---

## 7. Explicit non-goals

- Payments / x402 / pricing enablement  
- Renaming Worker `company-api`  
- Touching `wild-glade-df70`  
- Auto-deploy from GitHub  
- Claiming `ukcompanyintel.co.uk`  

---

## 8. Success criteria

1. `api.ukcompanyintelligence.com/v1/company/risk?number=13508008` → severe.  
2. `ukcompanyintelligence.com/sitemap.xml` absolute URLs; GSC accepts sitemap.  
3. Cache API no longer a pure no-op (custom host).  
4. WA shows pageviews on apex.  
5. workers.dev still works until Phase E.  
6. No payment/affiliation honesty regressions.

---

## 9. Rollback

1. Remove or disable custom domain routes in CF (Worker still on workers.dev).  
2. Unset `PUBLIC_*` vars → docs fall back to workers.dev.  
3. Do not delete the zone in panic — leave DNS, detach Worker routes only.
