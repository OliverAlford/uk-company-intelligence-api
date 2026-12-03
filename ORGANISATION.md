# UK Company Intelligence — Organisation

**Owner:** Oliver Alford  
**CEO seat:** UKCI · CEO chat (`bc-748f7af2-afe3-41b3-92c4-2c60134e11b4`)  
**Updated:** 3 December 2026 (Europe/London)  
**Live API:** https://company-api.ukcompanyintel.workers.dev  
**Source of truth:** GitHub `main` (application restored via PR #1 merge `2cae62a`)

## Mission

Build the best UK company intelligence platform available and turn it into a profitable, self-service commercial SaaS — especially for AI agents — with near-zero operating cost.

## Success metric

Recurring paid API usage and revenue. Not lines of code. Not vanity traffic alone.

## Org chart

| Seat | Chat / agent | Responsibilities |
|---|---|---|
| **CEO** | UKCI · CEO | Product strategy, growth strategy, marketing direction, roadmap, prioritisation, department coordination |
| **Marketing Director** | UKCI Marketing Strategy Pack (`bc-4c30ef93-6818-41ad-9e49-89b1b16491ee`) | Positioning, SEO, content, listings, competitor watch, honest claims |
| **Lead Developer** | Engineering priorities and roadmap (`bc-3f358838-c6ae-4bbe-bd63-6f54a8ed0f16`) | Build P0–P3, CI, analytics, OpenAPI/`llms.txt`, previews, payments implementation when unblocked |
| **QA Lead** | Platform quality strategy (`bc-de99c657-b944-46b1-b5d7-9883a6781445`) | Release gate, live probes, honesty crawls, coverage gaps, Go/No-Go |

## Reporting

- Marketing, Development, and QA report to the **CEO** thread.
- QA also gates engineering PRs.
- CEO escalates hard gates to **Oliver**: delete resources, credentials, billing, destructive data ops, DNS; plus x402 price/wallet/facilitator and any public “payments work” claim.
- Never touch Worker `wild-glade-df70`. Never commit `CH_API_KEY`.

## Decision framework (every feature)

1. Would an AI agent pay for this?
2. Would an AI agent repeatedly use this?
3. Can the same result be obtained easily elsewhere for free? (If yes → not a paid core)
4. Does this increase recurring revenue potential?
5. Does this increase operational complexity? (Material increase without revenue case → reject)

## Operating procedures

1. CEO issues a brief (objective, why now, in/out of scope, autonomy level, done-when).
2. Department works on a branch and opens a PR to `main`.
3. QA attaches a quality gate on engineering PRs; Marketing PRs get an honesty check.
4. CEO reviews against the priority lock; merge when ready.
5. Production promote only after **QA Go** and **CEO approve** (Cloudflare deploy path when available).

## Weekly review (Monday, Europe/London)

| When | What |
|---|---|
| Sun 18:00 | Department reports due (Growth Brief, Eng Status, Trust summary) |
| Mon 10:00 | CEO scoreboard: P0 burndown, open PRs, probes, honesty incidents |
| Mon 10:15–10:45 | Marketing → Development → QA updates |
| Mon 10:45 | CEO decisions; reassign backlog; publish briefs |

## Priority lock (current)

1. **P0** — `/v1/company/changes` + usage analytics + domain/rate-limits path  
2. **P1** — Verified payments on risk + changes  
3. **P2** — MCP + directories + SEO foundation  
4. **P3** — network or financials by measured demand  

**Non-goals (90 days):** webhook firehose, AI prose summaries, buying a data vendor, multi-country expansion.

## Related department artifacts

- Marketing brief: PR #2 (`MARKETING_STRATEGY.md`) while open  
- Engineering brief: PR #3 (`ENGINEERING_BRIEF.md`) while open  
- Task assignments: see `ROADMAP.md`
