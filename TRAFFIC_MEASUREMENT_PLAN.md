# Traffic measurement plan

**Department:** CEO + Marketing + Engineering + Research  
**Date:** 3 December 2026 (Europe/London) · **Updated:** 4 December 2026 — P1 traffic visibility execution  
**Objective:** Measure visitors, sources, popular pages, and conversions with the **smallest** reliable stack  
**Autonomy:** Plan and in-Worker counters = auto. Binding a third-party token / CF dashboard property may need Owner once.  
**Implementation SoT:** [`ANALYTICS.md`](./ANALYTICS.md) · Eng×Mkt ops: [`marketing/TRAFFIC_VISIBILITY.md`](./marketing/TRAFFIC_VISIBILITY.md)

### Execution status (4 Dec 2026)

| Layer | Status |
|---|---|
| `/metrics` v2 (pages, referrers, UTMs, conversions) | **Coded** — merge + Owner deploy to go live |
| Cloudflare Web Analytics beacon | **Coded** (inject when `CF_WEB_ANALYTICS_TOKEN` set) — Owner creates token |
| Workers Observability | **On** in `wrangler.toml` |
| Marketing UTM + listing templates | **Documented** (`UTM_CONVENTIONS`, `ACQUISITION_LISTINGS`, `TRAFFIC_VISIBILITY`) |
| Search Console | **Deferred** (Owner domain) — use `search:*` referrers until then |

---

## 1. What is currently installed

