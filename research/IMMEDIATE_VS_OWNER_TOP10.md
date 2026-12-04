# Top-10 actions — immediate vs Owner

**Date:** 4 December 2026 (Europe/London)  
**Source:** [`EXEC_BRIEFING_POST_API_BIND.md`](./EXEC_BRIEFING_POST_API_BIND.md)

| # | Action | Execute now? | Why |
|---|---|---|---|
| 1 | Merge #25 + deploy | **No — Owner** | Merge/deploy |
| 2 | Probes on api. (non-strict until deploy) | **Yes — Auto** | Public URL; `--strict` after #1 |
| 3 | Attach apex (+ www) | **No — Owner** | Custom domain §3 |
| 4 | WA site + secret | **No — Owner** | Credentials |
| 5 | Search Console verify | **No — Owner** | Google account |
| 6 | Acquisition drafts → api. UTMs | **Yes — Auto** | Already largely done; keep fresh |
| 7 | SEO landers from gaps | **Yes — Auto** | First-10 shipped; expand |
| 8 | SERP spot-check (manual) | **Yes — Auto** | Full GSC loop waits on #5 |
| 9 | Allow auto-merge + token | **No — Owner** | Repo settings / credential |
| 10 | Honesty/CI green; defer x402 | **Yes — Auto** | Product quality; payments stay §3 |

**Immediate set:** #2, #6, #7, #8, #10  
**Owner set:** #1, #3, #4, #5, #9  
