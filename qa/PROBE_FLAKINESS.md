# Probe flakiness budget

| Rule | Value |
|---|---|
| Max retries per probe | 2 (transient network only) |
| Fail-closed | Liquidation invariant never retried into pass |
| SKIP allowed | Only non-`--strict` for undeployed routes |
| Nightly | `--strict` after Wave 1 deploy |

Document flakes in PR notes; do not delete assertions.
