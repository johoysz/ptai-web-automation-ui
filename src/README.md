# src/

**Purpose:** everything specs *use*: page objects, fixtures, data, utilities and config. No tests live here.

| Folder | Purpose | Import alias |
|---|---|---|
| `config/` | Typed environment variables | `@config/*` |
| `pages/` | Page objects (one per page) and `components/` (reusable UI parts) | `@pages/*` |
| `fixtures/` | Custom Playwright `test` with page objects, mocks and guards | `@fixtures/*` |
| `data/` | Expected copy, agent list, validation case tables | `@data/*` |
| `utils/` | Framework helpers (network mocks, axe) | `@utils/*` |

Dependency direction: `tests → fixtures → pages → components → data`. Nothing in `src/` imports from `tests/`.
