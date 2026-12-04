# Strike-off / Gazette live verification pack

**Department:** QA · **Date:** 3 December 2026 (Europe/London)

## Mock
Fixture `12345678` covers proposal-to-strike-off + gazette compulsory notice.

## Live procedure
1. Pick a public company number with recent Gazette strike-off signal  
2. Call `/v1/company/risk` — must not be Low/Proceed if adverse  
3. Call `/v1/company/changes` — expect strike-off/gazette codes when in window  
4. Optional: `QA_STRIKE_OFF_NUMBER` env for probes later  

Do not commit non-public data. Re-run quarterly.
