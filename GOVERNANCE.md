# UK Company Intelligence — Official Operating System

**Status:** Governing document  
**Effective:** 3 December 2026 (Europe/London)  
**Owner:** Oliver Alford (company owner)  
**CEO seat:** UKCI · CEO chat  
**Live API (temporary public base):** https://company-api.ukcompanyintel.workers.dev  
**Source of truth (code):** GitHub `main`  
**Success metric:** Recurring paid API usage and revenue (not lines of code)

This document is the official operating system for UK Company Intelligence. Department chats execute under it. Where it conflicts with informal notes, **this file wins** until the CEO amends it.

---

## 0. Mission and product rule

**Mission:** Build the best UK company intelligence platform available and operate it as a low-OpEx commercial SaaS, especially for AI agents.

**Product rule:** Sell a **decision** (concern, action, evidence-linked flags, explicit coverage gaps) — not a generic Companies House proxy.

**Decision framework (every feature):**

1. Would an AI agent pay for this?  
2. Would an AI agent repeatedly use this?  
3. Can the same result be obtained easily elsewhere for free? (If yes → not a paid core.)  
4. Does this increase recurring revenue potential?  
5. Does this materially increase operating complexity? (If yes without a clear revenue case → reject.)

---

## 1. Department responsibilities

### 1.1 CEO

| Owns | Does not own alone |
|---|---|
| Company strategy, roadmap locks, prioritisation | Owner hard gates (see §5) |
| Coordination of Marketing, Engineering, Quality | Day-to-day copy drafts or test authoring |
| Conflict resolution across departments | Claiming payments work without Quality E2E |
| Weekly scoreboard and backlog publication | DNS / billing / credential execution |
| Briefing specialist chats; reviewing PRs for fit to locks | Touching Worker `wild-glade-df70` (forbidden) |

**Standing priority lock (until CEO revises):**

1. Protect quality (CI, probes, honesty, scoring integrity)  
2. Ship repeat-use product (`/v1/company/changes`)  
3. Documentation & discoverability (README, OpenAPI, `llms.txt`)  
4. CI/CD hardening  
5. SEO / acquisition (host-agnostic until domain decided)  
6. Monetisation (deferred while pricing / x402 / domain are undecided)

### 1.2 Marketing

| Owns | Does not own |
|---|---|
| Positioning and ICP messaging | Engineering priority order |
| SEO keyword strategy, landing-page **copy**, comparison content | DNS, domain purchase, Search Console property creation (needs owner) |
| Directory / MCP listing **drafts** and launch narratives | Payment or affiliation claims that are false |
| Competitor watch (CompanyStack first) | Production deploys |
| Demand generation plans once product is honest and findable | Shipping code |

**Copy rules (non-negotiable):**

- Always: OGL v3.0 attribution; not affiliated with Companies House; not financial advice.  
- Never claim credit scores, solvency, CCJs, sanctions, or working payments until shipped and Quality-verified.  
- Prefer “concern / action / evidence / coverage” language.  
- CTAs convert to `/v1/company/risk` (and `/v1/company/changes` once live).

### 1.3 Engineering

| Owns | Does not own |
|---|---|
| Implementation of roadmap features on branches/PRs | Setting company strategy |
| CI workflows, local `npm test` / typecheck parity | DNS / Cloudflare account ownership decisions |
| OpenAPI, `llms.txt`, Worker homepage engineering, landing **routes/templates** | Waiving a Quality No-Go |
| Preview builds; secret-safe deploy runbooks | Committing `CH_API_KEY` or any secret |
| Usage analytics instrumentation | Touching Worker `wild-glade-df70` |
| Keeping a single `assess()` scoring brain | Public “x402 works” statements |

**Engineering invariants:**

- Missing data is never a pass (`null` ≠ true).  
- Non-active companies are never Low / Proceed.  
- Upstream failures are typed (429/502/504), never empty `{}`.  
- Company numbers validated before any Companies House URL is built.

