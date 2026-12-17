---
description: Run tests and hand failures to the ptai-test-healer agent
argument-hint: [spec path or --grep pattern]
---
Run `npx playwright test $ARGUMENTS --reporter=line`. If anything fails that is NOT an annotated `@known-bug` test, or a `@known-bug` test now passes (bug fixed), use the `ptai-test-healer` subagent with the list of failures and their `test-results/` folders. Summarise the classification table it returns.
