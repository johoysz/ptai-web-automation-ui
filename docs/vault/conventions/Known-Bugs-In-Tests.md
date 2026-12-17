---
tags: [convention]
updated: 2026-12-17
---
# Known bugs in tests

Decision: [[ADR-004-known-bugs-fail-red]]

**Rule: a test for an open bug asserts the CORRECT behaviour and FAILS (red) until the bug is fixed.**
We don't hide bugs behind `test.fail()`. A red test means "this part of the product is broken", and CI stays
red until developers fix it. When the fix lands, the test turns green with no code change.

```ts
import { knownBug } from '@utils/known-bug';

test('page has a level-1 heading', { tag: '@known-bug' }, async ({ homePage }) => {
  await knownBug('BUG-005', 'hero title is a <div>, page has no <h1>');
  await expect(homePage.pageHeading).toBeVisible({ timeout: 2_000 });
});
```

- Tag the test `@known-bug` so you can filter it (`--grep @known-bug`) or exclude it (`npm run test:new-failures`).
- `await knownBug()` adds a `bug` annotation (HTML report, UI mode). In CI it also adds an Allure `bug` label and a link to the vault note, so Allure files the failure under **Known product bugs**. Any other failure lands in **NEW failures** ([[ADR-005-allure-ci-report]]).
- `knownBug()` throws if `docs/vault/bugs/BUG-###-*.md` doesn't exist, so every red test is traceable.
- Conditional bugs: `await knownBug('BUG-004', '…', isAndroidChrome())`. Only tag `@known-bug` if the bug applies on every project the test runs on.
- Use a short timeout (about 2 s) on assertions you expect to fail, so known bugs don't slow the run down.
- Run each bug **once**, on Chromium, unless the bug is engine-specific. Re-failing it on 5 browsers is noise.
- Never "fix" a test by asserting the buggy behaviour.
- axe: the general scan ignores only BUG-011's nodes (`knownIssues` with `target`), and a dedicated `@known-bug` test fails for that bug.

## Bug lifecycle
`open` (test red) → developers fix it → test turns green → set `status: fixed` → confirmed on staging → `verified`.
To see only new problems: `npm run test:new-failures` (runs everything except `@known-bug`).
