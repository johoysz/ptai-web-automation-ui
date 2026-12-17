---
id: BUG-004
tags: [bug, responsive]
status: open
severity: Minor
area: responsive
found: 2026-12-17
build: v1.94.4-stg
env: staging
reported-to-dev: false
---
# BUG-004: Home page scrolls horizontally on Android phones

**Page/component:** [[Home-Page]] · **Found in:** [[2026-12-17-home-page]]

## Details
Before `.loaded` is added, `.widget-container` has `opacity: 0; transform: translateX(100%)`, so it starts
completely off-screen to the right. Mobile Chrome sizes its **layout viewport** from that first layout. On a
Pixel 7 (412px), `innerWidth` and `scrollWidth` become **771px**, so the page can be scrolled and zoomed sideways.

The following were checked and ruled out:
- Turning off the `slideInFromRight` animation or adding `body{overflow-x:hidden}` → still 771px. The cause is the initial transform.
- iPhone 14 (WebKit emulation) → stays at 390px, not affected. Still to verify on a real iOS Safari.

Related: at 412px the container's content box is 332px, but iframes have `min-width: 386px`, so cards extend past their container (right edge 399px). A desktop browser narrowed to 390px also gets a horizontal scrollbar (iframe right edge 394px).

## Steps to reproduce
1. Open `/` on Android Chrome, or in Pixel 7 emulation
2. Swipe horizontally, or read `document.documentElement.scrollWidth`

## Expected
`scrollWidth == clientWidth`, so there's no horizontal scroll.

## Actual
`scrollWidth` 771 vs device width 412.

## Covered by test
`tests/home/home.responsive.spec.ts` (`page does not scroll horizontally`). It fails on the **mobile-chrome** project only.

Tests covering this bug are tagged `@known-bug` and call `await knownBug('BUG-004', …)`. They **fail (red) while the bug exists**. When they turn green, the bug is fixed: set `status: fixed`, then `verified` (see [[Known-Bugs-In-Tests]]).

## Suggested fix
Animate with `opacity` plus a small `translateX(40px)`, not `100%`. Alternatively, put the slide-in on a wrapper with
`overflow: hidden`. On mobile, use `min-width: min(386px, 100%)` for the iframes.
