# T20-02 — `/check-company-number` (build now)

**traffic_score:** 85  
**Primary keyword:** `check company number`  
**Status:** Ready  
**JSON id:** `T20-02`

## Implement

- Route: `/check-company-number`
- Emphasise number validation `^[A-Z0-9]{8}$` (mention zero-padding for short numeric inputs)
- Hero CTA → `#try` with placeholder focused on numbers (`00445790`)
- Link to `/search` behaviour via demo name fallback (existing `/app.js`)

## SEO locked

| Field | Value |
|---|---|
| Title | Check a UK Company Number \| UK Company Intelligence |
| H1 | Check a UK company number |
| Meta | Enter an 8-character Companies House number and get a counterparty risk verdict instantly. |

## Acceptance

- [ ] Invalid numbers show same client validation UX as homepage (400 from API if forced)
- [ ] Exact title/H1
- [ ] Demo + sitemap + footer legal lines
