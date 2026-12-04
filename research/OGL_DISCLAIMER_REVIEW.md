# Legal disclaimer review vs Open Government Licence v3.0

**Dept:** Research · **Backlog:** T078 · **Auto:** Yes (review note; not legal advice)  
**Date:** 4 December 2026 (Europe/London)

## OGL v3.0 requirements (practical)

Under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/), users may copy, publish, distribute and adapt public sector information when they:

1. Acknowledge the source
2. Include a link to the OGL where practical
3. Do **not** suggest official status or endorsement by the Information Provider

Excludes personal data and rights third parties own (e.g. some trademarks).

## UKCI current wording (inventory)

| Surface | Attribution | Non-endorsement | Not credit/advice | Notes |
|---|---|---|---|---|
| API `disclaimer` (`src/routes/v1.ts`) | OGL v3.0 named | “Not affiliated with Companies House” | Not credit/solvency/advice | Good |
| Homepage footer | OGL + NTA link | Not affiliated | Not credit assessment / advice | Good |
| Landers footer | OGL named | Not affiliated | Not credit / advice | Good |
| `/llms.txt` | OGL named | Not affiliated | Not covered list | Good |
| OpenAPI `info` | OGL named | Not affiliated | Free / no payment | Good |
| README | OGL named | Not affiliated | Explicit | Good |

## Gaps / recommendations

1. **Keep NTA link** on human HTML footers (homepage already links); landers could optionally add the same URL (nice-to-have).
2. **Personal data:** PSC/officer names are public register data; product copy must not claim “KYC complete” or “identity verified” (ownership spike plan already notes this).
3. **Adaptation:** Derived verdicts/flags are our processing; attribution still required for the underlying register facts — keep disclaimer on every intelligence JSON body.
4. **No Crown copyright misuse:** never use CH logos or imply official API partnership.

## Verdict

Current disclaimers are **aligned with OGL attribution + non-endorsement norms** for a register-derived signal API. This note is **not** solicitor advice; escalate to Owner counsel before paid SKUs, white-label, or claims beyond register/filing compliance.

## Follow-ups (Auto-safe)

- Optional: add OGL URL to lander footers for parity with homepage
- Keep honesty lint blocking affiliation / credit-score overclaims
