---
id: BUG-002
tags: [bug, validation]
status: open
severity: Minor
area: validation
found: 2026-12-17
build: v1.94.4-stg
env: staging
reported-to-dev: false
---
# BUG-002: Phone rejects common formats with dashes/parentheses

**Page/component:** [[Home-Page]] / [[Agent-Widget]] · **Found in:** [[2026-12-17-home-page]]

## Details
Only digits, spaces and a leading + are allowed.

## Steps to reproduce
Phone = `(555) 123-4567` or `555-123-4567`

## Expected
Accepted (or normalised).

## Actual
Rejected. The only feedback is the native tooltip.

## Covered by test
tests/home/widget.validation.spec.ts

Tests covering this bug are tagged `@known-bug` and call `await knownBug('BUG-002', …)`. They **fail (red) while the bug exists**. When they turn green, the bug is fixed: set `status: fixed`, then `verified` (see [[Known-Bugs-In-Tests]]).

## Suggested fix
Strip `-().` before validating.
