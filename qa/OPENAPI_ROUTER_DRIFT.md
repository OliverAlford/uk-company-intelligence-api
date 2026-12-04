# OpenAPI ↔ router drift (fail closed)

**Dept:** QA · **Backlog:** T049 · **Auto:** Yes

## Gate

`tests/http.test.ts` → **“OpenAPI matches the router”**:

- Every public router path ∈ OpenAPI `paths`
- Every OpenAPI path ∈ router
- Exclusions intentional: `/app.js`, `/openapi` alias, `/robots.txt`

## Fail closed

CI **Test** job fails the PR if either direction drifts. Do not weaken the test to skip new routes — add OpenAPI (and CHANGES.md) in the same PR.

## Related

- Changelog discipline (`npm run changelog-check`) when contract surfaces change
- Dead-route audit: `engineering/TS_DEAD_ROUTE_AUDIT.md`
