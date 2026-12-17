# src/pages/

**Purpose:** Page Object Model. One class per page or route: **where** elements are and **how** a user acts on them.

- Belongs here: `readonly` locators, user-intent methods (`goto`, `fillAndSubmit`), and state getters (`isValid`, `widgetLayout`).
- Not here: `expect()` assertions (those go in specs), test data (`src/data/`), or tests.
- Every page extends `BasePage` (shared navbar/footer, `goto()`, `waitForReady()`).
- Naming: `PascalCasePage.ts` → `class PascalCasePage`. Vault note: `docs/vault/app/pages/<Page>.md`.

```ts
export class LoginPage extends BasePage {
  readonly path = '/login';
  readonly email = this.page.getByLabel('Email');
}
```
Then register a fixture in `src/fixtures/test.ts`. See `docs/vault/conventions/POM.md`.
