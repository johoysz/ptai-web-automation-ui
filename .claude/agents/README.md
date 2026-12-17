# .claude/agents/

**Purpose:** project-specific Claude Code subagents. Each one is a Markdown file whose frontmatter sets its
`name`, `description` (when Claude should use it), `tools` and `model`. The body is its system prompt.

| Agent | Role | Edits code? |
|---|---|---|
| `ptai-explorer` | Exploratory testing → vault notes and bugs | Vault only |
| `ptai-test-writer` | Vault notes → page objects, data, specs → run → update test plan | Yes |
| `ptai-test-healer` | Failing/flaky tests → classify → fix the test layer or log a bug | Yes |
| `ptai-reviewer` | Review against conventions | No (read-only) |

**How to use:** ask naturally ("use ptai-explorer on the login page"), or use the slash commands in `.claude/commands/`.
Manage agents with `/agents` in Claude Code.

**Rules for editing agents:** keep every agent pointed at `docs/vault/` (read first, write back) and keep the
safety rule against submitting real widget forms.
