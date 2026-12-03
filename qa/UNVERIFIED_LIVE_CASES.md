# Known unverified live cases (from handover)

**Department:** QA · **Date:** 3 December 2026 (Europe/London)  
**Source:** `HANDOVER.md` “Not verified anywhere”

| Case | Risk if wrong | Mitigation |
|---|---|---|
| Live struck-off / strike-off-notice company behaviour | False Low/Proceed | `qa/STRIKE_OFF_VERIFICATION.md` pack |
| Real Companies House rate limiting | Empty data / wrong UX | Existing mock 429 tests; watch prod logs |
| Cache API on custom domain | Stale/miss unexpected | Deferred until Owner domain; document workers.dev limitation |
| Any payment flow | False “works” claim | Honest 404; payment E2E only after Owner unlock |

Update this file when a case moves to Verified live with date + evidence link (PR or probe log path).
