# app/

**Purpose:** describes the application under test as we understand it — the "living spec".

- `App-Overview.md` — product, environments, authentication, global facts.
- `pages/` — one note per page/route (URL, structure, ready signal, locator strategy).
- `components/` — one note per reusable UI piece (navbar, widgets, modals...).

**Belongs here:** facts about how the app behaves. **Not here:** opinions about defects (→ `bugs/`), raw session notes (→ `exploratory/`).

Each page/component note links to its page object in `src/pages/` and to the specs that cover it.
Use `templates/page.md` / `templates/component.md`.
