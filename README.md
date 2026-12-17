# PTAI Web UI Automation

End-to-end UI tests for **PhysiciansTrust.AI**, written in [Playwright](https://playwright.dev) and TypeScript.
Default target: https://staging.physicianstrust.ai

## Quick start
```bash
npm ci
npx playwright install --with-deps
cp .env.example .env          # optional: override BASE_URL, etc.
npm run test:chromium
npm run report
```

## Project map
| Path | Purpose |
|---|---|
| [`src/`](src/README.md) | Framework code used by specs |
| ├ [`src/config/`](src/config/README.md) | Typed env vars (`BASE_URL`, `LIVE_TEST_PHONE`, …) |
| ├ [`src/pages/`](src/pages/README.md) | Page objects (one per page) |
| ├ [`src/pages/components/`](src/pages/components/README.md) | Reusable UI component objects (Navbar, Footer, AgentWidget) |
| ├ [`src/fixtures/`](src/fixtures/README.md) | Custom `test` with page objects, mocks and safety guards |
| ├ [`src/data/`](src/data/README.md) | Expected content and data-driven case tables |
| └ [`src/utils/`](src/utils/README.md) | Helpers: network mock, axe scanner |
| [`tests/`](tests/README.md) | Specs only, one folder per page |
| ├ [`tests/home/`](tests/home/README.md) | Home page + agent widgets |
| └ [`tests/api/`](tests/api/README.md) | Browser-less HTTP checks |
| [`docs/vault/`](docs/vault/README.md) | **Obsidian vault**: app knowledge, exploratory notes, bugs, test plans, conventions, ADRs |
| [`.claude/agents/`](.claude/agents/README.md) | Custom Claude Code subagents (explorer, writer, healer, reviewer) |
| [`.claude/commands/`](.claude/README.md) | Slash commands (`/explore`, `/new-page`, `/log-bug`, `/vault-sync`, `/heal`) |
| [`.github/workflows/`](.github/workflows/README.md) | CI pipeline (GitHub Actions) |
| [`scripts/`](scripts/README.md) | CI helper scripts (Allure job summary) |
| `allurerc.mjs` | Allure 3 report config: categories, history |
| `CLAUDE.md` | Rules Claude follows in this repo |

## Design
**POM + component objects + fixtures** (see `docs/vault/conventions/POM.md`, ADR-002):
```
tests/*.spec.ts  →  src/fixtures/test.ts  →  src/pages/*Page.ts  →  src/pages/components/*  →  src/data/*
 (what to check)     (wiring & guards)        (where/how, per page)   (reusable UI parts)        (expected data)
```

## Projects & tags
Tiered coverage: every test runs where it can find a different bug (ADR-003).

| Project | Runs |
|---|---|
| `chromium` (1440×900) | Everything |
| `firefox`, `webkit` (1440×900) | `@smoke` + `@cross-browser` |
| `mobile-chrome` (Pixel 7), `mobile-safari` (iPhone 14) | `@smoke` + `@mobile` |
| `api` | Browser-less HTTP checks |

Tags: `@smoke @regression @cross-browser @mobile @a11y @visual @api @known-bug @live`. See `docs/vault/conventions/Tagging.md`.

## Reports
| Report | Where | Best for |
|---|---|---|
| Playwright HTML | Locally with `npm run report`; in CI as the `playwright-report` artifact | Debugging a failure: trace, screenshots, video |
| **Allure 3** | **CI only**: the `allure-report` artifact, one self-contained `index.html` | Trends/history across runs; failures split into **Known product bugs** (linked to vault notes) and **NEW failures** |
| Job summary | The GitHub Actions run page | At a glance: NEW failures vs known bugs, and known-bug tests now passing |

The Allure history is carried between CI runs with `actions/cache` (`allure-history/history.jsonl`, last 30 runs).
Config: `allurerc.mjs`. Decision: `docs/vault/decisions/ADR-005-allure-ci-report.md`.

## ⚠️ Real phone calls
Submitting an agent widget makes the AI **phone the number**. All tests mock the submit. `@live` tests run
only when `LIVE_TEST_PHONE` is set: `LIVE_TEST_PHONE=+1… npm run test:live`.

## Known bugs
Tests for open bugs assert the **correct** behaviour, so they **fail (red) until developers fix the bug**, then turn
green by themselves. They're tagged `@known-bug`, and each failure is annotated with its bug ID. CI stays red while bugs
are open. To check for *new* regressions only: `npm run test:new-failures`. See `docs/vault/bugs/Bug-Board.md`.
