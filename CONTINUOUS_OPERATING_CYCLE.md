# UK Company Intelligence — Continuous Operating Cycle

**Document type:** Company operating system (cadence)  
**Effective:** 3 December 2026 (Europe/London)  
**Issued by:** CEO (autonomous operator)  
**Objectives maximised:** Traffic · User growth · Product quality · Revenue potential  
**Autonomy:** [`AUTONOMOUS_EXECUTION_POLICY.md`](./AUTONOMOUS_EXECUTION_POLICY.md)  
**KPIs:** [`KPI_DASHBOARD.md`](./KPI_DASHBOARD.md)

---

## 1. Cycle overview

```
 Mon          Tue–Thu              Fri                Continuous
 ─ CEO weekly ─ Dept execution ─  Ship / retro ─  CI · probes · Research
   lock          (auto)             PRs               honesty lint
```

| Cadence | What happens |
|---|---|
| **Daily** | Engineering ships PRs; Quality probes/CI; Marketing drafts landers/copy; Research files notes |
| **Weekly (Mon)** | CEO re-locks priorities from KPI board; assigns EX items; clears blockers |
| **Weekly (Fri)** | Ship checklist: merged PRs, probe status, competitor delta filed, next-week EX list |
| **Per PR** | CI green → Quality honesty/invariant gate → merge when ready (no Owner wait unless §3) |
| **Per deploy** | Quality Go → promote non-gated Worker → `probes --strict` |

**North-star order while pricing/x402/domain deferred:** Product quality → SEO/traffic → Docs → CI/CD → Acquisition prep → Revenue readiness (research only).

---

## 2. Marketing

### Recurring work
- SEO lander/copy iteration (host-agnostic paths)
- Honesty pass on all public claims
- Listing/MCP paste-pack maintenance (no live submit until domain)
- Competitor messaging watch (with Research)
- Homepage / CTA clarity toward `/v1/company/risk` and `/v1/company/changes`

### Weekly objectives
1. Ship or revise ≥2 SEO/use-case pages or comparison drafts  
2. Zero honesty incidents on `/`, `/llms.txt`, landers  
3. One acquisition asset advanced (listing pack, guide, or demo narrative)  
4. File growth note: what moved traffic/discovery this week  

### KPIs
| KPI | Target |
|---|---|
| SEO pages live (path count) | Climb toward 10+ |
| Honesty incidents | 0 |
| Listing drafts ready | ≥3 destinations packaged |
| ICP/positioning drift | None without CEO note |

### No Owner approval needed
- Copy, landers, guides, comparison drafts, listing drafts, ICP freeze updates, CTAs, social/dev.to drafts  

### Owner-gated
- Live directory publish under final brand URL; paid ads/spend; claims that payments work  

---

## 3. Engineering

### Recurring work
- Product endpoints and Worker UX aligned to roadmap  
- CI/CD hardening; OpenAPI/`llms.txt`/README sync  
- Bugfixes; performance/quota safety (batch caps, budgets)  
- SEO route/templates; metrics instrumentation  
- Address CI/review feedback same-day when possible  

### Weekly objectives
1. Land ≥1 high-impact PR (product, CI, SEO routes, or docs-as-code)  
2. Keep `main`/open PRs CI green  
3. No OpenAPI↔router drift  
4. Advance revenue potential without enabling payments (changes, metrics, demote proxy noise)  

### KPIs
| KPI | Target |
|---|---|
| CI pass rate on PR heads | 100% before merge |
| Test count / critical coverage | Never drop liquidation invariant |
| Time-to-fix for P0 bugs | < 48h to PR |
| Metrics endpoint/health of usage hooks | Present and tested |

### No Owner approval needed
- Branches, code, docs, PRs, tests, CI workflows, bugfixes, SEO pages, non-payment endpoints, metrics, deploy *runbooks*  

### Owner-gated
- Credentials, secrets, billing, DNS, payment integrations, irreversible prod ops  

---

## 4. Research

### Recurring work
- Weekly competitor delta (CompanyStack first)  
- Keyword / SERP notes for Marketing  
- Payment-facilitator landscape (prep only)  
- GDPR / compliance notes ahead of network SKU  
- Domain/brand fork intel (advice only)  

### Weekly objectives
1. One competitor delta filed  
2. One revenue-readiness memo updated (facilitator, pricing hypotheses, or GDPR)  
3. Flag any competitor move that changes Engineering priority  

### KPIs
| KPI | Target |
|---|---|
| Competitor deltas filed | 1 / week |
| Actionable briefs used by CEO/Eng/Mkt | ≥1 cited decision / month |
| False alarms / stale intel | Minimise; date every brief |

### No Owner approval needed
- All research memos, checklists, keyword lists, facilitator comparisons, GDPR drafts  

### Owner-gated
- Choosing/paying a facilitator; buying domains; committing to a price  

---

## 5. Quality (QA)

### Recurring work
- CI gates; honesty lint; live probes  
- Release checklist / Go–No-Go  
- Coverage expansion (strike-off, churn, charges, changes)  
- Regression pack: liquidation never Proceed  

### Weekly objectives
1. Probes green on production (or SKIP documented if undeployed)  
2. Zero unresolved honesty lint failures on open PRs  
3. One coverage gap closed or one probe strengthened  
4. Go/No-Go recorded for any promote candidate  

### KPIs
| KPI | Target |
|---|---|
| Vitest + typecheck | 100% on merge |
| Live probe pass rate | 100% core; strict after Wave 1 deploy |
| Honesty incidents | 0 |
| Liquidation safety | 0 tolerance |

### No Owner approval needed
- Tests, probes, linters, checklists, PR templates, coverage work, No-Go recommendations  

### Owner-gated
- Waiving safety to force a payment/secret/DNS change (escalate; do not self-waive)  

---

## 6. Immediate execution list (this cycle start)

| Priority | Action | Dept | Status driver |
|---|---|---|---|
| 1 | Merge stack: PR #7 → #9 (Wave 1 product) then OS PR #8 | CEO / Owner review | In review |
| 2 | Deploy Worker after #7/#9 land; `probes --strict` | Eng path + QA | After merge |
| 3 | Keep OS cycle + KPI board current (this PR) | CEO | Shipping now |
| 4 | ICP/positioning freeze doc | Marketing | Shipping now |
| 5 | Week-0 competitor delta | Research | Shipping now |
| 6 | Facilitator options memo (prep) | Research | Shipping now |
| 7 | GDPR network checklist (prep) | Research | Shipping now |
| 8 | Continue SEO/honesty/metrics already on PR #9 | Eng / QA / Mkt | In PR #9 |

**Do not start now:** live x402, DNS bind, secret rotation, paid directory publish under final domain.

---

## 7. Operating loop checklist (copy each Monday)

```text
Week of: YYYY-MM-DD (Europe/London)
Objectives focus: traffic | growth | quality | revenue-potential
Marketing: pages __ | honesty 0? | listing drafts __
Engineering: PRs merged __ | CI __ | metrics OK?
Research: competitor delta Y/N | memo updated Y/N
Quality: probes __ | honesty lint __ | Go/No-Go outstanding __
Owner blockers still deferred: pricing | x402 | domain
Execute-now for this week:
1.
2.
3.
```
