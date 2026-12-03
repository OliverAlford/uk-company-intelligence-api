# UK Company Intelligence — Backlog

**Document type:** Company operating system (living inventory)  
**Updated:** 3 December 2026 (Europe/London)  
**Owners:** departments as tagged · **Prioritisation:** CEO  
**Companion:** [`ROADMAP.md`](./ROADMAP.md) for wave sequencing

This backlog classifies every known high-value item into one of:

1. **Automate** — agents/CI can run without Owner input  
2. **Requires approval** — Owner or CEO gate before execution  
3. **Execute immediately** — unblocked, high impact, start now

---

## A. Execute immediately

No further Owner input required. Departments should treat these as active work.

| ID | Task | Dept | Why now |
|---|---|---|---|
| EX-01 | Merge Wave 1 execution PR (changes, CI, probes, SEO landers, listings drafts) | CEO | Unlocks production path; CI already green |
| EX-02 | After merge: Owner deploy `company-api` (existing `CH_API_KEY`) | Owner | Required for live changes/SEO; not a new secret |
| EX-03 | Post-deploy `npm run probes -- --strict` | Quality | Confirms Wave 1 on production |
| EX-04 | Publish company OS docs (this pack) to `main` | CEO | Departments need a single SoT |
| EX-05 | Weekly CompanyStack competitor delta | Research | **Done** → `research/COMPETITOR_DELTA.md` (refresh weekly) |
| EX-06 | Freeze payment-honest ICP + positioning copy | Marketing | **Done** → `marketing/POSITIONING_ICP.md` |
| EX-07 | Draft next SEO pages (host-agnostic) from keyword P0 list | Marketing | Domain not required for path drafts |
| EX-08 | Usage analytics hooks design + PR | Engineering | Measure repeat use before pricing |
| EX-09 | Honesty crawler v0 (scan HTML/llms/openapi for forbidden claims) | Quality | Protect trust while marketing scales |
| EX-10 | OpenAPI↔router sync already in tests — keep green on every PR | Quality / Eng | Prevent doc drift |
| EX-11 | Facilitator options memo (free tier, testnet, ops burden) | Research | **Done** → `research/FACILITATOR_OPTIONS.md` |
| EX-12 | GDPR checklist draft for `/v1/company/network` | Research | **Done** → `research/GDPR_NETWORK_CHECKLIST.md` |
| EX-13 | Demote raw proxy routes in homepage/docs messaging | Marketing + Eng | Reinforce intelligence wedge |
| EX-14 | Expand strike-off / Gazette live verification notes | Quality | Close “not verified live” gap from handover |

---

## B. Automate (standing systems)

Build once; run continuously without Owner. CEO/Quality may tune thresholds.

| ID | Automation | Dept | Notes |
|---|---|---|---|
| AU-01 | GitHub Actions: `npm run ci` on PR + main | Engineering | In execution PR |
| AU-02 | Live probes script (`npm run probes`) | Quality | Schedule nightly when deploy path stable |
| AU-03 | Release checklist as PR template / required evidence | Quality | Human Go/No-Go still required for promote |
| AU-04 | OpenAPI path sync test | Quality | Already in suite — keep as merge gate |
| AU-05 | Liquidation never Proceed regression pack | Quality | Core invariant; never weaken |
| AU-06 | Weekly Research competitor scrape → brief issue/PR | Research | Output is intel, not code deploy |
| AU-07 | Honesty claim linter in CI (keyword deny-list) | Quality | Automate EX-09 once stable |
| AU-08 | Deploy dry-run artifact in CI (no promote) | Engineering | Recommendations only — no Cloudflare write from CI without Owner |

**Do not automate without approval:** production Cloudflare deploy, DNS, secret rotation, billing, payment enablement, public directory publish under final brand.

---

## C. Requires approval

**Policy:** [`AUTONOMOUS_EXECUTION_POLICY.md`](./AUTONOMOUS_EXECUTION_POLICY.md). Default is execute (branch → PR → CI). Only the gates below block.

### C1 — Owner hard gates (never bypass)

| ID | Item |
|---|---|
| AP-O1 | Irreversible production operations (delete Workers/resources, destroy envs; never touch `wild-glade-df70`) |
| AP-O2 | Production credential changes |
| AP-O3 | Billing changes (Cloudflare, facilitators, paid vendors) |
| AP-O4 | Database deletions / irreversible bulk data wipes |
| AP-O5 | DNS / domain purchase / registrar / custom-domain bind |
| AP-O6 | Secret rotations (`CH_API_KEY` or any production secret) |
| AP-O7 | Payment integrations (x402, wallets, facilitators, live metering, “payments work” claims) |

### C2 — Owner product decisions (currently deferred; prep OK)

| ID | Item | Prep allowed |
|---|---|---|
| AP-D1 | List pricing / free-tier caps | Hypotheses in BUSINESS_PLAN only |
| AP-D2 | x402 enablement (wallet, facilitator, network) | Research memo; no live enablement |
| AP-D3 | Domain finalisation / brand fork | Research recommendation; host-agnostic SEO OK |

### C3 — Process locks (not Owner; do not stall routine work)

| ID | Item |
|---|---|
| AP-C1 | CEO priority lock when choosing among large roadmap bets |
| AP-C2 | Quality Go required before production promote |
| AP-C3 | Waiving a Quality No-Go needs CEO (not silent) |

---

## D. Parking lot (tracked, not active)

| ID | Item | Why parked |
|---|---|---|
| PK-01 | Webhook watchlists | Rejected — ops + complexity |
| PK-02 | AI prose summaries as product | Cost; weak differentiation |
| PK-03 | Person-level director risk scores | GDPR / decision framework |
| PK-04 | Multi-country expansion | After UK SaaS works |
| PK-05 | Paid data vendor | OpEx; needs revenue case |
| PK-06 | PH/HN launch | After paid path or strong free wedge + domain |

---

## E. Department standing backlog slices

### Engineering
- Wave 1 merge support; analytics hooks; homepage demote of proxy routes; MCP wrapper (after Wave 1); rate limits design (implement after domain).

### Marketing
- ICP freeze; SEO page drafts; comparison outlines; listing paste-packs ready for domain day; no live submit yet.

### Quality
- Strict probes post-deploy; honesty crawler; strike-off live pack; CI gate discipline; payment E2E design (execute when AP-D2 unlocks).

### Research
- Weekly competitor delta; facilitator memo; domain fork pack; GDPR network checklist; keyword difficulty refresh once Search Console exists (needs domain).

---

## F. How to update this backlog

1. Departments propose adds via PR or CEO brief.  
2. CEO assigns EX / AU / AP / PK and a roadmap wave.  
3. Completed EX items move to Done notes in ROADMAP Wave tables.  
4. Never move an Owner hard gate into Automate or Execute immediately.
