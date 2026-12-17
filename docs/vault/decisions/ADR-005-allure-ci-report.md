---
tags: [adr]
status: accepted
date: 2026-12-18
---
# ADR-005: Allure 3 report as a CI artifact, with history

## Context
The Playwright HTML report is great for debugging, but it has no trends, and it doesn't separate known bugs from new failures.
That separation matters because known bugs keep CI red ([[ADR-004-known-bugs-fail-red]]).

## Decision
- **Allure 3** (npm `allure` + `allure-playwright` reporter). It needs no Java.
- **CI artifact only**, not deployed or hosted: the report contains staging URLs, screenshots and bug details for a healthcare product.
  It is built as a **single self-contained `index.html`**, so it opens from disk.
- **History** in `allure-history/history.jsonl`, carried between runs with `actions/cache` (last 30 runs).
- **Categories** (`allurerc.mjs`): "Known product bugs", grouped by `bug` label and set by `await knownBug()`, and "NEW failures".
  Each known bug links to its vault note on GitHub.
- A **job summary** (`scripts/allure-summary.mjs`) shows NEW failures, known bugs, and fixed-bug candidates on the run page.
- The reporter is on when `CI=true`. Set `ALLURE=true` locally to debug the report.
- CI moved from 3 shards to **one job + a concurrency group**, to stay under the staging rate limit.

## Consequences
- To view the report, download the artifact. Hosting can be added later (a private bucket, or Pages on GitHub Enterprise).
- The `knownBug()` helper is now `async` (`await knownBug(...)`), because Allure only reads runtime labels through its API.
- History is per branch, falling back to `main`. A cache eviction (7 days unused) resets trends.
