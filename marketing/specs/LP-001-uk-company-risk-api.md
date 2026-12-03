# LP-001 Engineering specification — UK Company Risk API

**Status:** Ready for Engineering  
**Priority:** P0 — build first  
**Marketing owner:** Marketing Director  
**Target ship:** Week of 8 December 2026 (Europe/London)  
**URL path:** `/uk-company-risk-api`  
**Primary keyword:** `uk company risk api`

---

## 1. Goal

Ship the first SEO landing page that converts searchers and AI builders into live calls of `GET /v1/company/risk`.

This page establishes the **reusable landing-page template** for LP-002+.

## 2. Why this page first

1. Matches the live product endpoint (nothing roadmap-blocked).  
2. Highest-priority transactional keyword in the map.  
3. Unblocks homepage internal links and the rest of the backlog.  
4. No CEO payment/pricing decision required.

## 3. Scope

### In scope

- Static HTML page served by the existing Cloudflare Worker
- Reuse homepage CSS patterns and `/app.js` demo behaviour
- SEO tags, canonical, Open Graph basics, FAQ JSON-LD
- Internal links to/from `/`
- Sitemap + robots update to include this URL
- Tests that the route exists and returns HTML

### Out of scope

- Payments / x402 / auth
- New API endpoints
- Custom domain / DNS (CEO approval required separately)
- Separate marketing site or CMS
- Blog / guides
- Changing scoring logic in `assess.ts`

## 4. Routing / implementation notes

Follow existing patterns in:

- `src/index.ts` — `STATIC_ROUTES`
- `src/pages/home.ts` — HTML template style
- `src/pages/app-js.ts` — demo script (reuse; do not fork unless required)

**Recommended approach**

1. Add `src/pages/uk-company-risk-api.ts` exporting `UK_COMPANY_RISK_API_HTML`.  
2. Register in `STATIC_ROUTES`:

```ts
"/uk-company-risk-api": () => text(UK_COMPANY_RISK_API_HTML, "text/html; charset=utf-8", 300),
```

3. Allow `HEAD` the same way other static pages do.  
4. Prefer reusing `/app.js` from the homepage if IDs match; if IDs collide, either:
   - share the same element IDs as homepage demo section, or
   - extend `/app.js` to initialise any page that contains `#try-form`.

**Do not** put this HTML behind Companies House calls. Static only.

### robots.txt / sitemap

Update `/robots.txt` to:

```
User-agent: *
Allow: /

Sitemap: https://company-api.ukcompanyintel.workers.dev/sitemap.xml
```

Add `/sitemap.xml` static route listing at minimum:

- `/`
- `/uk-company-risk-api`
- `/openapi.json`
- `/llms.txt`

Use absolute URLs on the current public host until a custom domain is confirmed. When domain changes, update sitemap host in one place.

## 5. SEO specification

| Field | Exact value |
|---|---|
| Path | `/uk-company-risk-api` |
| `<title>` | `UK Company Risk API: counterparty verdicts for agents \| UK Company Intelligence` |
| Meta description | `Call a UK company risk API that returns concern, action, and evidence-linked flags from Companies House. Built for AI agents. Free during beta.` |
| H1 | `UK Company Risk API` |
| Canonical | `https://company-api.ukcompanyintel.workers.dev/uk-company-risk-api` (swap host when custom domain is live) |
| Robots | `index,follow` |
| OG title | Same as `<title>` |
| OG description | Same as meta description |
| OG type | `website` |

### Secondary keywords to appear naturally (not stuffed)

- uk counterparty risk api  
- uk company intelligence api  
- uk company red flags api  
- companies house risk scoring api  
- honest company risk api  

### JSON-LD (required)

Emit `SoftwareApplication` + `FAQPage` as one or two `<script type="application/ld+json">` blocks.

**SoftwareApplication (minimum):**

- `name`: UK Company Intelligence — Company Risk API  
- `applicationCategory`: BusinessApplication  
- `operatingSystem`: Any  
- `offers`: price `0`, `priceCurrency` `GBP`, description `Free during beta`  
- `url`: canonical page URL  

**FAQPage:** use the five Q&As in section 8.

## 6. Page modules (in order)

Use the homepage visual language (CSS variables / classes from `home.ts`). Do not invent a new design system.

| # | Module | Required content |
|---|---|---|
| A | Nav | Logo → `/`. Links: Try it (`#try`), API (`#api`), How it decides (`#verdict`), OpenAPI, llms.txt. Add active or text link “Risk API”. |
| B | Hero | H1 + subcopy (section 7) + primary CTA “Try a company” → `#try` + secondary CTA “View OpenAPI” → `/openapi.json`. Chips: `No API key`, `Free during beta`, `JSON + OpenAPI 3.1`, `Companies House data, OGL v3.0`. |
| C | Live demo | Same behaviour as homepage `#try` (name or number → search or risk). Samples: Tesco `00445790`, Google UK `03977902`, Global Airlines `13508008`, dissolved `06481087`. |
| D | What you get | Bullet list of verdict fields: `concern`, `action`, `flags[]` with evidence, `compliance`, `coverage`, `sources`. |
| E | What you do not get | Explicit non-claims (section 7). |
| F | Call it | curl example + trimmed JSON for `13508008` (reuse homepage example). |
| G | Agent tool | Exact `uk_company_risk` tool definition used on homepage. |
| H | How the verdict works | Concern table (low / elevated / high / severe / not_trading). |
| I | FAQ | Five questions (section 8). |
| J | Related | Links to `/`, `/llms.txt`, `/openapi.json`, and placeholder text “More guides coming” (do not link unfinished LPs). |
| K | Footer | OGL v3.0 + not affiliated + not financial advice + free during beta / no payment protocol yet. |

