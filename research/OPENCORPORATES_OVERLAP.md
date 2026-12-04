# OpenCorporates overlap analysis

**Dept:** Research · **Backlog:** T079 · **Auto:** Yes · **Date:** 4 December 2026 (Europe/London)

## Positioning vs OpenCorporates (OC)

| Dimension | UKCI | OpenCorporates (typical) |
|---|---|---|
| Geography | UK Companies House focused | Multi-jurisdiction company graph |
| Product wedge | Decision verdict (`concern`/`action`/`flags`/`coverage`) | Company search, filings links, network/graph products |
| Agent surface | OpenAPI + llms.txt + MCP scaffold | APIs / bulk / reconciliation use cases |
| Monitoring | Poll `/v1/company/changes` | Varies by product |
| Pricing | Free beta; payments Owner-gated | Commercial plans common |
| Data licence posture | OGL attribution + non-endorsement | Mixed sources; check their ToS |

## Overlap

- Both surface UK company identity and status derived from public registers.
- Both useful to agents that need company numbers and basic status.

## Differentiation (keep)

1. **Verdict semantics** — liquidation never Low/Proceed; single `assess()`.
2. **Evidence-linked flags** — each finding cites CH field/filing.
3. **Honest coverage** — explicit not-checked / not-covered.
4. **Low-OpEx monitoring** — poll digest, no webhook requirement.
5. **Narrow UK KYB/agent ICP** — not a global corporate graph.

## Do not

- Scrape OC or claim OC data in UKCI responses without licence.
- Position as “OpenCorporates killer”; position as **agent verdict layer on CH**.

## Implication for roadmap

Stay on CH-native risk/changes (and later ownership/financials metadata). Revisit cross-jurisdiction only after UK wedge works in prod (see parked IE/FR items).
