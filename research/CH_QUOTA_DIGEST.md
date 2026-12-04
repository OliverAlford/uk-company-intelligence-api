# Companies House API quota digest

**Department:** Research · **Date:** 3 December 2026 (Europe/London)  
**Purpose:** Inform rate-limit design (Engineering) — not a substitute for CH’s current docs

## Working assumptions (verify on CH developer site before launch claims)

- Shared API key across all public callers is a **business risk**  
- UKCI already caps batches (20), concurrency, and per-request upstream budgets  
- Cache API does not help on `*.workers.dev`

## Product implications

1. Prefer endpoints that reuse `assess()` with minimal CH calls (risk/changes already 2–4)  
2. Per-client limits after domain/auth  
3. `/metrics` path volume is an early abuse signal (isolate-local only)

## Owner-facing

If public traffic grows before auth, expect 429 passthrough to callers — correct behaviour, poor UX. Domain + rate rules are the unlock.
