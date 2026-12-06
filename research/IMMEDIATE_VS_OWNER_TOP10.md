# Immediate vs Owner — top 10 (post-launch)

**Date:** 5 December 2026 (Europe/London)  
**Supersedes:** earlier tip-undeployed / apex-521 versions  
**Canonical plan:** [`POST_LAUNCH_EXECUTION_PLAN.md`](./POST_LAUNCH_EXECUTION_PLAN.md)

## Owner now (ordered)

| # | Action | Done when |
|---|---|---|
| 1 | GSC domain verify + sitemap | Verified + Success |
| 2 | `CF_WEB_ANALYTICS_TOKEN` + redeploy | `beacon.min.js` in view-source |
| 3 | Merge PR #26 + redeploy | Newest landers 200 |
| 4 | Publish Dev.to / listings / Show HN | Live URLs + UTMs |

## Auto now (no Owner)

| # | Action |
|---|---|
| 5 | SEO landers + conversion CTAs on PR #26 |
| 6 | Keep probes / honesty / CI green |
| 7 | Refresh acquisition + social drafts (do not publish) |
| 8 | SERP competitor fills (no rank claims until GSC) |
| 9 | Queue / backlog / roadmap hygiene |
| 10 | Defer x402 / payments (§3) |

## Hard stops

Merge to `main`, production deploy, secrets, DNS, billing, payments — Owner only unless explicitly enabled in chat.
