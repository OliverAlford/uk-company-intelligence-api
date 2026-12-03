# UK Company Intelligence — Lead Developer Engineering Brief

**To:** CEO  
**From:** Lead Developer  
**Date:** 3 December 2026 (Europe/London, GMT)  
**Scope:** `OliverAlford/uk-company-intelligence-api` (live Worker `company-api`)  
**Evidence:** repo `main` @ `2cae62a`, `npm test` 42/42, `npm run typecheck` clean, live spot-checks against Companies House on 3 Dec 2026

This brief is the engineering counterpart to the product handover in `PROJECT_VISION.md`. It ranks work by **business impact** using the CEO decision framework: agents would pay; agents would reuse; not freely available elsewhere; raises recurring revenue potential; does not add material operating complexity.

---

## 1. Technical assessment

### Verdict

The product is past “broken Companies House proxy” and into **early differentiated product**. One evidence-linked counterparty verdict (`GET /v1/company/risk`) is live, honest about coverage and payments, and backed by a single scoring path. **Revenue is still zero** because payments are not implemented and four of five proposed paid intelligence endpoints are unbuilt. The largest risk to the business is not code quality — it is **quota exposure + no monetisation + weak discoverability** while the API remains free and unauthenticated on `*.workers.dev`.

### What exists today

| Area | State |
|---|---|
| Runtime | One Cloudflare Worker (`company-api`), TypeScript, Wrangler |
| Public URL | `https://company-api.ukcompanyintel.workers.dev` |
| Differentiator | `/v1/company/risk` — concern / action / evidence-linked flags / coverage honesty |
| Assessment core | Single `assess()` in `src/lib/assess.ts` (~618 LOC); all score/risk/verdict routes use it |
| Upstream | Companies House REST only; `CH_API_KEY` as secret binding; no KV/D1/R2 |
| Surface | ~25 GET routes (legacy views + batch + search + HTML/OpenAPI/`llms.txt`) |
| Tests | Vitest 42 tests (mock CH); typecheck strict; no GitHub Actions CI |
| Website | Worker-served homepage with live demo; HTML company page |
| Payments | Explicit 404 on `/.well-known/x402` and `/pricing` — correct honesty, zero revenue |
| Related repo | Private `company-house-ai-api` (scaffold / different product); do not confuse with this Worker |

### Strengths (keep)

1. **One scoring truth.** Liquidation is never “Low / Proceed” anywhere — the critical pre-rebuild bug is fixed and tested.
2. **Agent-usable product shape.** Verdict + action + flags with evidence + `not_covered` is what agents can act on; OpenAPI 3.1 and `/llms.txt` exist.
3. **Honest failure modes.** Typed upstream errors (429/502/504), no `{}` empty-data lies, path-injection closed, batch caps, CSP + XSS-safe demo.
4. **Low operating cost.** No paid data vendor; free Workers footprint; secrets not in git.
5. **Documented commercial intent.** Five paid endpoints proposed; rejected list exists; decision framework is clear.

### Critical gaps (business-blocking)

| Gap | Why it matters |
|---|---|
| No payments / x402 | Stated success metric is recurring agent revenue; path is blocked on price, wallet, facilitator |
| Only 1/5 paid endpoints live | Agents have little unique surface to pay for repeatedly; “changes” (repeat-use engine) is missing |
| Shared CH quota, no per-client limits | Free public API can burn the single key (~600/5 min working assumption) |
| Cache API inert on `*.workers.dev` | Higher latency/cost and weaker resilience until custom domain/route |
| No CI | Regressions can reach main without automated gates |
| README is one line | Humans and agents discovering the GitHub repo get almost nothing |
| Docs slightly stale | `PROJECT_VISION.md` still says PR #1 unmerged; README not productised |

### Quality snapshot (verified this brief)

- `npm test`: **42/42 passed**
- `npm run typecheck`: **clean**
- Live `/v1/company/risk?number=13508008`: **concern `severe`, action `escalate`, score `null`**
- Live `/v1/company/risk?number=00445790`: **concern `low`, score 100, flags `[]`** (charges appear in `coverage.checked`; empty flags still consistent with “outstanding/recent charges only” rule — hypothesis, not a scoring bug)
- Live OpenAPI: **version 1.1.0**, includes `/v1/company/risk`
- Live `/.well-known/x402` and `/pricing`: **honest 404**
- `npm audit`: **6 vulns in devDependencies** (vitest/wrangler toolchain) — not production Worker bundle risk, still clean up
- **No `.github/workflows`**

### Architecture judgment

```
Client / Agent
    → Worker router (index.ts)
        → validate method / number
        → CompaniesHouse client (timeout, budget, memo, memory cache, Cache API)
        → loaders (only needed resources)
        → assess()  ← single product brain
        → JSON / HTML / CSV / OpenAPI
```

This shape is right for a thin, low-cost intelligence edge. Do **not** rewrite into a multi-service platform. Next architecture investments should be: **custom domain + edge cache**, **KV or Durable Object for shared cache/rate limits if free tier allows**, and **gated paid routes** — not a new framework.

### Competitor / product position (engineering lens)

