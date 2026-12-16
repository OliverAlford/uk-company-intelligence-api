# Ranked assets — Engineering implementation

**Updated:** 3 December 2026 (Europe/London)  
**Goal:** Build the highest traffic-potential pages first.  
**Ranking:** Relative `traffic_score` (1–100). Directional — not billed keyword-tool volume.

## Inputs (source of truth)

| Asset | File |
|---|---|
| Top 50 SEO keywords | `top-50-keywords.json` |
| Top 20 landing pages | `top-20-landing-pages.json` |
| Top 10 content pieces | `top-10-content.json` |
| Top 20 backlink opportunities | `top-20-backlinks.json` |
| HTML template | `../build/PAGE_TEMPLATE.md` |
| JSON→HTML contract | `../build/render-contract.md` |

## Build order (do not reshuffle without Marketing)

### Day 0 — plumbing

1. Implement `renderMarketingPage(page)` per `PAGE_TEMPLATE.md`.
2. Load JSON at bundle time; register every `status:"ready"` `path` in `STATIC_ROUTES`.
3. Generate `/sitemap.xml` from ready paths.
4. Reuse `/app.js` demo (IDs `#try-form`, `#q`, samples).

### Day 1 — highest traffic LPs (build these first)

| Order | ID | Path | traffic_score | Spec |
|---|---|---|---|---|
| 1 | T20-11 | `/uk-company-risk-api` | 60 | `../specs/LP-001-uk-company-risk-api.md` **or** JSON T20-11 |
| 2 | T20-01 | `/company-check` | 92 | `specs/T20-01-company-check.md` |
| 3 | T20-02 | `/check-company-number` | 85 | `specs/T20-02-check-company-number.md` |
| 4 | T20-05 | `/companies-house-api-alternative` | 75 | `specs/T20-05-ch-api-alternative.md` |
| 5 | T20-03 | `/vs/endole` | 80 | `specs/T20-03-vs-endole.md` |

Then continue T20-04…T20-20 from JSON (no extra prose required if renderer works).

### Day 2 — top content (traffic bridges)

Render `top-10-content.json` in rank order (C10-01 → C10-10).

### Day 3 — backlink magnets (unlock outreach)

| Order | ID | Path | Spec |
|---|---|---|---|
| 1 | BK-03 | `/flags` | `specs/BK-03-flags.md` |
| 2 | BK-06 | `/samples` | `specs/BK-06-samples.md` |
| 3 | BK-07 | `/methodology` | `specs/BK-07-methodology.md` |
| 4 | BK-01 | `/best-uk-company-data-apis` | already T20-20 |
| 5 | BK-18 | `/llms-full.txt` | `specs/BK-18-llms-full.md` |

Remaining BK-* are outreach tasks once pages exist (`specs/BK-common-*.md`).

## Hard product rules

- CTA always demos `GET /v1/company/risk`.
- Footer: OGL v3.0 + not affiliated + not financial advice.
- No credit / accounts figures / networks / x402 claims.
- Geo/industry pages (if pulled from older packs): no fake local DB claims.

## Acceptance (pack-level)

- [ ] All Day-1 paths return 200 HTML with correct H1 from JSON/spec
- [ ] Demo works on each Day-1 page for `00445790` and `13508008`
- [ ] Sitemap lists every ready ranked path shipped
- [ ] `npm test` + `npm run typecheck` green
- [ ] Homepage links to `/uk-company-risk-api` and `/company-check`
