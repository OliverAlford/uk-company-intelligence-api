# UK Company Intelligence — Autonomous Execution Policy

**Document type:** Company operating system (autonomy)  
**Effective:** 3 December 2026 (Europe/London)  
**Issued by:** CEO  
**Applies to:** Engineering (primary); Marketing, Quality, and Research by analogy for non-Owner work  
**Supersedes:** Informal “investigate and propose only” stance in older CEO notes where they conflict — **this file wins** for execution authority until Owner revises hard gates

---

## 1. Default rule

**Everything that is not explicitly Owner-gated proceeds automatically.**

Engineering (and peer departments within their remits) MUST:

1. Identify high-impact work  
2. Implement it on a branch  
3. Open a pull request  
4. Run tests / CI  
5. Keep documentation current  

They MUST NOT wait for Owner permission for routine product, quality, SEO, docs, or CI work.

CEO still sets roadmap priority locks. Quality still issues Go / No-Go on releases. Owner hard gates below are the only hard stops.

---

## 2. Engineering may automatically

| Action | Notes |
|---|---|
| Create branches | Prefix `cursor/…` (or team convention); never force-push `main` |
| Write / refactor code | Keep single `assess()` brain; preserve honesty invariants |
| Update documentation | README, OpenAPI, `llms.txt`, CHANGES, OS docs, runbooks |
| Create and update pull requests | Target `main` unless stacking is required |
| Run tests and typecheck | Local + CI; fix failures without asking |
| Update CI/CD workflows | Add/improve GitHub Actions; deploy *guidance* OK; see §3 for live promote of payment/secret paths |
| Fix bugs | Including production-facing fixes via PR |
| Improve SEO pages | Host-agnostic landers, sitemap, meta, guides, use-cases |
| Add non-payment product endpoints | e.g. intelligence surfaces already on the roadmap |
| Improve Quality tooling | Probes, checklists, coverage tests |
| Merge-ready iteration | Address review/CI feedback autonomously |

**Production Worker deploy** of non-gated changes may proceed when the deploy path is available to the agent **and** Quality Go is recorded for that candidate — unless the change set includes anything in §3.

---

## 3. Owner approval required (only)

Stop and escalate to Owner before doing any of the following:

| Gate | Examples |
|---|---|
| **Production credential changes** | Creating, replacing, or deleting Cloudflare/account credentials; changing who can deploy |
| **Billing changes** | Enabling paid Cloudflare plans, paid vendors, facilitator paid tiers, invoice changes |
| **DNS / domain changes** | Registrar, DNS records, custom domain binding, brand domain purchase |
| **Database deletions** | Dropping D1/KV/R2 namespaces or irreversible bulk deletes (when such stores exist) |
| **Secret rotations** | Rotating `CH_API_KEY` or any production secret; reading/printing secrets |
| **Payment integrations** | Implementing or enabling x402, wallets, facilitators, Stripe/keys metering, `/pricing` that accepts payment, claiming payments work |
| **Irreversible production operations** | Deleting Workers/resources, destroying environments, irreversible data wipes, touching forbidden Worker `wild-glade-df70` |

If unsure whether an action is irreversible in production, **treat it as gated** and ask Owner.

---

## 4. Still required (not Owner gates)

These are **process** requirements, not Owner approval:

| Requirement | Owner |
|---|---|
| PR to `main` for product/docs/CI changes | Engineering |
| `npm run ci` / CI green before merge | Engineering / Quality |
| Quality Go / No-Go for production promote | Quality |
| Honesty rules (no false payment/affiliation/credit claims) | Marketing + Quality |
| CEO priority lock when choosing among large roadmap items | CEO |
| Decision framework on new paid SKUs | CEO (Owner only if §3 applies) |

---

## 5. Deferred Owner product decisions (prep OK, ship gated)

Pricing and x402 enablement remain **Owner decisions**. Domain **planning primary** is `ukcompanyintelligence.co.uk` (cutover pack in `research/DOMAIN_CUTOVER.md`); **purchase / DNS / bind** remain §3.

Departments MAY:

- Draft pricing hypotheses in docs  
- Research facilitators and write memos  
- Build host-agnostic SEO  
- Design payment E2E packs  
- Write DNS / CF / analytics / GSC / migration runbooks  
- Ship automerge **policy + workflow** that no-ops without Owner settings  

Departments MUST NOT:

- Enable live payments  
- Purchase or bind production domains  
- Publish “payments work” claims  
- Submit live directory listings on the brand host before bind  

until Owner approval under §3.

---

## 6. Escalation path

```
Department discovers work
    → Is it in §3? 
        YES → stop; brief Owner (via CEO); prep only
        NO  → execute on branch → PR → CI → (Quality Go if deploy) → continue
```

Blockers needing Owner must be raised within 24 hours with: what, why gated, blast radius, and the smallest approval ask.

---

## 7. Relationship to other OS docs

| Doc | Role vs this policy |
|---|---|
| [`CEO_INSTRUCTIONS.md`](./CEO_INSTRUCTIONS.md) | Owner mandate; hard gates aligned to §3 |
| [`PROJECT_VISION.md`](./PROJECT_VISION.md) | Mission and principles |
| [`BACKLOG.md`](./BACKLOG.md) | Task inventory; §3 items stay in “Requires approval” |
| [`ROADMAP.md`](./ROADMAP.md) | Sequencing; autonomy does not skip Quality gates |
| [`HANDOVER.md`](./HANDOVER.md) | Technical depth; does not override this policy |

---

## 8. Amendment

Only Owner may widen or narrow §3. CEO may clarify §2/§4/§5 and publish examples without weakening Owner gates.
