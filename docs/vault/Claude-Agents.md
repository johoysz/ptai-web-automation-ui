---
tags: [tooling]
updated: 2026-12-17
---
# Claude agents & commands

Defined in `.claude/agents/` and `.claude/commands/` at the repo root. Every agent **reads this vault first**
and **writes its results back** here, so knowledge builds up over time.

| Agent | Use it to | Writes to |
|---|---|---|
| `ptai-explorer` | Run an exploratory session on a page or URL (never submits real forms) | `exploratory/`, `app/`, `bugs/` |
| `ptai-test-writer` | Turn vault notes into page objects, data and specs, then run them | `src/`, `tests/`, `test-plan/` |
| `ptai-test-healer` | Diagnose failing or flaky tests from traces; fix locators or log bugs | `src/pages/`, `bugs/` |
| `ptai-reviewer` | Review test code against [[POM]], [[Locators]], [[Tagging]] | report only |

| Command | Does |
|---|---|
| `/explore <url-or-page>` | Runs `ptai-explorer` |
| `/new-page <Name> <route>` | Explore, then write tests for a new page (explorer → writer → reviewer) |
| `/log-bug <summary>` | Creates the next `BUG-###` note from the template and adds it to the board |
| `/vault-sync` | Compares the live build and content with the vault and lists or updates stale notes |
| `/heal [spec]` | Runs the suite and hands failures to `ptai-test-healer` |

A browser for agents: the **Playwright MCP** server (configured in `.mcp.json`) lets agents click through
the real site. Run `claude mcp list` to check that it's connected.
