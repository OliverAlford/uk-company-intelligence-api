# Engineering build pack

**Updated:** 3 December 2026 (Europe/London)  
**Purpose:** Ship SEO pages from data files. Do not wait for 50 individual prose specs.

## Build order

1. Implement LP-001 from `marketing/specs/LP-001-uk-company-risk-api.md` (already Ready).
2. Implement shared landing renderer from `PAGE_TEMPLATE.md`.
3. Generate pages from `landing-pages-021-070.json` (this pack).
4. Generate content/gap/backlink pages from the sibling JSON files.
5. Register every live path in `STATIC_ROUTES`, `/sitemap.xml`, and homepage related links.

## Files in this folder

| File | What Engineering builds |
|---|---|
| `PAGE_TEMPLATE.md` | Shared HTML modules + SEO rules |
| `landing-pages-021-070.json` | Next 50 SEO landing pages |
| `content-opportunities.json` | Guide / explainer pages |
| `competitor-gaps.json` | Gap pages competitors under-serve |
| `backlink-assets.json` | Linkable assets for outreach |
| `render-contract.md` | Required JSON fields → HTML |

## Hard rules

- CTA on every page: live demo of `GET /v1/company/risk` (reuse `/app.js`).
- Footer always: OGL v3.0, not affiliated with Companies House, not financial advice.
- Never claim credit scores, accounts figures, networks, CCJs, sanctions, or x402 unless product status in JSON says `live`.
- `coverage_claims` in JSON is the only allowed “what we check” copy source.
- Path must match `path` exactly; no trailing slash variants.

## Suggested code shape

```ts
// src/pages/marketing-page.ts
export function renderMarketingPage(page: MarketingPage): string

// src/marketing/registry.ts
import pages from "../../marketing/build/landing-pages-021-070.json"
// merge content-opportunities, competitor-gaps, backlink-assets
```

Load JSON at build/bundle time (Wrangler bundles imports). Do not fetch at runtime.

## Acceptance for the pack

- [ ] Template renders any JSON page to valid HTML
- [ ] All `status: "ready"` pages return 200
- [ ] Sitemap lists every ready page
- [ ] Demo works on a sample of 5 pages
- [ ] Vitest: each ready path is registered and contains its H1
