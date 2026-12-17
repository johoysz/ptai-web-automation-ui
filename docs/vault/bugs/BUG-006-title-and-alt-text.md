---
id: BUG-006
tags: [bug, content]
status: open
severity: Trivial
area: content/a11y
found: 2026-12-17
build: v1.94.4-stg
env: staging
reported-to-dev: false
---
# BUG-006: Wrong document title; generic widget alt text

**Page/component:** [[Home-Page]] / [[Agent-Widget]] · **Found in:** [[2026-12-17-home-page]]

## Details
`<title>Health Trust AI</title>`. Every widget logo has `alt="Demo Logo"`.

## Steps to reproduce
Look at the browser tab; inspect the widget images

## Expected
The title contains PhysiciansTrust.AI, and alt text describes each agent.

## Actual
Old brand in the title and duplicate generic alt text.

## Covered by test
tests/home/home.layout.spec.ts (`document title reflects the brand`, `widget logos have descriptive alt text`)

Tests covering this bug are tagged `@known-bug` and call `await knownBug('BUG-006', …)`. They **fail (red) while the bug exists**. When they turn green, the bug is fixed: set `status: fixed`, then `verified` (see [[Known-Bugs-In-Tests]]).

## Suggested fix
Update the template.
