# Accounts filing coverage (financials SKU prep)

**Dept:** Research · **Before Engineering builds `/v1/company/financials`**

## Reality
- Micro-entity filings often omit P&L  
- iXBRL/PDF parsing is high effort  
- Coverage must stay honest (`null` ≠ pass)

## Recommendation
Defer build until risk+changes are live in prod and demand is measured via `/metrics` + agent listings. Prefer distress *signals* with explicit coverage gaps over fake completeness.