## 7. Locked copy

### Hero subcopy

> One GET request turns a UK company number into a counterparty risk verdict: concern level, recommended action, flags linked to the Companies House field or filing they came from, and an honest list of what was not checked. Built for AI agents and automated workflows.

### What you get (bullets)

- `verdict.concern` and `verdict.action` your agent can branch on  
- Evidence-linked `flags` (source field or filing, date where available)  
- Filing-compliance score when the company is active; `null` when not assessed  
- Explicit `coverage` so missing data is never treated as a pass  
- Public Companies House source links to verify every fact  

### What you do not get (bullets)

- A credit score, credit limit, or solvency opinion  
- Parsed accounts figures (turnover, net assets) — roadmap, not live  
- Director or ownership networks across other companies — roadmap, not live  
- CCJs, sanctions, or adverse media  
- Financial, legal, or regulated advice  
- Any affiliation with Companies House  

### curl (exact)

```bash
curl "https://company-api.ukcompanyintel.workers.dev/v1/company/risk?number=13508008"
```

## 8. FAQ (copy + JSON-LD)

1. **What does the UK Company Risk API return?**  
   A decision-ready verdict for a UK company: `concern`, `action`, evidence-linked flags, compliance fields, coverage of what was checked, and source URLs on Companies House.

2. **Is this the official Companies House API?**  
   No. UK Company Intelligence derives signals from Companies House public data under the Open Government Licence v3.0. It is not affiliated with Companies House.

3. **Do I need an API key?**  
   Not during beta. All endpoints are currently free and unauthenticated. No payment protocol is implemented yet.

4. **Will a company in liquidation ever show as low risk?**  
   No. A company that is not active on the register is never rated Low risk or Proceed. Its compliance score is `null` (not assessed) and the verdict explains why.

5. **What is not covered?**  
   Credit scores, accounts figures, cross-company director/PSC networks, CCJs, sanctions, and adverse media are not covered. The `coverage` object states gaps explicitly.

## 9. Homepage changes (required with LP-001)

In `src/pages/home.ts` nav and/or “Call it” section, add a visible link:

- Anchor text: `UK Company Risk API`  
- Href: `/uk-company-risk-api`

Optional but preferred: one sentence under the hero chips or endpoints table pointing to LP-001 as the dedicated product page.

## 10. Acceptance criteria

Engineering is done when all of the following pass:

1. `GET /uk-company-risk-api` → `200`, `Content-Type: text/html`, body contains exact H1.  
2. `HEAD /uk-company-risk-api` → `200`.  
3. `<title>` and meta description match section 5 exactly.  
4. Canonical link present.  
5. FAQPage JSON-LD present and parses as JSON.  
6. Demo: submit `00445790` shows concern compatible with low / Proceed path; submit `13508008` shows severe / escalate / null score.  
7. Sample buttons work.  
8. Footer contains OGL attribution + not affiliated + not financial advice.  
9. Page does **not** claim payments, credit scores, or accounts figures as available.  
10. `/sitemap.xml` lists `/uk-company-risk-api`.  
11. Homepage links to `/uk-company-risk-api`.  
12. `npm test` and `npm run typecheck` pass.  
13. Unknown paths still return JSON 404 (no regression).

## 11. Test plan for Engineering

Add/extend Vitest coverage (mock CH already exists):

- Static route `/uk-company-risk-api` returns 200 HTML  
- HTML includes `UK Company Risk API` and `/v1/company/risk`  
- HTML includes disclaimer strings (`Not affiliated with Companies House`, `not financial advice` / equivalent footer text)  
- `/sitemap.xml` contains the new path  

Manual preview checks (real CH, after deploy/preview):

```bash
B=https://<preview-or-live-host>
curl -sI "$B/uk-company-risk-api" | head
curl -s "$B/uk-company-risk-api" | grep -o '<h1>[^<]*</h1>'
curl -s "$B/sitemap.xml"
```

Then exercise the on-page demo for `00445790` and `13508008`.

## 12. Analytics (minimal)

Until a proper analytics choice exists:

- Ensure demo errors surface in `#message` (already in `/app.js`)  
- Do not block launch on analytics  
- When analytics is added later, events to capture: `demo_submit`, `demo_success`, `copy_curl`, `copy_tool`

## 13. Open questions (do not block LP-001)

| Question | Default if unanswered |
|---|---|
| Custom domain host for canonical/sitemap | Keep `company-api.ukcompanyintel.workers.dev` |
| Share `/app.js` vs page-specific script | Share `/app.js` |
| Add `/pricing` link in nav | No — `/pricing` still 404 JSON until LP-020 |

## 14. Handoff checklist

- [ ] Engineering implements against this spec only  
- [ ] Marketing reviews preview copy before production promote  
- [ ] After live: Marketing submits URL in GSC (when property exists)  
- [ ] Backlog: mark LP-001 `Live`; start LP-002 spec
