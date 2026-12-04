## Summary

<!-- What changed and why (business language). -->

## Checklist (Quality)

- [ ] `npm run ci` green locally (typecheck + tests + honesty lint)
- [ ] GitHub Actions **CI** green on this branch
- [ ] OpenAPI ↔ router sync still holds (`tests/http.test.ts`)
- [ ] No secrets / API keys / wallets in the diff
- [ ] `CHANGES.md` updated if callers could notice a contract change ([discipline](../engineering/CHANGELOG_DISCIPLINE.md); CI `changelog-check`)
- [ ] No pricing / x402 / DNS changes unless Owner approved

## Deploy notes (if applicable)

- [ ] Target Worker is `company-api` only (never `wild-glade-df70`)
- [ ] After Owner/CEO promote: `npm run probes -- --strict`
- [ ] Rollback version named

## Explicitly not in this PR

<!-- e.g. domain, payments, rate limits needing custom domain -->
