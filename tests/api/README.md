# tests/api/

**Purpose:** fast HTTP-level checks with Playwright's `request` fixture (no browser). They run once, in the `api` project.

- Use them for status codes, redirects, and making sure server-rendered content and CSRF tokens are present.
- These specs import `test` from `@playwright/test` directly, since they don't need page fixtures.
- Never POST to widget endpoints here; that would trigger real calls.
