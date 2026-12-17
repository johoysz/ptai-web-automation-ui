---
id: BUG-010
tags: [bug, code-quality]
status: open
severity: Trivial
area: code-quality
found: 2026-12-17
build: v1.94.4-stg
env: staging
reported-to-dev: false
---
# BUG-010: Debug console.log left in page script

**Page/component:** [[Home-Page]] / [[Agent-Widget]] · **Found in:** [[2026-12-17-home-page]]

## Details
The home page logs "DOM Content Loaded", the iframe count and every iframe src.

## Steps to reproduce
Open DevTools console on `/`

## Expected
No debug output in production builds.

## Actual
5 debug lines.

## Covered by test
— (exploratory only)

Tests covering this bug are tagged `@known-bug` and call `await knownBug('BUG-010', …)`. They **fail (red) while the bug exists**. When they turn green, the bug is fixed: set `status: fixed`, then `verified` (see [[Known-Bugs-In-Tests]]).

## Suggested fix
Remove the logs or put them behind a debug flag.
