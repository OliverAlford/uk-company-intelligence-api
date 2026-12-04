# UK Company Intelligence — Traffic & Analytics Plan

**Author:** Lead Developer (Engineering)  
**Date:** 3 December 2026 (Europe/London)  
**Audience:** CEO / Marketing / Quality  
**Constraint:** Free or low-cost; privacy-first; fit Cloudflare Worker + agent API  
**Complements:** `TRAFFIC_MEASUREMENT_PLAN.md` (PR #8), Marketing Strategy brief, `GOVERNANCE.md` KPI §6.2–6.5

---

## Verdict

Use a **two-layer stack**:

1. **Visitor layer (HTML):** Cloudflare Web Analytics (free, cookieless) once Owner creates the site token — best after custom domain; usable earlier with a manual beacon on `workers.dev` hostname if needed.  
2. **Product/API layer:** In-Worker `/metrics` path counters (already in PR #9) + Cloudflare Workers observability — no new vendor.

**Do not** install Google Analytics, Meta pixels, or a paid SEO suite until there is a custom domain and material organic traffic. Prefer free Search Console + free Cloudflare WA + spreadsheet for the first two quarters.

---

## 1. Analytics platform (recommendation)

| Option | Cost | Fit | Decision |
|---|---|---|---|
| **Cloudflare Web Analytics** | Free | Same vendor as Worker; cookieless; referrers + top pages; EU-friendly options | **Primary visitor platform** |
| Cloudflare Workers Observability + dashboard metrics | Free (current) | Errors, request volume, CPU — ops not funnels | **Keep** |
| In-Worker `GET /metrics` | Free (code) | Path popularity + API conversion proxy; no PII | **Ship with Wave 1** |
| Plausible / Umami Cloud free tier | Free–€9/mo | Good privacy, extra vendor | **Defer** until WA proves insufficient |
| Google Analytics 4 | Free | Cookies, consent burden, overkill for API product | **Reject for now** |
| Ahrefs / SEMrush | Paid | Keyword difficulty | **Defer**; use Search Console + free keyword tools |
| Cloudflare Analytics Engine / D1 | Free tier exists | Durable event warehouse | **Later** for billing-grade metering |

**Why Cloudflare Web Analytics over Plausible/Umami first:** zero new OpEx, no new account sprawl, Owner already has Cloudflare for `company-api`, and Marketing landers are served from the same Worker.

**Owner gate (credentials/dashboard):** creating the Web Analytics site and giving Engineering the beacon token / site tag. Not a DNS change if starting on the existing hostname; **domain finalisation remains Owner-gated** and unlocks Search Console + automatic CF proxy analytics.

---

## 2. Visitor tracking

### Now (no Owner)

| Signal | Method | Limits |
|---|---|---|
| Total Worker requests | Cloudflare dashboard → Workers → `company-api` | No unique visitors; no page titles |
| Path popularity | Deploy `/metrics` (PR #9) | Per-isolate memory; resets; not cross-colo |
| Errors / 429 / 5xx | Observability logs | Ops |

### Next (Owner ~5 minutes)

1. Cloudflare dashboard → **Web Analytics** → Add site.  
   - Prefer final hostname once DNS exists.  
   - Interim: add `company-api.ukcompanyintel.workers.dev` only if WA accepts it (hostname must match beacon Referer/Origin).  
2. Engineering adds the JS beacon **only** to HTML (`home.ts`, landers) — never to JSON API bodies.  
3. Update CSP from `script-src 'self'` to allow the WA script host (e.g. `static.cloudflareinsights.com`) and required connect endpoints. Keep JSON CSP `default-src 'none'`.  
4. Quality: honesty + CSP regression tests; confirm no company numbers in analytics payloads.

### Explicit non-goals for visitor tracking

- Fingerprinting, session replay, heatmaps  
- Storing company numbers, query strings, or API keys in any analytics tool  
- Cookie banners (avoid by staying cookieless)

---

## 3. Referral tracking

### Convention (Marketing + Engineering — free)

All outbound listing / social / comparison links use:

```text
https://<host>/?utm_source=<source>&utm_medium=<medium>&utm_campaign=<campaign>
https://<host>/use-cases/supplier-vetting?utm_source=awesome-mcp&utm_medium=referral&utm_campaign=directory_2026q4
```

| Param | Values |
|---|---|
| `utm_source` | `google`, `bing`, `hn`, `reddit`, `linkedin`, `awesome-mcp`, `producthunt`, `companystack_compare`, … |
| `utm_medium` | `organic`, `referral`, `social`, `email`, `agent` |
| `utm_campaign` | Short slug: `seo_lander_v1`, `directory_pack`, `weekly_competitor` |

### How referrals are read

| Stage | Tool |
|---|---|
| After WA live | Cloudflare Web Analytics → Referers / UTM (as supported) |
| Before WA | Manual: Marketing logs which URLs were published; Engineering can later add **aggregate** Referer counters (host only, never full URL with company numbers) behind a feature flag |
| Agent discovery | Treat hits to `/llms.txt` and `/openapi.json` as “agent referral” proxies |

### Directory / MCP listings

Hold **live** submits until brand domain (Owner). Drafts in `ACQUISITION_LISTINGS.md` should already include UTM’d URLs so day-one referral attribution works.

---

## 4. Landing page measurements

Host-agnostic landers already exist (10 pages + sitemap on Wave 1 follow-up). Measure each lander as a mini-funnel:

```text
Land (HTML 200) → Engage (scroll/time — WA) → Activate (demo or curl) → Convert (risk/changes 200)
```

| Metric | How to measure (cheap) | Target (directional, post-domain) |
|---|---|---|
| Landers shipped | Count of `/use-cases/*`, `/guides/*`, `/compare/*` in sitemap | 10 now → 20 per Marketing brief |
| Pageviews / lander | Cloudflare WA | Trend up after indexation |
| Bounce / engagement | WA | Improve copy on bottom quartile |
| CTA click → `/#try` | Optional: count navigations; or proxy via risk calls with site Referer | Rising share |
| **Conversion** | HTTP 200 on `/v1/company/risk` (primary) and `/v1/company/changes` (repeat-use) | Weekly scoreboard |
| Demo completion | Homepage `#try` success → optional `demo_complete` client counter later | Track once WA + beacon exist |

**Implementation note:** Do not fire analytics from API JSON routes. Attribution for API conversions = WA session + `/metrics` path counts + (later) aggregate Referer host for HTML only.

### Landing instrumentation checklist (Engineering)

- [ ] Sitemap lists every lander (done in follow-up PR)  
- [ ] Unique `<title>` + meta description per lander (done)  
- [ ] Canonical path (host-agnostic until domain)  
- [ ] Footer honesty + OGL (done)  
- [ ] WA beacon + CSP allowlist (after Owner token)  
- [ ] Optional JSON-LD `SoftwareApplication` / FAQ on top P0 landers (Marketing copy → Eng)  

---

## 5. SEO measurements

### Blocked on Owner domain

| Tool | Cost | When |
|---|---|---|
| **Google Search Console** | Free | After custom domain + DNS (Owner) |
| Bing Webmaster Tools | Free | Same day as GSC |
| Cloudflare DNS/proxy edge analytics | Free with zone | After domain on CF |

Until then: SEO shipping is **supply-side** (pages, sitemap, honesty, OpenAPI/`llms.txt`) measured by Engineering/Quality, not rank.

### Free SEO KPIs (after domain)

| KPI | Source | Cadence |
|---|---|---|
| Indexed pages | GSC Coverage / Sitemap | Weekly |
| Impressions & clicks (P0 keywords) | GSC Performance | Weekly |
| Top queries → landers | GSC | Weekly |
| Average position (P0 set from Marketing Strategy) | GSC | Weekly |
| CTR by page | GSC | Biweekly |
| Core Web Vitals / LCP on HTML | Cloudflare WA / free PageSpeed | Monthly |
| Referring domains | Free GSC “Links” + manual directory log | Monthly |
| Agent discoverability | `/llms.txt` + `/openapi.json` hits via `/metrics` | Weekly |

### Keyword / competitive intel (low-cost)

| Need | Tool | Cost |
|---|---|---|
| Baseline keyword list | Marketing Strategy top 100 (already drafted) | Free |
| Difficulty refresh | GSC reality > paid tools at this stage | Free |
| Competitor pages | Manual + Research weekly delta | Free |
| Paid suite (Ahrefs/SEMrush) | Only if organic > ~1k sessions/week and content cadence needs it | Defer |

### P0 queries to watch in GSC first

From Marketing Strategy: `uk company risk api`, `companies house api alternative`, `ai agent company check uk`, `uk kyb api`, `uk company liquidation check api`, `companies house strike off check`, `companystack alternative`, `free uk company api for developers`.

---

## 6. KPI scoreboard (paste into Monday CEO pack)

```text
Week of: YYYY-MM-DD (Europe/London)
Visitors (WA): ____ unique | ____ pageviews
Top 3 pages: 
Referrers / campaigns: 
Agent docs: llms ____ | openapi ____
Conversions: risk_200 ____ | changes_200 ____
SEO (if domain): impressions ____ | clicks ____ | indexed ____/____ landers
Instrumentation: /metrics live? Y/N | WA beacon live? Y/N | GSC connected? Y/N
```

---

## 7. Phased rollout

| Phase | Work | Gate | Cost |
|---|---|---|---|
| **P0** | Merge/deploy Wave 1 + `/metrics`; probe `/metrics`; UTM convention in listing drafts | None / deploy path | £0 |
| **P1** | Owner creates Cloudflare Web Analytics site; Eng adds beacon + CSP; Quality verifies | Owner dashboard | £0 |
| **P2** | Owner DNS → custom domain; enable GSC + Bing; re-canonical landers | Owner DNS | Domain cost only |
| **P3** | Optional: durable Analytics Engine for billing-grade API metering; Plausible only if WA gaps hurt | CEO lock | Free–low |

---

## 8. Privacy & honesty rules

- No company numbers, CH API keys, or payment headers in any analytics payload.  
- Prefer cookieless WA; if a future tool needs cookies, Marketing + Quality must approve copy and consent.  
- Never claim “enterprise analytics” or sell visitor PII.  
- CSP stays fail-closed on JSON; HTML allowlist is explicit and tested.

---

## 9. Exact asks

| Who | Ask |
|---|---|
| **CEO** | Approve this stack (CF WA + `/metrics` + GSC-after-domain); keep GA off |
| **Owner** | (1) Create CF Web Analytics site / token; (2) confirm domain for GSC |
| **Engineering** | Deploy `/metrics`; implement beacon after token; keep CSP honest |
| **Marketing** | UTM on all outbound links; lander copy tied to P0 keywords |
| **Quality** | Probe `/metrics`; CSP/honesty regression; weekly scoreboard inputs |

---

## Cross-links

- Repo (when merged): `TRAFFIC_MEASUREMENT_PLAN.md` on operating-system PR #8  
- Engineering store note: `/cursor/stores/bc-6987bf79-80af-4898-8f8d-1610dd145aff/internal/traffic-measurement-plan.md` (peer agent summary)  
- Product KPIs: `GOVERNANCE.md` §6  
- SEO landers: Wave 1 follow-up PR #9  
