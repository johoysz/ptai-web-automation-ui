# scripts/

**Purpose:** small Node tools used by CI or maintainers. They are not tests and not framework code.

| Script | What it does | Used by |
|---|---|---|
| `allure-summary.mjs` | Reads `allure-results/` and prints a Markdown summary that separates **NEW failures** from **known product bugs**, and lists known-bug tests that now pass (bug fixed?) | CI: appended to the GitHub Actions job summary |

Rules: plain Node (ESM, no build step); read-only on test output; always exit 0, so the script never hides the real test result.
