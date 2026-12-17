# docs/vault — Obsidian knowledge vault

**Purpose:** persistent context about the app under test, our findings and our conventions, so that
any QA engineer *or* Claude agent can pick up work without re-discovering everything.

- Open this folder in Obsidian ("Open folder as vault"). Start at `00-Index.md`.
- Notes link with `[[Note-Name]]` (file name without `.md`) and carry YAML frontmatter (`tags`, `status`, `updated`).
- Each subfolder has its own `README.md` explaining what goes in it.

**Belongs here:** product knowledge, exploratory notes, bugs, test plans, conventions, decisions.
**Does not belong here:** code, secrets, real patient data or real phone numbers, generated reports.

**Naming:** `Title-Case-With-Dashes.md`; dated notes `YYYY-MM-DD-topic.md`; bugs `BUG-###-short-slug.md`; ADRs `ADR-###-slug.md`.
