---
id: BUG-003
tags: [bug, validation]
status: open
severity: Minor
area: validation
found: 2026-12-17
build: v1.94.4-stg
env: staging
reported-to-dev: false
---
# BUG-003: Name rejects apostrophes, hyphens and 3-part names

**Page/component:** [[Home-Page]] / [[Agent-Widget]] · **Found in:** [[2026-12-17-home-page]]

## Details
Name pattern allows letters with at most one space.

## Steps to reproduce
Name = `O'Brien`, `Mary-Jane`, `John Paul Doe`

## Expected
Accepted, since these are real names.

## Actual
Rejected.

## Covered by test
tests/home/widget.validation.spec.ts

Tests covering this bug are tagged `@known-bug` and call `await knownBug('BUG-003', …)`. They **fail (red) while the bug exists**. When they turn green, the bug is fixed: set `status: fixed`, then `verified` (see [[Known-Bugs-In-Tests]]).

## Suggested fix
Allow `'` `-` and multiple single-spaced parts.
