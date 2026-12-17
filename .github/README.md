# .github/

**Purpose:** CI configuration.

- `workflows/e2e.yml` runs on push to `main`, on PRs, on weekday nights, and manually (with an optional `grep` tag filter).
- **Single job** (no sharding), guarded by a `concurrency` group: staging rate-limits by request volume (403), so suites must never overlap.
- Steps: typecheck + lint, then Playwright (all tiers, see ADR-003), then the **Allure 3 report** with history, then the job summary, then artifacts.
- `@live` is always excluded (no real calls from CI).
- `@visual` is excluded until Linux baselines are committed (screenshots differ between operating systems).
- The job is **red while any `@known-bug` test fails** (ADR-004). Read the job summary: "NEW failures: 0" means nothing new broke.

## Artifacts per run
| Artifact | Contents | Kept |
|---|---|---|
| `allure-report` | Single-file Allure report (`index.html`): download, unzip, open | 30 days |
| `playwright-report` | Playwright HTML report + `test-results/` (traces, videos) | 14 days |

Allure history (`allure-history/history.jsonl`) is restored and saved with `actions/cache` per branch, falling back to `main`.
Nothing is deployed or hosted (ADR-005).