| Capability | Status (live `company-api` on `*.workers.dev`) | Notes |
|---|---|---|
| Third-party web analytics (GA, Plausible, Umami, etc.) | **Not installed** | Homepage CSP is `script-src 'self'` — blocks remote tags |
| Cloudflare Web Analytics beacon | **Not installed** | No insights script on HTML pages |
| Cloudflare Workers Observability | **On** (`wrangler.toml` `[observability] enabled = true`) | Logs/request telemetry in CF dashboard — ops, not marketing funnels |
| Cloudflare Worker request metrics | **Available in CF dashboard** | Aggregate requests/errors/CPU — no referrer, no page titles, no unique visitors |
| In-Worker `/metrics` route counters | **Not live yet** | Implemented on Wave 1 follow-up PR (#9): per-isolate memory counts of pathnames only; production still 404s `/metrics` |
| Conversion pixels / event SDKs | **None** | Demo uses `/app.js` only; no event pipeline |
| Search Console / Analytics property | **None** | Blocked on domain finalisation (Owner) |

**Bottom line:** Today we can see **coarse Worker traffic** in Cloudflare. We cannot yet reliably answer “who visited, from where, which pages, did they convert?”

---

## 2. What traffic sources are measurable (now vs after stack)

| Source | Measurable now? | How |
|---|---|---|
| Total HTTP hits to Worker | Yes (coarse) | Cloudflare Workers analytics / observability |
| API vs HTML split | Partial after `/metrics` deploy | Path counters: `/`, `/v1/company/risk`, `/llms.txt`, landers |
| Referrers / campaigns (Google, HN, directories) | **No** | Need Web Analytics or log `Referer` (privacy-sensitive) |
| Unique visitors / sessions | **No** | Need privacy-friendly WA (or Owner-approved store) |
| Geographic / device | Partial in CF | CF network analytics — not product KPIs |
| Agent / bot traffic (`/llms.txt`, `/openapi.json`) | Partial after `/metrics` | Path hits; User-Agent only if we add hashed/aggregated logging later |
| Organic search queries | **No** until custom domain + Search Console | Owner DNS |
| Directory listing referrals | **No** until WA + UTM discipline | Marketing can still tag draft URLs with `?utm_source=` for later |

---

## 3. KPIs to monitor

Aligned to autonomous objectives: traffic, growth, quality, revenue potential.

### Traffic
| KPI | Definition | Cadence |
|---|---|---|
| HTML visitors | Unique visitors to `/` + landers | Weekly |
| Top pages | Pageviews by path | Weekly |
| Agent doc hits | `/llms.txt` + `/openapi.json` requests | Weekly |
| Referrer mix | Share by source (direct / referral / campaign) | Weekly |

### Growth / conversion
| KPI | Definition | Cadence |
|---|---|---|
| **Primary conversion** | Successful `GET /v1/company/risk` (HTTP 200) | Daily / weekly |
| **Repeat-use conversion** | Successful `GET /v1/company/changes` (HTTP 200) | Weekly (after deploy) |
| Demo activation | Homepage demo completed (client event or proxy: risk calls with Referer = site) | Weekly |
| Docs → API | Ratio: risk calls / (llms + openapi hits) | Weekly |

### Quality (instrumentation health)
| KPI | Definition |
|---|---|
| `/metrics` availability | Endpoint 200 after Wave 1 deploy |
| Analytics script errors | 0 CSP / beacon failures |
| Honesty | No analytics vendor claims that imply selling PII |

### Revenue potential (deferred monetisation)
| KPI | Definition |
|---|---|
| Paid conversions | **Deferred** until Owner enables payments |
| Free usage intensity | risk + changes volume trend (proxy for willingness to pay) |

---

## 4. Recommended simplest stack

**Principle:** One privacy-friendly visitor layer + one API usage layer. No Google Analytics. No cookie banners if we stay cookieless.

### Tier A — ship without Owner (Engineering, this cycle)

1. **Deploy Wave 1 `/metrics`** (already in PR #9)  
   - Path-only, per-isolate counters  
   - Use for **popular API/HTML routes** (directional, not unique visitors)  
   - Probe `/metrics` in Quality suite after deploy  

2. **Keep Cloudflare Workers Observability**  
   - Incident / error rate only  

3. **Marketing UTM convention** (docs only until WA live)  
   - `utm_source`, `utm_medium`, `utm_campaign` on listing draft links  

### Tier B — simplest real visitor stack (needs Owner ~5 minutes in CF)

**Cloudflare Web Analytics** (free, cookieless):

| Need | Why this over Plausible/Umami/GA |
|---|---|
| Visitors + pageviews | Built-in |
| Referrers / sources | Built-in |
| Top pages | Built-in |
| No new vendor | Same Cloudflare account |
| CSP | Allow `static.cloudflareinsights.com` once; keep `script-src` tight |
| Domain | Works best with a site token; **custom domain preferred** but can start when Owner creates the WA site in dashboard |

**Engineering follow-up after Owner pastes site token (secret-ish config, not CH key):**

- Add beacon to `home.ts` + landers only (not JSON API responses)  
- Extend CSP accordingly  
- Do **not** send company numbers to analytics  

### Tier C — defer

| Idea | Why defer |
|---|---|
| Google Analytics / ads pixels | Cookies, complexity, poor fit for agent API |
| Self-hosted Umami/Plausible | Extra OpEx |
| Durable Analytics Engine / D1 clickhouse | Useful later for billing-grade metering — not needed for v1 traffic |
| Search Console | Wait for Owner domain |

### How Tier A+B covers the four asks

| Ask | Source of truth |
|---|---|
| Visitors | Cloudflare Web Analytics |
| Traffic sources | Cloudflare Web Analytics (+ UTM) |
| Popular pages | WA pageviews + `/metrics` paths |
| Conversions | `/metrics` (or logs) counts of `/v1/company/risk` and `/v1/company/changes`; optional demo event later |

---

## 5. Conversion definition (product-specific)

For UKCI, a “conversion” is **not** a newsletter signup. Use:

1. **P1:** HTTP 200 on `/v1/company/risk`  
2. **P2:** HTTP 200 on `/v1/company/changes`  
3. **P3 (optional later):** Explicit `demo_complete` client event when homepage verdict renders  

Do not count `/search` alone as conversion (discovery, not decision).

---

## 6. Immediate actions

| # | Action | Owner | Gate |
|---|---|---|---|
| 1 | Merge/deploy Wave 1 so `/metrics` is live | CEO / Eng | None (deploy path) |
| 2 | Add `/metrics` to Quality probes | Quality | None |
| 3 | Owner: create Cloudflare Web Analytics site + token | Owner | Dashboard access |
| 4 | Eng: install WA beacon + CSP allowlist on HTML only | Engineering | Needs token from #3 |
| 5 | Marketing: UTM template in `ACQUISITION_LISTINGS.md` | Marketing | None |
| 6 | CEO: review WA + `/metrics` every Monday KPI lock | CEO | None |

---

## 7. What we will not do

- No scraping Companies House volumes as “our traffic”  
- No storing raw IPs, full URLs with `number=`, or company numbers in analytics  
- No claiming “X users” publicly from per-isolate `/metrics` alone  
- No payment conversion tracking until payments exist  

---

## 8. Success criteria for this plan

- After Wave 1 deploy: popular routes visible via `/metrics`  
- After WA token: weekly visitors, sources, and top pages in one CF dashboard  
- KPI board cites these numbers every Monday without a new SaaS bill  
