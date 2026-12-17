---
id: BUG-007
tags: [bug, a11y]
status: open
severity: Trivial
area: a11y
found: 2026-12-17
build: v1.94.4-stg
env: staging
reported-to-dev: false
---
# BUG-007: Keyboard focus stops on each iframe element before its fields

**Page/component:** [[Home-Page]] / [[Agent-Widget]] · **Found in:** [[2026-12-17-home-page]]

## Details
Tab order: brand → Login → iframe → iframe → iframe → (fields). Each iframe is a separate tab stop.

## Steps to reproduce
Tab through `/` from the top

## Expected
Focus goes straight into the first field of each card.

## Actual
Extra invisible tab stops.

## Covered by test
— (exploratory only)

Tests covering this bug are tagged `@known-bug` and call `await knownBug('BUG-007', …)`. They **fail (red) while the bug exists**. When they turn green, the bug is fixed: set `status: fixed`, then `verified` (see [[Known-Bugs-In-Tests]]).

## Suggested fix
Consider `tabindex="-1"` on the iframes, or render the widgets inline.
