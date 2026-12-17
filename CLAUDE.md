# CLAUDE.md — PTAI Web UI Automation

Playwright + TypeScript UI tests for https://staging.physicianstrust.ai (PhysiciansTrust.AI).

## Context lives in the vault
`docs/vault/` is an Obsidian vault and the project's memory. **Read `docs/vault/00-Index.md` first**, then the
notes for the page you're working on. **Write findings back** (app facts, bugs, test-plan rows). Don't keep
knowledge only in chat.

## Golden rules
1. **Never trigger a real agent call.** Widget form POSTs must be mocked (`submitMock` fixture, ADR-001).
   The `realSubmitGuard` fixture fails un-mocked POSTs. Real calls are only allowed in `@live` tests, with `LIVE_TEST_PHONE`.
2. POM + components + fixtures (`docs/vault/conventions/POM.md`). Specs contain no raw locators; page objects contain no `expect`.
3. Locators: role, then label, then title, then exact text; CSS only inside page objects (`conventions/Locators.md`).
4. No `waitForTimeout` and no `force: true`. Use real ready signals (see `HomePage.waitForReady`: `.loaded` + animation finished).
5. Data-driven from `src/data/`. Tag every test (`conventions/Tagging.md`).
6. Open bugs: the test asserts the CORRECT behaviour, is tagged `@known-bug`, calls `await knownBug('BUG-###', …)`, and **fails until fixed** (ADR-004). Never use `test.fail()`. Keep a note in `docs/vault/bugs/`.
7. Tiered coverage (ADR-003): untagged tests run on Chromium only. Add `@cross-browser` / `@mobile` only when another engine or viewport can find a different bug.
8. Every folder has a `README.md` describing its purpose. Keep it current when you add files or folders.
   **Exception:** never create `.github/README.md` or `docs/README.md`. GitHub would show it as the repo homepage instead of the root `README.md`. Document `.github/` in `.github/workflows/README.md`.

## Commands
```bash
npm run check                 # typecheck + lint
npm test                      # all projects (api, chromium, firefox, webkit, mobile-chrome, mobile-safari)
npm run test:chromium         # quickest full run
npm run test:smoke            # @smoke only
npm run test:new-failures     # everything except @known-bug, to spot NEW regressions
npx playwright test --grep @visual --update-snapshots   # refresh visual baselines (intentional changes only)
npm run report                # open HTML report (local)
# Allure 3 report: generated in CI only (artifact `allure-report`, history via cache). Local debug: ALLURE=true npx playwright test && npx allure generate allure-results --open
```

## Agents & commands
`.claude/agents/`: `ptai-explorer`, `ptai-test-writer`, `ptai-test-healer`, `ptai-reviewer`.
`.claude/commands/`: `/explore`, `/new-page`, `/log-bug`, `/vault-sync`, `/heal`.
The Playwright MCP server is configured in `.mcp.json`.
