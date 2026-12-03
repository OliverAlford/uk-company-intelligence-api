# Unblocked execution plan

**CEO directive:** Owner decisions on pricing, x402, and domain finalisation are deferred. Everything below ships without those decisions.

**Priority order:** (1) Product quality → (2) SEO → (3) Documentation → (4) CI/CD → (5) User acquisition

## Deferred (do not execute)

| Decision | Why blocked | What we do instead |
|---|---|---|
| Pricing | Owner must set list price | Keep “free during beta”; no meter, no paywall |
| x402 | Needs wallet + facilitator + price | Leave `/.well-known/x402` as honest 404 |
| Domain finalisation | Brand / DNS ownership | Host-agnostic SEO; no DNS or brand rename |

## High-value unblocked work

### P1 — Product quality

| Task | Owner dept | Status on this branch |
|---|---|---|
| Ship `GET /v1/company/changes` (repeat-use monitoring digest) | Engineering | Implemented |
| Flag coverage tests (`outstanding_charges`, `director_churn`, `registered_office_churn`) | Quality | Implemented |
| Live probe script against production Worker | Quality | Implemented |
| Release checklist (pre-merge / pre-deploy) | Quality | Implemented |

### P2 — SEO (host-agnostic)

| Task | Owner dept | Status on this branch |
|---|---|---|
| First use-case / guide landing pages | Marketing + Engineering | Scaffolded |
| `sitemap.xml` + robots Sitemap line | Engineering | Implemented |
| No hard dependency on final domain | All | Paths only; base host remains workers.dev until Owner decides |

### P3 — Documentation

| Task | Owner dept | Status on this branch |
|---|---|---|
| Governance OS on execution branch | CEO | Merged from PR #6 |
| OpenAPI + `llms.txt` for `/v1/company/changes` | Engineering | Updated |
| `CHANGES.md` contract note | Engineering | Updated |
| README links to plan / probes / listings | CEO | Updated |

### P4 — CI/CD

| Task | Owner dept | Status on this branch |
|---|---|---|
| GitHub Actions CI (typecheck + test) | Engineering | Merged from PR #5 |
| CI / deploy recommendations doc | Engineering | Present (`CI_AND_DEPLOYMENT.md`) |
| Land CI on `main` | CEO + Owner | **Recommend merge of this PR (or PR #5) next** |

### P5 — User acquisition (no spend, no domain)

| Task | Owner dept | Status on this branch |
|---|---|---|
| Directory / marketplace listing drafts | Marketing | `ACQUISITION_LISTINGS.md` |
| Live submission to directories | Marketing | Hold until Owner confirms brand URL |

## Coordination rules while deferred decisions sit

1. **Do not** implement payment, meters, or custom-domain DNS.
2. **Do** keep every new page and doc host-agnostic (relative links / path URLs).
3. **Do** merge quality + CI first; acquisition copy second.
4. Open PRs stay department-scoped where possible; this branch is the CEO consolidation of unblocked shippable work.
5. Weekly KPI update still uses `KPI_DASHBOARD.md` (no revenue KPIs until pricing).

## Recommended merge order onto `main`

1. This execution PR (includes CI + governance + product + SEO + docs + acquisition drafts), **or** merge PR #5 then #6 then this delta.
2. Close superseded department PRs (#2–#4 strategy docs) after content is absorbed or explicitly retained.
3. Owner-only later: pricing, x402 spike, domain fork A/B.

## Success criteria (this tranche)

- `npm run ci` green
- Live probes script exits 0 against workers.dev
- `/v1/company/changes` documented and covered by tests
- SEO landers + sitemap reachable as static routes
- No pricing / x402 / DNS changes in the diff
