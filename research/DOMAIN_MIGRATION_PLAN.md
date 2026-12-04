# Domain migration plan — workers.dev → `ukcompanyintelligence.com`

**Dept:** CEO + Engineering + Marketing + QA · **Date:** 4 December 2026 (Europe/London)  
**Gate:** Owner §3 cutover; agents prepare only  
**From:** `https://company-api.ukcompanyintel.workers.dev`  
**To:** `https://ukcompanyintelligence.com` (humans) + `https://api.ukcompanyintelligence.com` (agents)  
**Index:** [`DOMAIN_CUTOVER.md`](./DOMAIN_CUTOVER.md)

---

## Principles

1. **Paths stay stable** — `/v1/company/risk`, `/use-cases/*`, etc. only the host changes.  
2. **workers.dev remains reachable** as fallback/preview; stop advertising it after cutover.  
3. **Honesty** — no payment, affiliation, or “Cache API live” claims until verified.  
4. **One canonical human host** (apex); `www` and optional defensives 301 in.

## Phases

### Phase 0 — Prep (Auto, now)

| Owner | Task |
|---|---|
| Eng | Host-agnostic routes; dual CTAs; probes accept `--base` |
| Mkt | Draft listings with **planned** brand URLs; keep live base = workers.dev until cutover |
| CEO | Cutover pack + queue; escalate only §3 |
| QA | Preview vs prod matrix; honesty lint green |

### Phase 1 — Domain live (Owner §3)

1. ~~Register primary~~ **`ukcompanyintelligence.com` purchased.** Optional: defensive `.co.uk` / `.uk`.  
2. Cloudflare DNS + custom domains (DNS plan + Cloudflare checklist).  
3. Validate `/status`, risk, changes, landers on `api.` and apex.  
4. Quality Go for “brand host serving production Worker”.

### Phase 2 — Measurement (Owner + Eng)

1. WA site on brand host + beacon token → Eng PR.  
2. Search Console domain property + sitemap (GSC plan).  
3. Update UTM **live** base to brand host.

### Phase 3 — Content & discovery cutover (Eng + Mkt PR)

| Surface | Change |
|---|---|
| `src/openapi.ts` `servers` | `https://api.ukcompanyintelligence.com` |
| `src/pages/llms.ts` | Brand API base |
| Homepage curl examples | Brand API base |
| Sitemap `<loc>` | Absolute brand URLs |
| README / ACQUISITION / UTM | Live base = brand; workers.dev = fallback note |
| Directory drafts | Submit only after Owner says go |

### Phase 4 — Redirects & soft launch

| From | To |
|---|---|
| `www` | 301 → apex |
| Defensive `.uk` / `.com` | 301 → apex |
| Old workers.dev bookmarks | Optional Worker header/link banner “prefer brand host” — no forced break |

Do **not** 301 workers.dev away until brand host is proven ≥7 days (keep dual publish).

### Phase 5 — Acquisition

Owner-approved live submits (RapidAPI, MCP dirs, Show HN, PH) using UTM’d brand URLs per `marketing/UTM_CONVENTIONS.md`.

## Cutover day checklist (Owner + QA)

```text
[ ] dig NS / api / apex OK
[ ] TLS OK on apex + api
[ ] www → 301 apex
[ ] GET /status on api + apex
[ ] GET /v1/company/risk?number=13508008 → severe / escalate
[ ] GET /v1/company/changes?number=13508008&since=2020-01-01
[ ] npm run probes -- --base https://api.ukcompanyintelligence.com --strict
[ ] Sitemap + robots reachable
[ ] WA receiving hits (if token live)
[ ] GSC property verified + sitemap submitted
[ ] Marketing live base updated; listings held until Owner publish OK
```

## Rollback

1. Stop advertising brand host.  
2. Point marketing back to workers.dev.  
3. Leave CF custom domains in place or remove if certs fail — workers.dev still serves.  
4. Do not delete the zone in panic; pause acquisition instead.

## Success criteria (30 days)

| Signal | Target |
|---|---|
| Brand host primary in README / OpenAPI / llms | Done |
| GSC: landers discovered | Trending up |
| Cache API behaviour improved vs workers.dev | Eng confirms via repeat load |
| No honesty incidents | Zero |
| workers.dev not used in new acquisition copy | Done |
