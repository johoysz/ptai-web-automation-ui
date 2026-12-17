---
tags: [adr]
status: accepted
date: 2026-12-17
---
# ADR-004: Tests for open bugs fail red

## Context
First we used `test.fail()`: bug tests "passed" while the bug existed. In UI mode and the report, 140 of 535
tests looked green even though they were confirming broken behaviour, and the bugs weren't visible.

## Options
1. `test.fail()`: green CI, but bugs are hidden.
2. **Let them fail**: bugs are clearly visible, and CI stays red until they're fixed.
3. `test.fixme()`: skipped, never re-checked.

## Decision
Option 2 (user's choice). The test asserts the correct behaviour, is tagged `@known-bug`, and calls
`await knownBug('BUG-###', …)` to annotate the failure with its vault note.

## Consequences
- The product's real state is visible: red = broken, and it goes green automatically when fixed.
- CI is red while any bug is open. To spot **new** regressions among known ones, check that the failures
  are all `@known-bug`, or run `npm run test:new-failures`.
- Each bug should fail **once** (see [[ADR-003-tiered-coverage]]) to keep the red list readable.
