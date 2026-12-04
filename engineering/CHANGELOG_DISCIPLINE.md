# Changelog discipline (contract PRs)

**Dept:** Engineering · **Backlog:** T059 · **Auto:** Yes

## Rule

If a caller could notice a change in JSON shape, status codes, query params, documented semantics, or agent-facing discovery (`/openapi.json`, `/llms.txt`), update [`CHANGES.md`](../CHANGES.md) in the **same PR**.

## Contract surfaces (trigger a CHANGES.md edit)

| Path | Why |
|---|---|
| `src/routes/**` | HTTP behaviour |
| `src/lib/assess.ts`, `src/lib/changes.ts`, `src/lib/numbers.ts` | Verdict / digest / number semantics |
| `src/openapi.ts` | Published contract |
| `src/pages/llms.ts` | Agent discovery |
| `src/index.ts` | Routing / static discovery |
| Public response field renames/removals | Breaking for agents |

## Do not require CHANGES.md for

- Internal refactors with identical responses
- Tests-only, CI, honesty lint, marketing/research/qa prose
- Design docs under `engineering/`, `qa/`, OS markdown

## Enforcement

- PR template checklist item (human)
- `npm run changelog-check` (and CI on PRs) fails if a contract path changed vs the PR base and `CHANGES.md` did not

## Voice

Prefer business language in `CHANGES.md` (“callers can notice…”). No payment / affiliation / credit-score claims.
