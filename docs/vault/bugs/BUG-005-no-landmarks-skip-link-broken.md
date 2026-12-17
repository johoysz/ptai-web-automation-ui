---
id: BUG-005
tags: [bug, a11y]
status: open
severity: Minor
area: a11y
found: 2026-12-17
build: v1.94.4-stg
env: staging
reported-to-dev: false
---
# BUG-005: Skip link target missing; no h1 / main landmark

**Page/component:** [[Home-Page]] / [[Agent-Widget]] · **Found in:** [[2026-12-17-home-page]]

## Details
The skip link points to `#main-content`, which is not in the DOM. The hero title is a `<div>`.

## Steps to reproduce
Press Tab once on `/`, then Enter on "Skip to main content"

## Expected
Focus moves to the main content, and the page has an `<h1>` and a `<main>`.

## Actual
Nothing happens. Screen readers find no headings or main landmark.

## Covered by test
tests/home/home.a11y.spec.ts (`skip link`, `level-1 heading`)

Tests covering this bug are tagged `@known-bug` and call `await knownBug('BUG-005', …)`. They **fail (red) while the bug exists**. When they turn green, the bug is fixed: set `status: fixed`, then `verified` (see [[Known-Bugs-In-Tests]]).

## Suggested fix
Wrap the content in `<main id="main-content">` and make the title an `<h1>`.
