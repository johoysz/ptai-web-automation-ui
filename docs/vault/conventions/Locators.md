---
tags: [convention]
updated: 2026-12-17
---
# Locator conventions

Priority (most to least preferred):
1. `getByRole(role, { name })`, which matches what users and assistive tech see
2. `getByLabel` for form fields
3. `getByTitle` for iframes, e.g. `page.getByTitle('Patient Engagement').contentFrame()`
4. `getByText(..., { exact: true })` for static copy when no role exists (the hero has no headings)
5. `getByTestId` — none exist yet; ask devs to add `data-testid` for tricky elements
6. CSS: last resort, **only inside page objects**, with a comment explaining why

## Do / don't
- ✅ Web-first assertions (`await expect(locator).toBeVisible()`), which auto-retry.
- ❌ `page.waitForTimeout()` (lint error). Wait for a real signal instead, such as `HomePage.waitForReady`.
- ❌ `{ force: true }` (lint error). If an element can't be clicked, that's a bug or a wrong wait.
- ❌ Locating the submit button by name. Its text is cleared while loading, so use `button[type=submit]`.
- ❌ XPath, nth-child chains, or generated class names.

## Iframes
Locate the `<iframe>` element by its `title`, then call `.contentFrame()`. Every widget locator is scoped to that frame.
The widgets are same-origin, so axe and `evaluate` work inside them.
