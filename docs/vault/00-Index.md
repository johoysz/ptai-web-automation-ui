---
tags: [moc]
updated: 2026-12-17
---
# PTAI QA Vault — Index

Knowledge base for the PhysiciansTrust.AI web UI automation. Open `docs/vault/` as an Obsidian vault.
Humans and Claude agents read this **before** writing or changing tests, and update it **after**.

## Application
- [[App-Overview]] — product, environments, auth
- Pages: [[Home-Page]]
- Components: [[Agent-Widget]] · [[Navbar]] · [[Footer]]

## Testing
- Test plans: [[Home-Page-Test-Plan]]
- Exploratory sessions: [[2026-12-17-home-page]]
- Bugs: [[Bug-Board]]

## How we work
- Conventions: [[Locators]] · [[POM]] · [[Tagging]] · [[Test-Data]] · [[Known-Bugs-In-Tests]]
- Decisions: [[ADR-001-mock-widget-submit]] · [[ADR-002-typescript-pom]] · [[ADR-003-tiered-coverage]] · [[ADR-004-known-bugs-fail-red]] · [[ADR-005-allure-ci-report]]
- Templates: `templates/` (bug, exploratory-session, page, component, adr)
- Agents & commands: [[Claude-Agents]]

## Folder map
| Folder | Purpose |
|---|---|
| `app/` | What the product is and how each page/component works (the "spec" we learned). |
| `exploratory/` | Dated exploratory-testing session notes (raw observations). |
| `bugs/` | One note per defect, with status and linked tests. |
| `test-plan/` | Scenarios per page and their coverage by spec files. |
| `conventions/` | Coding/testing rules for this repo. |
| `decisions/` | Architecture Decision Records (why we chose X). |
| `templates/` | Copy-paste note templates (Obsidian Templates plugin compatible). |
