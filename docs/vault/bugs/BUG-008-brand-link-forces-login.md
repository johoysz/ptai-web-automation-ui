---
id: BUG-008
tags: [bug, navigation]
status: open
severity: Minor
area: navigation
found: 2026-12-17
build: v1.94.4-stg
env: staging
reported-to-dev: false
---
# BUG-008: Brand logo on public page sends anonymous users to Login

**Page/component:** [[Home-Page]] / [[Agent-Widget]] · **Found in:** [[2026-12-17-home-page]]

## Details
The brand link goes to `/home`, which returns 302 → `/login` → the auth provider for anonymous users.

## Steps to reproduce
On `/` while logged out, click the logo

## Expected
Stay on, or return to, the public page `/`.

## Actual
Redirected to the auth provider login.

## Covered by test
tests/home/home.navigation.spec.ts (`brand logo keeps an anonymous user on the public page`)

Tests covering this bug are tagged `@known-bug` and call `await knownBug('BUG-008', …)`. They **fail (red) while the bug exists**. When they turn green, the bug is fixed: set `status: fixed`, then `verified` (see [[Known-Bugs-In-Tests]]).

## Suggested fix
Link to `/` when the user is not authenticated.
