---
tags: [convention]
updated: 2026-12-17
---
# Test data

- Expected data lives in `src/data/*.ts`, typed and `as const`. Specs import it and never hard-code copy.
- `agents.ts` is the **single source** for the widgets. A new agent means one new entry, and every spec covers it.
- `validation-cases.ts` has `{ value, valid, why, bug? }`. `valid` is what the **requirement** says, not what the code currently does. `bug` links to a vault note.
- **Never** put real people's names or phone numbers in the repo. Use `555` numbers (`+1555…`) for mocked tests.
- The only real phone is `LIVE_TEST_PHONE`, set in `.env` (git-ignored), and only `@live` tests use it.
- Secrets and credentials go in `.env` or CI secrets, never in the vault.
