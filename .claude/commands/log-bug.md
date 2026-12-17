---
description: Create the next BUG-### note in the vault from the template
argument-hint: <short summary of the defect>
---
Create a bug note for: $ARGUMENTS

1. Find the next free ID in `docs/vault/bugs/`.
2. Copy `docs/vault/templates/bug.md` to `docs/vault/bugs/BUG-###-<slug>.md`. Fill in the steps, expected, actual, build (from the live footer), env and severity. Ask the user anything you can't determine.
3. Link the relevant page/component notes and add a row to `docs/vault/bugs/Bug-Board.md`.
4. If a test should cover it, propose a `@known-bug` test that asserts the correct behaviour and calls `await knownBug('BUG-###', …)`. It will fail until the bug is fixed (see `conventions/Known-Bugs-In-Tests.md`).
