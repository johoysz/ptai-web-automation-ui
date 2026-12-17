---
tags: [adr]
status: accepted
date: 2026-12-17
---
# ADR-003: Tiered browser coverage

## Context
The first version ran every test on all 5 browser projects: **535 tests**. 70% of them were validation cases
(3 widgets × 25 cases × 5 browsers), and much of that repeated identical checks:
- The 3 widgets share one HTML template (diffed), so running the cases 3 times tests the same regex.
- Form rules and copy don't change by viewport, so re-checking them on phones adds no information.
- The volume also triggered the staging rate limit (403s).

## Decision
Run each test where it can find a different bug:
- `chromium`: full suite.
- `firefox`/`webkit`: `@smoke` + `@cross-browser` (regex `pattern` support differs between engines).
- Mobile: `@smoke` + `@mobile` (layout/responsive).
- Validation: one **contract test** proves all widgets have identical form rules. The full case table then runs on one widget.
- Known-bug cases run once (Chromium), unless the bug is engine-specific.

Implemented with per-project `grep` in `playwright.config.ts`.

## Consequences
- 535 → **146 tests**, about 10 min → about 1.6 min, no 403s, and a readable report.
- Bug-finding power is unchanged: each removed test duplicated a remaining one.
- Contributors must tag a test to widen it. Untagged tests run on Chromium only.
- If a client requires browser certification, run `npx playwright test --project=<browser> --grep @regression` and consider adding a "certify" project with no grep.
