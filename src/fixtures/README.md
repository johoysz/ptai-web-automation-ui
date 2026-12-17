# src/fixtures/

**Purpose:** a custom Playwright `test` (`test.ts`) that injects ready-to-use objects and applies global guards.
Specs import **only** from here: `import { test, expect } from '@fixtures/test';`

| Fixture | Type | What it does |
|---|---|---|
| `homePage` | on demand | `HomePage` already opened and ready (iframes loaded, animation done) |
| `homePageUnopened` | on demand | `HomePage` not yet navigated, so you can set routes first or open it without waiting |
| `submitMock` | on demand | Intercepts widget POSTs, captures the payload, holds the response until `release()` |
| `pageErrors` | auto | Fails the test on any uncaught JS error |
| `realSubmitGuard` | auto | Aborts and fails any un-mocked widget POST unless the test is tagged `@live` |

Add a fixture for each new page object (`loginPage`, …). Keep fixtures small and composable.

`openSharedHomePage(browser, testInfo)` is a helper, not a fixture. It opens one page in `beforeAll` for read-only data-driven blocks, to stay under staging's rate limit. See `tests/home/widget.validation.spec.ts`.
