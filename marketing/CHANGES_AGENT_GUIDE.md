# Guide: how agents should call `/v1/company/changes`

**Audience:** Agent builders · **Marketing + Engineering**

## When to use

After onboarding a counterparty with `/v1/company/risk`, poll changes on a schedule (e.g. daily) instead of webhooks.

## Request

```http
GET /v1/company/changes?number=00445790&since=2025-10-01
```

- `since` optional (defaults ~90 days); ISO `YYYY-MM-DD`; max 730 days  
- Invalid `since` → `400 invalid_since`

## How to interpret

1. Sort is severity-first (`critical` → `info`)  
2. Act on `insolvency_step`, strike-off, overdue filings before soft director churn  
3. Empty `changes` is not “safe forever” — only “nothing material in window/data examined”  
4. Read `coverage.not_checked` / `not_covered`

## Pairing with risk

- New onboarding / invoice → **risk**  
- Watchlist loop → **changes** then **risk** if severity ≥ high  

## Honesty

Register/filing signals only. Not credit, solvency, or payments.
