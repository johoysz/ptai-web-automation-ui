---
description: Explore a new page, then build its page object, specs and test plan
argument-hint: <PageName> <route>
---
Add automation coverage for the page: $ARGUMENTS

1. Use `ptai-explorer` on the route, unless `docs/vault/app/pages/<PageName>.md` already exists and is current for this build.
2. Use `ptai-test-writer` to create `src/pages/<PageName>.ts`, a fixture, data, `tests/<page>/` specs + README, and `docs/vault/test-plan/<PageName>-Test-Plan.md`.
3. Use `ptai-reviewer` on the new files, and apply its findings.
4. Report the pass/fail counts per project and any new bugs.
