# Programmatic SEO — Engineering implementation

**Updated:** 4 December 2026 (Europe/London)  
**Product CTA (all pages):** live demo / curl of `GET /v1/company/risk`  
**Template chrome:** `marketing/build/PAGE_TEMPLATE.md` + `render-contract.md`

## What to build

A **data-driven page generator** inside the Worker (or build step) that turns inventory JSON into static HTML routes.

### Source files

| File | Role |
|---|---|
| `top-100-terms.json` | Ranked search terms (traffic × commercial) |
| `templates.json` | Programmatic templates (`TPL-*`) |
| `page-inventory.json` | Concrete pages to ship (sorted by `priority_score`) |
| This doc | Implementation rules + waves |

## System design (required)

```
page-inventory.json ──► validate(render-contract)
                      ──► renderMarketingPage(page)
                      ──► STATIC_ROUTES[path] = html
                      ──► sitemap.xml (ready only)
```

1. **Do not hand-author 95 HTML files.** Implement one renderer.
2. Import JSON at bundle time (Wrangler). No runtime fetch of inventory.
3. `status: "ready"` → ship. `needs_copy_pass` → exclude from sitemap until Marketing flips status (`/directors/network` is roadmap-honest).
4. Path uniqueness enforced in CI test.
5. Every page includes OGL + not affiliated + not financial advice.

## Template → page_type mapping

| Template ID | page_type | Path shape |
|---|---|---|
| TPL-SIGNAL | status_signal | `/{signal}-check` |
| TPL-COMPARE | comparison | `/vs/{slug}` or `/companies-house-api-alternative` |
| TPL-EDU | guide | `/guides/{slug}` |
| TPL-INDUSTRY | industry | `/industry/{sector}` |
| TPL-DD | use_case | `/due-diligence/{use_case}` |
| TPL-DIRECTORS | landing | `/directors/{topic}` |
| TPL-BI | product / landing | hub product URLs |

### Template-specific rules

**TPL-SIGNAL**  
- Require `flag_codes[]` when flags exist.  
- Copy must not invent flags not produced by `assess()`.

**TPL-COMPARE**  
- Require `competitor` + `comparison_rows` (add defaults in renderer if missing: Verdict / Credit / Self-serve / Agent tool).  
- Never claim UKCI is a CRA.

**TPL-INDUSTRY**  
- Always include: “Does not check sector licences.”  
- Same national Companies House data — no fake vertical databases.

**TPL-DIRECTORS**  
- Render `coverage_honesty` in a callout.  
- `/directors/network` stays out of sitemap until network endpoint is live.

**TPL-EDU**  
- Demo still required.  
- Link to nearest commercial LP from inventory `related` (renderer can attach top same-theme landing).

## Build waves (by opportunity)

### Wave 1 — ship first (top opportunity_score)

Build the first **20** paths in `page-inventory.json` → `build_first_20`  
Also ensure these cores exist even if slightly lower: `/uk-company-risk-api`, `/kyb-api`.

Spec detail: `specs/WAVE-1.md`

### Wave 2 — programmatic industries

All `/industry/*` pages from inventory (single template loop).

### Wave 3 — directors + due-diligence hubs

All `/directors/*` (except network until live) and `/due-diligence/*`.

### Wave 4 — remaining guides + comparisons

Leftover `/guides/*` and `/vs/*`.

## Tests Engineering must add

1. Every `status=ready` path returns 200 and contains its `h1`.  
2. No duplicate paths in inventory.  
3. Industry pages contain licence disclaimer string.  
4. Comparison pages contain “not a credit score” / equivalent.  
5. `/directors/network` is not in sitemap while `needs_copy_pass`.  
6. Homepage links to `/company-check` and `/uk-company-risk-api`.

## Out of scope

- DNS / custom domain (CEO)  
- x402 / pricing claims  
- New scoring logic  
- Scraping competitor sites for content  

## Acceptance (programmatic system)

- [ ] Renderer merges inventory → routes without per-page TS files  
- [ ] Wave 1 paths live + sitemap  
- [ ] `npm test` + typecheck green  
- [ ] Spot-check demos on 5 Wave-1 pages (`00445790`, `13508008`)
