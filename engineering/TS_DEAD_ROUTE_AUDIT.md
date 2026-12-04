# TypeScript strictness / dead route audit

**Dept:** Engineering · **Backlog:** T091 · **Auto:** Yes

## TypeScript

`tsconfig.json` now enforces:

- `strict: true`
- `noImplicitAny: true`
- `noUnusedLocals: true`
- `noUnusedParameters: true`

`npm run typecheck` must stay green on every PR.

## Dead / undocumentated routes

Source of truth is the bidirectional test in `tests/http.test.ts` → “OpenAPI matches the router”:

- Every `COMPANY_ROUTES` / `LIST_ROUTES` / public `STATIC_ROUTES` path must appear in `OPENAPI_SPEC.paths`
- Every OpenAPI path must exist on the router
- `/company/{number}` is the documented form of `/company/:number`

Excluded from OpenAPI (intentional): `/app.js`, `/openapi` (alias of `/openapi.json`), `/robots.txt`.

## Legacy vs product

| Surface | Status |
|---|---|
| `/v1/company/risk`, `/v1/company/changes` | Product wedge |
| `/health`, `/decision`, `/report`, batch | Legacy/compat — keep until agents migrate |
| `/summary`, `/filings`, `/psc`, … | Evidence slices — not dead; demoted in llms |

No routes removed in this audit; removals need CHANGES.md + deprecation notice.
