# XSS / CSV formula injection guardrails (T051)

**Department:** Quality  
**Updated:** 4 December 2026 (Europe/London)  
**Status:** Keep green on every PR (`npm test` → `tests/http.test.ts`)

## What we enforce

| Surface | Control | Test |
|---|---|---|
| Company HTML pages | `escapeHtml` on register-derived strings | Hostile name on `/company/11111111` is entity-escaped |
| Homepage demo | `app.js` uses `textContent` only; no inline script | Forbids `innerHTML` / `eval` / inline `<script>` |
| CSP | `script-src 'self'` (WA host only when token set) | Security headers test |
| CSV exports | `csvCell` prefixes `=+-@` and tab/CR | `/bulk-csv` + unit cases |

## How to verify

```bash
npm test -- tests/http.test.ts
# or full gate:
npm run ci
```

## Fail closed

If a PR introduces `innerHTML`, inline script in home HTML, or CSV cells starting with spreadsheet formulas from company data, **reject** — do not weaken guards for convenience.
