---
id: BUG-001
tags: [bug, validation]
status: open
severity: Major
area: validation
found: 2026-12-17
build: v1.94.4-stg
env: staging
reported-to-dev: false
---
# BUG-001: Phone field accepts only spaces / too few digits

**Page/component:** [[Home-Page]] / [[Agent-Widget]] · **Found in:** [[2026-12-17-home-page]]

## Details
Pattern `^\+?[0-9 ]{7,15}$` counts spaces as digits.

## Steps to reproduce
1. Open `/` → any widget
2. Phone = `       ` (7 spaces) or `1 2 3 4`
3. Check `#phone.validity.valid`

## Expected
Rejected. The title promises *7 to 15 digits*.

## Actual
Accepted, so the form can be submitted with no usable number.

## Covered by test
tests/home/widget.validation.spec.ts (`only spaces`, `4 digits padded`)

Tests covering this bug are tagged `@known-bug` and call `await knownBug('BUG-001', …)`. They **fail (red) while the bug exists**. When they turn green, the bug is fixed: set `status: fixed`, then `verified` (see [[Known-Bugs-In-Tests]]).

## Suggested fix
Count digits only, e.g. `^\+?(?:\d ?){7,15}$`, and validate on the server.
