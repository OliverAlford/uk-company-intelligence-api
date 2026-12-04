# Upstream Companies House error mapping

**Dept:** QA · **Backlog:** T050 · **Auto:** Yes

## Mapping (contract)

| CH / client condition | HTTP to caller | Notes |
|---|---|---|
| 429 | 429 + `Retry-After` | Never empty success |
| 5xx on profile | 502 | |
| 5xx on filings (required route) | 502 | `/filings` |
| 5xx on filings (risk) | 200 with `coverage.not_checked` includes filing_history | Not a silent pass |
| 401/403 | 502 `upstream_unavailable` | No “API key” wording |
| Timeout | 504 `upstream_timeout` | AbortSignal on every CH fetch |
| Budget exceeded | 503 path | Subrequest budget |

## Automated coverage

- `tests/http.test.ts` — “upstream failures are errors, not empty data”
- `tests/chaos-429.test.ts` — burst 429 on risk/bulk/compare

## Rule

Missing or failed upstream data is **never** a pass. Prefer hard errors or explicit `not_checked` over empty lists.