### 1.4 Quality

| Owns | Does not own |
|---|---|
| Release **Go / No-Go** recommendation with evidence | Forcing production promote against CEO |
| Test strategy, coverage matrix, PR quality gates | Product roadmap locks |
| Live probes / synthetic monitors / honesty crawls | Marketing channel spend |
| Regression pack (“liquidation never Proceed”) | Owner hard gates |
| Payment E2E evidence **before** any payment claim | Changing production scoring thresholds alone |

**Quality bar for promote:** tests green, typecheck clean, OpenAPI↔router sync, live golden paths pass on preview, honesty checks pass, rollback version named.

---

## 2. Reporting structure

```
Oliver Alford (Owner)
        │
        ▼
   CEO (this governing seat)
        │
        ├── Marketing  ──► Weekly Growth Brief
        ├── Engineering ──► Daily Eng Status (async) + P0 Progress
        └── Quality ──────► Nightly Trust Report + PR Gate + RC Go/No-Go
```

| From | To | Report | When |
|---|---|---|---|
| Marketing | CEO | Growth Brief (content shipped, listings, competitor delta, claim risks) | Weekly (before Monday review) |
| Engineering | CEO + Quality | Eng Status (PRs, CI, blockers, CH quota signals) | Daily async + weekly summary |
| Quality | CEO + Engineering | Trust Report (probes, honesty, coverage gaps) | Daily / nightly |
| Quality | CEO | Release Go/No-Go pack | Every release candidate |
| Any department | CEO | Blocker needing L2/L3 decision | Within 24 hours of discovery |
| CEO | Owner | Decision pack (DNS, billing, credentials, pricing, x402) | As needed + monthly summary |
| CEO | Departments | Updated locks, backlog, briefs | After each weekly review |

**Rule:** Departments do not override each other’s priorities. Escalations go to the CEO. The CEO escalates Owner gates to Oliver.

---

## 3. Weekly review process

**Cadence:** Every **Monday**, Europe/London.  
**Chair:** CEO.  
**Inputs due:** **Sunday 18:00** Europe/London.

| Time | Agenda | Owner |
|---|---|---|
| Sun 18:00 | Written reports filed | Marketing, Engineering, Quality |
| Mon 10:00 | KPI dashboard + open PR / incident review | CEO |
| Mon 10:15 | Marketing update + asks | Marketing |
| Mon 10:25 | Engineering update + asks | Engineering |
| Mon 10:35 | Quality update + release risks | Quality |
| Mon 10:45 | Decisions: keep / kill / reassign; issue briefs | CEO |
| Mon 11:00 | Publish updated backlog & locks (repo and/or CEO thread) | CEO |

**Standing scoreboard questions:**

1. Did any probe or honesty check fail?  
2. What moved on P0 (changes / quality / docs / CI)?  
3. What is blocked only on Owner decisions (pricing, x402, domain)?  
4. What can ship this week without those decisions?

---

## 4. Decision-making authority

### Autonomy levels

| Level | Meaning | Who acts |
|---|---|---|
| **L0 — Auto** | Scheduled; alert only on failure | CI, probes, honesty crawls |
| **L1 — Act & report** | Execute inside charter; file report | Departments |
| **L2 — Propose** | Investigate; wait for CEO | Cross-dept or roadmap changes |
| **L3 — Blocked** | Wait for Owner (and CEO routing) | Hard gates in §5 |

### Authority matrix

| Decision | Marketing | Engineering | Quality | CEO | Owner |
|---|---|---|---|---|---|
| Draft SEO/landing copy | Decide (L1) | Support routes | Honesty review | Approve positioning shifts | — |
| Implement `/v1/company/changes` | Support messaging | Decide (L1) within lock | Gate PR | Confirm lock | — |
| Change scoring thresholds | — | Propose (L2) | Must review | Decide | — |
| Merge docs/strategy PRs | Propose | Propose | Advise | Decide | — |
| Promote Worker to production traffic | — | Execute after Go | Go/No-Go | Approve promote | — |
| Claim “payments work” | Forbidden until E2E | Forbidden until E2E | Must pass E2E | May authorise claim only after E2E | Sets price/wallet/facilitator |
| DNS / custom domain | Propose | Prepare config | Advise | Recommend | **Decide** |
| Pricing / billing / x402 go-live | Propose copy | Implement after approval | E2E gate | Recommend | **Decide** |
| Delete resources / rotate credentials | — | Prepare | Advise | Recommend | **Decide** |

