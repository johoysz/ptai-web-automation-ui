---
tags: [adr]
status: accepted
date: 2026-12-17
---
# ADR-001: Mock widget submissions by default

## Context
Submitting an [[Agent-Widget]] form makes the AI agent phone the entered number. If we ran that across
5 browser projects × 3 agents on every run, we would dial real numbers, cost money and spam people.

## Decision
- Tests intercept `POST /iframe_widget/*` with `page.route` (`src/utils/widget-submit-mock.ts`, `submitMock` fixture).
  They assert the payload (name, phone, CSRF) and the UI loading state.
- The auto fixture `realSubmitGuard` **aborts and fails** any un-mocked widget POST, unless the test is tagged `@live`.
- `@live` tests (`widget.live.spec.ts`) make real calls to `LIVE_TEST_PHONE` only. They are serial, never retried, and skipped when the variable isn't set.

## Consequences
- ✅ Safe, fast and deterministic.
- ❌ The server-side outcome (what the user sees after submit) isn't covered unless `@live` is run. Track this in [[BUG-009-submit-feedback]].
