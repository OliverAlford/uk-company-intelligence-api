# Executive briefing — Growth objective (post-launch)

**Date:** 5 December 2026 (Europe/London)  
**Objective:** Growth — generate traffic, measure it, improve search, acquire users, convert  
**Live API:** `https://api.ukcompanyintelligence.com` (OpenAPI **1.2.0**)  
**Apex / www:** **live** (www → apex 301)  
**WA:** zone collecting; HTML beacon still needs Owner `CF_WEB_ANALYTICS_TOKEN` + redeploy  
**Code tip:** PR #26 (`cursor/auto-queue-growth-seo-11b4`) — CI green; wave-3/4 landers wait on merge+redeploy

---

## Verdict

Apex + API tip are live. Soft-block for organic measurement is **Owner GSC**, then WA beacon completeness, then **merge #26 + redeploy** for newest landers, then publish. Auto continues SEO/conversion/docs on #26.

---

## Next highest-ROI Owner actions

| # | Action | Gate |
|---|---|---|
| **1** | GSC domain verify + sitemap | Owner Google |
| **2** | `CF_WEB_ANALYTICS_TOKEN` + redeploy | Owner secret |
| **3** | Merge PR #26 + redeploy | Owner merge/deploy |
| **4** | Publish listings / Dev.to / Show HN | Owner accounts |

Detail: [`POST_LAUNCH_EXECUTION_PLAN.md`](./POST_LAUNCH_EXECUTION_PLAN.md) · [`../marketing/OWNER_PUBLISH_NOW.md`](../marketing/OWNER_PUBLISH_NOW.md)

## Auto continues

SEO landers, conversion CTAs, acquisition drafts (no live publish), probes/honesty/CI, queue maintenance. Stop only on merge/deploy/§3.