Free Companies House already gives raw profile/filings. Value is only in **judgement + evidence + monitoring deltas + hard-to-assemble graphs/accounts signals**. Engineering must protect that gap: every new route either improves the verdict, creates a repeat poll (`changes`), or unlocks KYB/AML facts agents cannot cheaply assemble (`network` / `ownership` / `financials`). Legacy `/health`, `/analysis`, etc. are compatibility surface, not the product.

---

## 2. Technical debt register

Severity: **P0** blocks revenue or reliability of the paid path · **P1** high business risk · **P2** slows delivery / quality · **P3** hygiene

| ID | Item | Sev | Business impact | Effort | Notes |
|---|---|---|---|---|---|
| TD-01 | No monetisation / x402 | P0 | Zero recurring revenue | L (blocked on CEO decisions) | Do not claim until full flow verified |
| TD-02 | Missing `/v1/company/changes` | P0 | No natural repeat-use / poll endpoint | M | Highest-value unbuilt Stage 3 item |
| TD-03 | No per-client rate limiting | P0 | One client can exhaust shared CH quota → outage for all | S–M | Prefer Cloudflare rules on custom domain first |
| TD-04 | Cache API no-op on workers.dev | P1 | Weak cache → more CH calls, higher failure risk under load | S (ops) | Needs confirmed custom domain |
| TD-05 | No CI (test/typecheck on PR) | P1 | Scoring regressions can ship unnoticed | S | Add GitHub Actions; block merge on fail |
| TD-06 | README / onboarding stub | P1 | Poor GitHub + agent discoverability | S | Point to live URL, OpenAPI, curl, disclaimer |
| TD-07 | Live strike-off / Gazette not verified | P1 | Core “severe” path for strike-off only mock-tested | S | Find live gazette-notice company; spot-check |
| TD-08 | Tesco empty-flags / charges observation | P2 | Confidence in charge signalling unclear | S | Confirm against CH charges page; document |
| TD-09 | `/v1/company/risk` skips officers | P2 | `high_director_turnover` never on product endpoint | S | Decide: add officers (cost) or document as coverage gap |
| TD-10 | Filings/officers depth caps | P2 | Last 100 filings / first officers page only | M | Honest today; revisit for network/financials |
| TD-11 | In-memory cache not cross-isolate | P2 | Cache miss storms across CF locations | M | Improves after TD-04; KV optional later |
| TD-12 | Legacy route sprawl | P2 | Maintenance + quota surface; dilutes product story | M | Keep for compatibility; stop marketing as product |
| TD-13 | No automated deploy pipeline | P2 | Manual version upload / wrangler deploy risk | M | Preserve secret-inherit deploy method |
| TD-14 | `PROJECT_VISION.md` stale (PR #1) | P2 | Successor agents act on wrong git state | S | Refresh handover after this brief |
| TD-15 | OpenAPI comment references missing `tests/openapi.test.ts` | P3 | Doc noise | XS | Already covered in `http.test.ts` |
| TD-16 | DevDependency audit findings | P3 | Toolchain noise; not Worker runtime | S | `npm audit` / pin upgrades |
| TD-17 | Sibling private repo confusion | P3 | Wrong repo work / wasted cycles | S | Archive or README-redirect `company-house-ai-api` |
| TD-18 | No structured product analytics | P2 | Cannot see which endpoints agents hit | M | Workers Analytics / log drains; privacy-safe |
| TD-19 | Subrequest budget assumed (45) | P3 | May be wrong for current plan | S | Re-verify vs Cloudflare docs for this account |
| TD-20 | Payment/pricing pages are 404s | P1 (product) | Correct for honesty; blocks conversion | — | Replace only when x402 is real |

---

## 3. Development roadmap

Ordered for **business impact**, not engineering elegance. Stages match the CEO brief; status updated 3 Dec 2026.

### Phase A — Protect the franchise (now)

Goal: stop free abuse and make the current verdict trustworthy and findable.

1. Confirm custom domain ownership; attach Worker; enable Cache API + basic rate-limit rules (**CEO approval for DNS**).
2. Add GitHub Actions: `npm test` + `npm run typecheck` on every PR.
3. Replace stub `README.md` with product onboarding (live base URL, curl for `/v1/company/risk`, OpenAPI, OGL disclaimer, “payments not implemented”).
4. Live verification: strike-off Gazette company + charge-flag investigation (Tesco).
5. Refresh `PROJECT_VISION.md` git/deploy section so agents do not re-import history.

### Phase B — Build the repeat-use product (next)

Goal: something agents call **again and again**.

1. Design and ship **`GET /v1/company/changes?number=&since=`** (material deltas: insolvency, gazette, charges, directors, address, name, control, late filings).
2. Extend OpenAPI, `/llms.txt`, homepage examples; add mock + live spot-checks.
3. Keep free during beta **or** soft-cap with clear headers once rate limits exist — no fake x402.

### Phase C — Monetise (blocked on CEO)

Goal: recurring revenue without human sales.

**CEO must decide:** price bands per endpoint, receiving wallet, x402 facilitator (check free tier).

1. Isolated x402 spike on a **preview** Worker version only.
2. Prove success, failure, replay, and unpaid denial paths with tests + recorded evidence.
3. Gate paid routes; keep a free tier or free demo path so discoverability does not collapse.
4. Update homepage chips (“No API key” / “Free during beta”) in the **same** change as enforcement.

### Phase D — Widen intelligence (after first paid path)

Goal: deepen differentiation where free CH is painful.

1. **`/v1/company/network`** — company-centric facts (shared appointments, failed co-appointments, phoenix patterns); **UK GDPR check before ship**.
2. **`/v1/company/financials`** — distress signals from filed accounts (honest micro-entity limits).
3. **`/v1/company/ownership`** — short PSC/control chain.
4. Deprecate or clearly demote legacy proxy-like routes in docs (do not break URLs).

### Phase E — Distribution & ops (parallel, low cost)

1. Agent directory / marketplace listings (coordinate with marketing brief).
2. First SEO landing pages that convert to `/v1/company/risk` (marketing owns copy; eng owns routes/templates).
3. Usage analytics sufficient to see paid vs free demand.
4. Optional shared cache (KV) only if custom-domain Cache API is still insufficient.

### Explicit non-goals (unless CEO overrides)

- Buying a commercial data vendor
- Webhook watchlists
- AI-written narrative summaries (cost + hallucination risk)
- Per-person director “risk scores”
- Rewriting the Worker into a multi-service app
- Touching Worker `wild-glade-df70`
- Claiming x402 works before a verified end-to-end payment

---

## 4. Top 20 engineering priorities (by business impact)

| Rank | Priority | Phase | Impact | Effort | Depends on CEO? |
|---|---|---|---|---|---|
| 1 | Ship `/v1/company/changes` (repeat-use engine) | B | Creates the poll habit that can become paid usage | M | No |
| 2 | Custom domain + Cache API enablement | A | Reliability, latency, enables cheap CF rate limits | S | **Yes — DNS / domain** |
| 3 | Per-client / edge rate limiting | A | Protects shared CH quota; prevents free-tier outage | S–M | Prefer after #2 |
| 4 | x402 design spike + decisions pack | C | Unlocks revenue path | S (docs) / L (build) | **Yes — price, wallet, facilitator** |
| 5 | Implement and verify x402 on paid routes | C | Recurring revenue mechanism | L | **Yes** |
| 6 | CI: test + typecheck on every PR | A | Protects scoring integrity (the product) | S | No |
| 7 | Product README + agent onboarding | A | Discoverability → usage | S | No |
| 8 | Live strike-off / Gazette verification | A | Trust in critical flags | S | No |
| 9 | Homepage / OpenAPI / llms refresh for `changes` | B | Agents can discover and call the new endpoint | S | No |
| 10 | Soft analytics (endpoint hit counts) | E | Know what to monetise | M | No |
| 11 | `/v1/company/network` (company-centric) | D | Hard-to-assemble AML/fraud signal | M–L | GDPR sign-off |
| 12 | Charge-flag / Tesco observation closure | A | Scoring confidence | S | No |
| 13 | Decide officers on `/v1/company/risk` | B | Completeness vs CH call cost | S | No |
| 14 | `/v1/company/financials` (accounts distress) | D | Strongest “can’t get free easily” signal | L | No |
| 15 | `/v1/company/ownership` (control chain) | D | KYB / AML | M | No |
| 16 | Deploy runbook automation (secret-safe) | A/E | Safer releases without leaking `CH_API_KEY` | M | No |
| 17 | Marketing landing-page templates in Worker | E | Organic → demo → API | M | Domain + messaging |
| 18 | Demote legacy routes in docs (keep URLs) | E | Clearer product; less confusion | S | No |
| 19 | Shared cache (KV) if still needed post-domain | E | Cross-isolate hit rate | M | Cost check |
| 20 | Toolchain audit cleanup + handover doc sync | A | Hygiene; correct successor context | S | No |

### Immediate ask of the CEO

1. Confirm whether **`ukcompanyintel.co.uk`** (or another domain) is ours and approve DNS attachment to `company-api`.
2. Decide **price bands**, **receiving wallet**, and **x402 facilitator** (or defer monetisation and keep free beta deliberately).
3. Confirm build order: proceed with **`/v1/company/changes` next** unless redirected.
4. Optional: authorise archiving or clarifying the private **`company-house-ai-api`** scaffold to avoid split-brain development.

Until those answers land, engineering should execute **Phase A items that do not need approval** (CI, README, live strike-off verification, Tesco/charges check, handover sync) and start the **`changes` endpoint** design/PR.

---

## Appendix — Evidence for this brief

- Repo tree and LOC: ~3.3k lines of TypeScript under `src/` + `tests/`
- Tests re-run for this brief: 42 passed; typecheck clean
- Live base: `https://company-api.ukcompanyintel.workers.dev`
- Source of product intent: `CEO_INSTRUCTIONS.md`, `PROJECT_VISION.md`, `CHANGES.md`
- Marketing parallel work: open PR adding `MARKETING_STRATEGY.md` (coordinate distribution with Phase E)

*No secrets are included. `CH_API_KEY` was not read or printed.*
