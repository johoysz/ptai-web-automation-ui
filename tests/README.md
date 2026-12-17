# tests/

**Purpose:** spec files only: **what** we verify. One folder per page/feature; `api/` holds browser-less HTTP checks.

| Folder | Covers | Projects |
|---|---|---|
| `home/` | Public landing page `/` and its agent widgets | chromium, firefox, webkit, mobile-chrome, mobile-safari |
| `api/` | Endpoint health (status codes, CSRF present) | `api` (runs once) |
| `__screenshots__/` | Visual baselines (generated; commit them) | chromium |

Rules (enforced by ESLint where possible):
- `import { test, expect } from '@fixtures/test'`. No raw locators, no `waitForTimeout`, no `force`.
- Tag every test; see `docs/vault/conventions/Tagging.md`.
- Naming: `<page>.<aspect>.spec.ts` or `<component>.<aspect>.spec.ts` (e.g. `home.layout.spec.ts`, `widget.validation.spec.ts`).
