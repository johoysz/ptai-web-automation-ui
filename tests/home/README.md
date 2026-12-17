# tests/home/

**Purpose:** specs for the public home page `/` and the three agent widgets embedded in it.
Vault: `docs/vault/app/pages/Home-Page.md` · Plan: `docs/vault/test-plan/Home-Page-Test-Plan.md`

| Spec | What it verifies | Tags |
|---|---|---|
| `home.layout.spec.ts` | Navbar, hero copy, 3 widgets and their content, footer, title | @smoke @regression |
| `home.navigation.spec.ts` | Login → auth provider; brand link | @regression @smoke |
| `widget.validation.spec.ts` | Form contract identical across agents; required fields + name/phone case tables on one widget (no submit) | @regression @cross-browser |
| `widget.submit.spec.ts` | Mocked POST payload, loading/disabled state, widgets independent | @regression @smoke |
| `widget.live.spec.ts` | **Real** submit (phones `LIVE_TEST_PHONE`). Opt-in only | @live |
| `home.a11y.spec.ts` | axe scan, labels, skip link, h1 | @a11y |
| `home.responsive.spec.ts` | No horizontal scroll; row vs stacked layout | @regression |
| `home.resilience.spec.ts` | Cards still appear when one widget hangs | @regression |
| `home.visual.spec.ts` | Screenshot baselines (desktop Chromium) | @visual |

Tests tagged `@known-bug` assert the correct behaviour, so they **fail until the bug is fixed** (ADR-004).
Where each test runs is decided by tags (ADR-003). Untagged tests run on Chromium only.
