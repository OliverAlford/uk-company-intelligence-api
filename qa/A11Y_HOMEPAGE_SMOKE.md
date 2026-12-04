# Homepage accessibility smoke

**Dept:** QA · **Backlog:** T085 · **Auto:** Yes

## Automated (this PR)

`tests/a11y-home.test.ts` asserts:

- `lang="en"`, viewport meta
- Skip link to `#try`
- `<main>` landmark
- Primary `nav` labelled
- Visible form has `<label for="q">`
- Status region `role="status"` + `aria-live`
- `:focus-visible` styles present
- Sample buttons are `type="button"`

## Manual (Owner / QA when reviewing)

1. Keyboard-only: Tab through nav → form → samples → CTAs; Enter submits form.
2. Screen reader: announce company name/number field; status messages after check.
3. Contrast: hero white-on-blue and body text on `#f6f8fb` (spot-check).

## Out of scope

Full axe/Lighthouse audit in CI (optional later). Color-only severity cues are paired with text labels.
