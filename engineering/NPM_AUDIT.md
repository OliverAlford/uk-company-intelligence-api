# npm audit cleanup (devDependencies)

**Dept:** Engineering · **Backlog:** T093 · **Auto:** Yes

## Status (this PR)

- `npm audit` → **0 vulnerabilities** after:
  - `npm audit fix` (wrangler / miniflare / `ws`)
  - `vitest` upgraded **3.2.7 → 5.1.2** (tests still green)
  - `@types/node` added for demo/MCP Node scripts under typecheck

## Policy

- Production Worker ships no npm runtime deps (Workers bundle from `src/`).
- Keep `npm audit` clean in CI mentally via periodic Auto passes; do not `audit fix --force` without running `npm run ci`.
- Document remaining advisories here if a major bump is deferred.