**CEO decisions already locked (do not re-litigate without CEO revision):**

- Next product endpoint: `/v1/company/changes`.  
- Do not add officers to `/v1/company/risk` yet; document as coverage gap.  
- Premium SKUs (network / financials / ownership) after a working repeat-use (+ paid) path.  
- No x402 public claims until Quality E2E on preview passes.  
- Domain finalisation, pricing, and x402 commercial parameters are **deferred** until Owner decides.

---

## 5. Approval requirements

### 5.1 Owner approval required (hard gates)

From `CEO_INSTRUCTIONS.md` and commercial practice:

1. Deleting resources  
2. Changing credentials (including `CH_API_KEY` rotation execution)  
3. Changing billing  
4. Destructive data operations  
5. DNS changes / custom domain cutover  

**Also Owner-gated:**

6. Setting or changing **prices**, **receiving wallet**, **x402 facilitator**  
7. Authorising public directory listings under the company name (brand/legal)  
8. Archive/transfer of related repos that could split the source of truth  

### 5.2 CEO approval required

- Changing P0–P3 roadmap locks or non-goals  
- Production traffic promotion  
- Waiving a Quality **No-Go** (discouraged; must be written)  
- Public positioning changes that alter ICP or competitive claims  
- Introducing paid third-party data vendors or material OpEx  
- Merging governance changes to this document  

### 5.3 No extra approval (L1) — investigate and ship via PR

- Tests, CI workflow improvements, documentation, OpenAPI/`llms.txt` sync  
- Features inside the current priority lock  
- Marketing drafts and competitor research  
- Live **read-only** spot-checks against the public API  
- Honesty fixes that remove false claims  
- Preview Worker versions that take **no** production traffic (when deploy auth exists)

### 5.4 Forbidden

- Committing secrets  
- Touching Worker `wild-glade-df70`  
- Claiming affiliation with Companies House  
- Claiming payment support that is not verified end-to-end  

---

## 6. KPI dashboard

Track weekly in the CEO Monday review. **Deferred commercial KPIs** stay visible but are not used to block engineering quality work.

### 6.1 Product quality (Priority 1)

| KPI | Definition | Target / rule |
|---|---|---|
| Test suite | `npm test` on `main` / PRs | 100% pass (currently 42 tests; grows with features) |
| Typecheck | `npm run typecheck` | Clean |
| CI gate | Required check on PRs to `main` | Required once CI workflow merged + branch protection on |
| Liquidation safety | Active scoring never Low/Proceed for insolvency-process cos | 0 tolerance |
| Live probe pass rate | Nightly matrix: `13508008` severe; `00445790` low; injection 400; x402 honest 404 | 100% on schedule |
| Honesty incidents | False payment / affiliation / coverage claims on `/` or `/llms.txt` | 0 |
| OpenAPI drift | Documented paths ≡ routed paths | 0 drift |
| Upstream honesty | CH 429/5xx/timeout → 429/502/504 not empty bodies | 100% |

### 6.2 SEO (Priority 2) — domain deferred

| KPI | Definition | Target / rule |
|---|---|---|
| Indexable landers ready | Host-agnostic pages 1–10 built (routes + copy) | Count shipped / 10 |
| Claim compliance | Landers pass honesty crawl | 100% |
| Canonical host | Custom domain attached | **Deferred** — track as blocked, not failed |
| Organic sessions | Search Console (after domain) | Set baselines after cutover |

### 6.3 Documentation (Priority 3)

