---
tags: [convention]
updated: 2026-12-17
---
# Test tags & coverage tiers

Use Playwright's native `{ tag: [...] }` option, not tags in the title.

| Tag | Meaning | Run with |
|---|---|---|
| `@smoke` | Critical path; fast. Runs on **every** browser project | `npm run test:smoke` |
| `@regression` | Full functional coverage | `npm run test:regression` |
| `@cross-browser` | Also run on Firefox + WebKit (engine-sensitive, e.g. regex validation) | — |
| `@mobile` | Also run on Pixel 7 + iPhone 14 (layout, responsive) | — |
| `@a11y` | Accessibility checks | `npm run test:a11y` |
| `@visual` | Screenshot comparison (desktop Chromium) | `npm run test:visual` |
| `@api` | Browser-less HTTP checks (`api` project) | `npx playwright test --project=api` |
| `@known-bug` | Asserts correct behaviour of an OPEN bug, so it **fails until fixed** | `--grep @known-bug` |
| `@live` | **Real side effects** (real phone call). Opt-in, never in CI | `npm run test:live` |

## Coverage tiers ([[ADR-003-tiered-coverage]])
| Project | Runs |
|---|---|
| `chromium` | Everything |
| `firefox`, `webkit` | `@smoke` + `@cross-browser` |
| `mobile-chrome`, `mobile-safari` | `@smoke` + `@mobile` |
| `api` | `tests/api/**` |

An untagged test runs on Chromium only. To widen a test, add `@cross-browser` or `@mobile`, with a reason.
A CLI `--grep` is combined with the project's filter. For example, `--grep @smoke` runs the smoke tests on every project.
