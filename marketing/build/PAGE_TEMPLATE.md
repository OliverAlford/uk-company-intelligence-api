# Shared landing page template

Engineering implements this once. All JSON pages in this folder render through it.

## Layout order

1. **Nav** — logo `/`, Try `#try`, OpenAPI, llms.txt, Risk API `/uk-company-risk-api`
2. **Hero** — `h1`, `hero_sub`, primary CTA → `#try`, secondary CTA → `/openapi.json`
3. **Chips** — from `chips[]` (default if empty: No API key / Free during beta / JSON + OpenAPI 3.1 / OGL v3.0)
4. **Demo** — reuse homepage `#try-form` + `/app.js` + sample buttons from `demo_samples[]`
5. **Gets / Does not** — `gets[]` / `does_not[]`
6. **Call it** — curl using `demo_samples[0].number` or `13508008`
7. **Agent tool** — homepage `uk_company_risk` tool block
8. **Verdict table** — include if `modules` contains `verdict_table`
9. **Body sections** — `sections[]` (`heading` + `body_html` or `bullets`)
10. **FAQ** — `faq[]` (+ FAQPage JSON-LD)
11. **Related** — `related_paths[]`
12. **Footer** — standard legal footer

## SEO

- `<title>` = `seo_title`
- meta description = `meta_description`
- canonical = current public origin + `path`
- H1 = `h1` (must equal primary phrase intent; do not invent)
- JSON-LD `SoftwareApplication` when `page_type` is `product|use_case|integration`
- JSON-LD `FAQPage` when `faq.length > 0`
- JSON-LD `WebPage` otherwise

## Page types → extra module

| `page_type` | Extra |
|---|---|
| `product` | Gets/Does not + verdict table |
| `use_case` | Workflow bullets in `sections[0]` |
| `comparison` | Comparison table from `comparison_rows[]` |
| `status_signal` | Flag codes from `flag_codes[]` |
| `integration` | Code snippet from `code_snippet` |
| `geo` | Note: register address search via `/search`; no fake local database claims |
| `industry` | Vertical workflow + demo |
| `guide` | Long `sections[]`; demo still required |
| `linkable` | Dataset/table first; softer CTA |

## Forbidden

- Cards-as-decoration beyond existing home styles
- Claiming live coverage not listed in `coverage_claims`
- Linking to `/pricing` while product payment status is not live
- Generating unique scoring logic per page
