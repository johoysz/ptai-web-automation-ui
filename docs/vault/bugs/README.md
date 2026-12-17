# bugs/

**Purpose:** one note per defect or suspected defect found by exploratory or automated testing.

- File name: `BUG-###-short-slug.md`. IDs are sequential; never reuse one.
- Required frontmatter: `id, status, severity, area, found, build, env, reported-to-dev`.
- Always link the page/component note and the test that covers the bug.
- A test that documents an open bug asserts the correct behaviour, is tagged `@known-bug`, and calls `await knownBug('BUG-###', …)`. It fails (red) until the bug is fixed (see [[Known-Bugs-In-Tests]]).
- `Bug-Board.md` lists every bug. Add a row when you create a note.

Create new bugs from `templates/bug.md`, or with the `/log-bug` command.