| KPI | Definition | Target / rule |
|---|---|---|
| README usefulness | Live URL, curl, OpenAPI, disclaimer, local commands | Must stay current |
| OpenAPI version | Matches shipped behaviour | Bump on contract change |
| `llms.txt` accuracy | Main endpoint + payment honesty | Review every release |
| Governance currency | This file matches how teams actually work | Review monthly |

### 6.4 CI/CD (Priority 4)

| KPI | Definition | Target / rule |
|---|---|---|
| PR CI | test + typecheck (+ dry-run if configured) | Required green |
| Preview before prod | Spot-check preview; then promote | 100% of prod changes |
| Rollback named | Previous Worker version recorded in RC pack | Every promote |
| Secret safety | No secret in git; inherit bindings on deploy | 100% |

### 6.5 User acquisition (Priority 5)

| KPI | Definition | Target / rule |
|---|---|---|
| Demo completions | Homepage / lander try-it uses | Trend up week over week (best-effort until analytics) |
| Agent discovery assets | OpenAPI + `llms.txt` + tool schema freshness | Updated with each endpoint |
| Directory listings | Drafted vs published | Drafts L1; publish needs Owner brand OK |
| Competitor delta | Weekly note filed | 1 per week |
| Paid conversion | x402 / billed calls | **Deferred** until pricing + x402 decided |

### 6.6 Dashboard snapshot template (paste into Monday notes)

```text
Week of: YYYY-MM-DD (Europe/London)
Quality: tests __/__ | probes __% | honesty incidents __ | OpenAPI drift __
Docs: README current? Y/N | llms/OpenAPI reviewed? Y/N
CI/CD: CI required? Y/N | failed checks __ | prod promotes __
SEO: landers shipped __/10 | domain status: DEFERRED/READY
Acquisition: listings drafted __ | competitor delta filed? Y/N
Blocked on Owner: pricing / x402 / domain (list asks)
Shipped this week:
Next week briefs:
```

---

## 7. Operating procedures (how work moves)

1. **CEO brief** → objective, why now, in/out of scope, autonomy level, done-when, report-back.  
2. **Department executes** on a branch; opens PR to `main`.  
3. **Quality gates** engineering PRs; honesty-checks Marketing PRs that touch product claims.  
4. **CEO reviews** fit to locks; requests changes or merge.  
5. **Promote** only after Quality **Go** + CEO approve (Owner DNS/billing still blocked when relevant).  
6. **Report** outcomes into the next weekly packet.

**Handoffs:**

| Handoff | From → To | Artifact |
|---|---|---|
| Landing page | Marketing → Engineering | Slug, title, primary keyword, CTA, copy |
| Feature RC | Engineering → Quality | PR, contract diff, test notes |
| Go/No-Go | Quality → CEO | Evidence pack + rollback SHA |
| Shipped behaviour | Engineering → Marketing | What changed so claims can update |
| Owner gate | CEO → Owner | Single decision pack (domain / price / wallet / facilitator / credentials) |

---

## 8. Department registry (chats)

| Department | Chat name (as of 3 Dec 2026) | Notes |
|---|---|---|
| CEO | UKCI · CEO | Governing seat |
| Marketing | UKCI Marketing Strategy Pack | PR #2 brief while open |
| Engineering | Engineering priorities and roadmap | PR #3 brief; CI work in PR #5 while open |
| Quality | Platform quality strategy | Canvas pack; convert probes/checklist into repo PRs |

---

## 9. Related documents

- `CEO_INSTRUCTIONS.md` — Owner mandate and hard approval list  
- `PROJECT_VISION.md` — Product handover / architecture  
- `CHANGES.md` — Contract and behaviour changes  
- `README.md` — Public entry point  
- Open department briefs / PRs while unmerged  

---

## 10. Amendment

Only the **CEO** may amend this operating system, with material Owner-gate changes called out explicitly. Amendments are merged via PR to `main` and announced in the next weekly review.
