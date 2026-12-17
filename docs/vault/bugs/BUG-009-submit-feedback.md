---
id: BUG-009
tags: [bug, ux]
status: open
severity: Major
area: ux
found: 2026-12-17
build: v1.94.4-stg
env: staging
reported-to-dev: false
---
# BUG-009: Submit locks the button for 80 s, with no clear success/error message

**Page/component:** [[Home-Page]] / [[Agent-Widget]] · **Found in:** [[2026-12-17-home-page]]

## Details
`handleButtonLoading` re-enables the button after `80000` ms, but the comment says 3 s. The visible outcome depends on the server response (not yet observed, because live calls are opt-in).

## Steps to reproduce
Submit a valid lead

## Expected
A clear confirmation ("We're calling you now") or an error message.

## Actual
Spinner only. Needs confirmation with a `@live` run.

## Covered by test
Not covered yet: no test asserts a success or error message.
Related: `widget.submit.spec.ts` (loading state only) and `widget.live.spec.ts` (server status only). Add an assertion after the first `@live` run shows what the real response looks like.

Tests covering this bug are tagged `@known-bug` and call `await knownBug('BUG-009', …)`. They **fail (red) while the bug exists**. When they turn green, the bug is fixed: set `status: fixed`, then `verified` (see [[Known-Bugs-In-Tests]]).

## Suggested fix
Show explicit success/error states and pick the right timeout.
