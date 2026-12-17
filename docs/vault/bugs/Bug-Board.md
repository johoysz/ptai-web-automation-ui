---
tags: [moc, bug]
updated: 2026-12-17
---
# Bug Board

Status values: `open` → `reported` → `fixed` → `verified` (or `wont-fix`). Update the frontmatter on each bug note.
With the Dataview plugin, the table below is generated automatically:

```dataview
TABLE severity, area, status, build FROM "bugs" WHERE id SORT id ASC
```

Static copy (kept for readers without Dataview):

| ID | Title | Severity | Area | Status |
|---|---|---|---|---|
| [[BUG-001-phone-accepts-spaces\|BUG-001]] | Phone field accepts only spaces / too few digits | Major | validation | open |
| [[BUG-002-phone-rejects-common-formats\|BUG-002]] | Phone rejects common formats with dashes/parentheses | Minor | validation | open |
| [[BUG-003-name-rejects-real-names\|BUG-003]] | Name rejects apostrophes, hyphens and 3-part names | Minor | validation | open |
| [[BUG-004-mobile-horizontal-scroll\|BUG-004]] | Home page scrolls horizontally on Android phones (layout viewport 771px) | Minor | responsive | open |
| [[BUG-005-no-landmarks-skip-link-broken\|BUG-005]] | Skip link target missing; no h1 / main landmark | Minor | a11y | open |
| [[BUG-006-title-and-alt-text\|BUG-006]] | Wrong document title; generic widget alt text | Trivial | content/a11y | open |
| [[BUG-007-iframe-keyboard-focus\|BUG-007]] | Keyboard focus stops on each iframe element before its fields | Trivial | a11y | open |
| [[BUG-008-brand-link-forces-login\|BUG-008]] | Brand logo on public page sends anonymous users to Login | Minor | navigation | open |
| [[BUG-009-submit-feedback\|BUG-009]] | Submit locks the button for 80 s, with no clear success/error message | Major | ux | open |
| [[BUG-010-debug-console-logs\|BUG-010]] | Debug console.log left in page script | Trivial | code-quality | open |
| [[BUG-011-color-contrast\|BUG-011]] | Login and Try Now fail WCAG AA colour contrast | Minor | a11y | open |
| [[BUG-012-widgets-hidden-until-all-load\|BUG-012]] | All agent cards stay invisible if any one widget fails to load | Major | resilience | open |
