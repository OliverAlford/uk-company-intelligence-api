# BK-03 — `/flags` Flag Encyclopedia (build now)

**Backlink rank:** 3 · **traffic/referral leverage:** 85  
**Purpose:** Citable canonical list of flag codes — link magnet.

## Implement

1. Route `GET /flags` HTML + optional `GET /flags.json`.
2. **Generate from code**, do not hand-maintain forever:
   - Prefer exporting flag metadata from `src/lib/assess.ts` (code, severity, title, when it fires).
   - Build step or runtime map → HTML table with anchor ids `#{code}`.
3. Each row: `code`, `severity`, `title`, `detail`, `evidence source type`.
4. CTA strip: demo `/v1/company/risk`.
5. Footer legal lines.

## Acceptance

- [ ] Every live flag code in assess() appears
- [ ] Anchors stable (`/flags#accounts_overdue`)
- [ ] Page states flags are register/filing signals, not credit
- [ ] Linked from `/uk-company-risk-api` and red-flag guides
- [ ] Sitemap entry
