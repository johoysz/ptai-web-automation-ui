# src/utils/

**Purpose:** framework helpers that aren't tied to a single page.

| File | What it does |
|---|---|
| `widget-submit-mock.ts` | `page.route` interception for widget POSTs (ADR-001). Captures the form data and can hold the response. Also has `hangWidget()`, which simulates a widget that never loads. |
| `known-bug.ts` | `await knownBug(id, summary, when?)` annotates a test that covers an open bug. The test still fails until the bug is fixed. When Allure is on, it also adds a `bug` label and a link to the vault note. Throws if the note doesn't exist. |
| `a11y.ts` | `scanA11y()`: axe-core WCAG 2.1 AA scan, attaches the JSON report, filters known issues. `summarize()` for readable diffs. |

Belongs here: pure helpers, mocks and reporters. Not here: locators (→ `pages/`) or test data (→ `data/`).
