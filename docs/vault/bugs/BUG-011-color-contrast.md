---
id: BUG-011
tags: [bug, a11y]
status: open
severity: Minor
area: a11y
found: 2026-12-17
build: v1.94.4-stg
env: staging
reported-to-dev: false
---
# BUG-011: Login and Try Now fail WCAG AA colour contrast

**Page/component:** [[Home-Page]] / [[Agent-Widget]] · **Found in:** [[2026-12-17-home-page]]

## Details
axe `color-contrast`: Login `#367fef` on white = 3.86:1; Try Now white on `#007bff` at 13.3px bold = 3.97:1.

## Steps to reproduce
Run `npm run test:a11y` and open the axe attachment

## Expected
At least 4.5:1 for normal-size text.

## Actual
3.86:1 and 3.97:1.

## Covered by test
tests/home/home.a11y.spec.ts: `Login and Try Now meet WCAG AA contrast` (fails until fixed). The general axe scan ignores **only** these nodes (`knownIssues` target match).

Tests covering this bug are tagged `@known-bug` and call `await knownBug('BUG-011', …)`. They **fail (red) while the bug exists**. When they turn green, the bug is fixed: set `status: fixed`, then `verified` (see [[Known-Bugs-In-Tests]]).

## Suggested fix
Darken the blue, e.g. `#0062cc` (5.0:1), or make the text larger.
