---
tags: [test-plan]
page: "[[Home-Page]]"
updated: 2026-12-17
---
# Home Page — Test Plan & Coverage

Legend: ✅ automated, passing · ❌ automated, **fails until the bug is fixed** (`@known-bug`, [[ADR-004-known-bugs-fail-red]]) · 📝 manual/exploratory only · ⏳ todo
Browsers: **C** chromium · **X** firefox + webkit · **M** mobile-chrome + mobile-safari ([[ADR-003-tiered-coverage]])

| # | Scenario | Spec | Runs on | Status |
|---|---|---|---|---|
| H1 | Navbar shows logo, brand, Login | `home.layout.spec.ts` | C X M (@smoke) | ✅ |
| H2 | Hero heading, subtitle and CTA text | `home.layout.spec.ts` | C X M (@smoke) | ✅ |
| H3 | Exactly 3 widgets render and the container gets `.loaded` | `home.layout.spec.ts` | C X M (@smoke) | ✅ |
| H4 | Each widget: logo, title, subtitle, fields, placeholders, button, CSRF | `home.layout.spec.ts` | C X M (@smoke) | ✅ ×3 |
| H5 | Footer tagline, copyright, build | `home.layout.spec.ts` | C X M (@smoke) | ✅ |
| H6 | Document title is the brand | `home.layout.spec.ts` | C | ❌ [[BUG-006-title-and-alt-text]] |
| H7 | Widget logos have descriptive alt text | `home.layout.spec.ts` | C | ❌ [[BUG-006-title-and-alt-text]] |
| N1 | Login → hosted login page on the auth domain | `home.navigation.spec.ts` | C X M (@smoke) | ✅ |
| N2 | Brand link keeps anonymous user public | `home.navigation.spec.ts` | C | ❌ [[BUG-008-brand-link-forces-login]] |
| V0 | All widgets share an identical form contract (type, required, pattern, title, placeholder, CSRF) | `widget.validation.spec.ts` | C | ✅ |
| V1 | Both fields required; empty submit sends no POST | `widget.validation.spec.ts` | C X (@cross-browser) | ✅ |
| V2 | Name boundaries and classes (10 cases) | `widget.validation.spec.ts` | C X (@cross-browser) | ✅ |
| V3 | Name real-world forms (O'Brien, Mary-Jane, 3 parts) | `widget.validation.spec.ts` | C | ❌ [[BUG-003-name-rejects-real-names]] |
| V4 | Phone boundaries and classes (7 cases) | `widget.validation.spec.ts` | C X (@cross-browser) | ✅ |
| V5 | Phone of only spaces / too few digits rejected | `widget.validation.spec.ts` | C | ❌ [[BUG-001-phone-accepts-spaces]] |
| V6 | Phone with dashes/parentheses accepted | `widget.validation.spec.ts` | C | ❌ [[BUG-002-phone-rejects-common-formats]] |
| S1 | Valid lead POSTs name, phone, csrf to the right slug (mocked) | `widget.submit.spec.ts` | C X M (@smoke) | ✅ ×3 |
| S2 | Loading state: button disabled and text hidden; pressing Enter again sends no 2nd POST | `widget.submit.spec.ts` | C | ✅ ×3 |
| S3 | Submitting one widget leaves the others untouched | `widget.submit.spec.ts` | C | ✅ |
| S4 | Real submit accepted (calls QA phone) | `widget.live.spec.ts` | C (@live) | ⏳ needs LIVE_TEST_PHONE |
| A1 | axe WCAG 2.1 AA: no serious/critical (BUG-011 nodes ignored by target only) | `home.a11y.spec.ts` | C | ✅ |
| A1b | Login and Try Now meet AA contrast | `home.a11y.spec.ts` | C | ❌ [[BUG-011-color-contrast]] |
| A2 | Skip link / main landmark | `home.a11y.spec.ts` | C | ❌ [[BUG-005-no-landmarks-skip-link-broken]] |
| A3 | Page has an h1 | `home.a11y.spec.ts` | C | ❌ [[BUG-005-no-landmarks-skip-link-broken]] |
| A4 | Keyboard tab order | — | — | 📝 [[BUG-007-iframe-keyboard-focus]] |
| R1 | No horizontal scroll | `home.responsive.spec.ts` | C M (@mobile) | ✅ C, iPhone / ❌ mobile-chrome [[BUG-004-mobile-horizontal-scroll]] |
| R2 | One row on desktop, stacked on mobile | `home.responsive.spec.ts` | C M (@mobile) | ✅ |
| RS1 | Other widgets appear when one never loads | `home.resilience.spec.ts` | C | ❌ [[BUG-012-widgets-hidden-until-all-load]] |
| VR1 | Full-page and per-widget screenshots | `home.visual.spec.ts` | C (@visual) | ✅ |
| API1 | `/` and each widget return 200 with CSRF; unknown slug returns 404 | `tests/api/widgets.health.spec.ts` | api | ✅ |
| X1 | No uncaught JS errors | `pageErrors` auto fixture (every test) | all | ✅ |
| X2 | No debug console output | — | — | 📝 [[BUG-010-debug-console-logs]] |

**Totals (2026-12-17, v1.94.4-stg):** 146 tests · 128 passed · **15 failed = open bugs** · 3 skipped (@live).

## Not covered yet / ideas
- ⏳ Server-side validation: POST bad data directly with `request` (needs a CSRF token from a GET first).
- ⏳ Rate limiting on repeated submits (ask dev first; touches a real service).
- ⏳ Browser zoom 200% / text-resize (WCAG 1.4.4).
- ⏳ Mobile visual baselines (currently desktop Chromium only).
