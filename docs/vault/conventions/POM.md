---
tags: [convention]
updated: 2026-12-17
---
# Page Object Model (POM + components + fixtures)

Decision: [[ADR-002-typescript-pom]]

## Layers
```
tests/<page>/*.spec.ts           WHAT we verify: assertions only, no selectors
        │  uses fixtures
src/fixtures/test.ts             builds and opens page objects, mocks, guards
        │
src/pages/<Page>.ts              WHERE things are, and HOW a user acts on one page
        │  composes
src/pages/components/<C>.ts      reusable UI parts (Navbar, Footer, AgentWidget)
        │  reads
src/data/*.ts                    expected copy, agent list, validation tables
```

## Rules
1. Specs never call `page.locator(...)` (ESLint `playwright/no-raw-locators`). Add a locator or method to the page object instead.
2. Page objects expose `readonly` **locators** and **user-intent methods** (`fillAndSubmit`), not low-level clicks scattered around.
3. Page objects don't `expect()`. Return state (`isValid()`, `widgetLayout()`) and let the spec assert it.
4. One class per page; a piece used on 2+ pages, or repeated, becomes a component.
5. Pages extend `BasePage` (navbar, footer, `goto`, `waitForReady`). Override `waitForReady` with the page's real "ready" signal.
6. Specs get page objects from **fixtures** (`async ({ homePage }) =>`), never with `new`. Use `homePageUnopened` when routes must be set before navigation. Read-only data-driven blocks may share a page with `openSharedHomePage()` in `beforeAll`, because staging rate-limits by volume.
7. Data-driven over copy-paste: loop over `AGENTS` / case tables.

## Adding a new page
1. Explore it and write `app/pages/<Page>.md` (use `templates/page.md`).
2. Create `src/pages/<Page>.ts` extending `BasePage`.
3. Register a fixture in `src/fixtures/test.ts`.
4. Create `tests/<page>/` with specs and a `README.md`.
5. Add `test-plan/<Page>-Test-Plan.md`.
