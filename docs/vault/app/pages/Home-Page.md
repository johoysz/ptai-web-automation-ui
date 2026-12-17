---
tags: [app, page]
route: /
page-object: src/pages/HomePage.ts
specs: tests/home/
updated: 2026-12-17
build: v1.94.4-stg
---
# Home Page (`/`)

Public landing page: "Meet Your AI Dream Team — Try The Agents Now!"

## Structure (top → bottom)
1. Skip link "Skip to main content" → `#main-content` (target missing, see [[BUG-005-no-landmarks-skip-link-broken]])
2. [[Navbar]] — brand logo + "PhysiciansTrust.AI" (→ `/home`), **Login** button (→ `/login`)
3. Hero — `div.title`, `div.subtitle` (bold lead "AI Agents are your virtual allies,"), `div.description`
   - No `<h1>` and no `<main>` landmark.
4. `.widget-container` — 3 `<iframe>`s, one per [[Agent-Widget]]:
   | iframe title | src |
   |---|---|
   | Patient Engagement | `/iframe_widget/patient_engagement` |
   | Collection Assistance | `/iframe_widget/collection_assistance` |
   | Pre-Operation Assistance | `/iframe_widget/pre_op` |
5. [[Footer]] — "Made with Love in the USA", "Copyright © 2026 PhysiciansTrust.AI", "Build: v1.94.4-stg"

## Ready signal ⚠️
- Initially, `.widget-container` has `opacity: 0; transform: translateX(100%)`, so it's invisible and off-screen.
- The parent page adds `.loaded` after **every** iframe fires `load`. That starts a **0.8 s `slideInFromRight`** animation to `translateX(0)`.
- Positions measured before the animation ends are wrong (the page looks about 2× wider than it is).
- `HomePage.waitForReady()` waits for `.loaded` **and** `getAnimations().finished`.
- If one iframe never loads, the cards never appear ([[BUG-012-widgets-hidden-until-all-load]]).

## Responsive behaviour
- iframe width `calc((100% - 40px) / 3)`, `min-width: 386px`, height 380px, flex-wrap.
- ≥ ~1440px: 3 cards in one row. ~1280px: 2 + 1 (wraps; by design).
- ≤ 768px: one card per row. On Android Chrome, the initial off-screen transform widens the layout viewport to about 771px → [[BUG-004-mobile-horizontal-scroll]].
- Breakpoints in CSS: `> 1200px` 3 per row · `≤ 1200px` 2 per row · `≤ 768px` 1 per row. Every card has `min-width: 386px`.

## Locator strategy
- Navbar via `getByRole('navigation', { name: 'Main navigation' })`.
- Hero via exact text (no headings available).
- Widgets via `page.getByTitle(<iframe title>).contentFrame()`, driven by `src/data/agents.ts`.

## Coverage
[[Home-Page-Test-Plan]]
