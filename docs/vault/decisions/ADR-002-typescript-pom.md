---
tags: [adr]
status: accepted
date: 2026-12-17
---
# ADR-002: TypeScript + POM with components and fixtures

## Context
We need a framework that stays maintainable as more pages are added (login, the authenticated app).

## Options
1. Specs with inline locators: fast to start, but brittle and full of duplication.
2. **POM + component objects + Playwright fixtures**: the pattern Playwright's docs recommend.
3. Screenplay (actors/tasks/questions): very flexible, but heavy for a team and app of this size.

## Decision
Option 2, in TypeScript (`strict`), with path aliases (`@pages`, `@fixtures`, `@data`, `@utils`, `@config`).
ESLint `eslint-plugin-playwright` enforces it (no raw locators in specs, no sleeps, no force).
Details: [[POM]].

## Consequences
- Locator changes are made in one place. Specs read like requirements.
- There's a small upfront cost per page (class + fixture). Revisit Screenplay if there are more than ~15 pages or multi-role flows.
