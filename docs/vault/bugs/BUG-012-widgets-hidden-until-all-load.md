---
id: BUG-012
tags: [bug, resilience]
status: open
severity: Major
area: resilience
found: 2026-12-17
build: v1.94.4-stg
env: staging
reported-to-dev: false
---
# BUG-012: All agent cards stay invisible if any one widget fails to load

**Page/component:** [[Home-Page]] / [[Agent-Widget]] · **Found in:** [[2026-12-17-home-page]]

## Details
`.widget-container` starts with `opacity: 0; transform: translateX(100%)`. It only appears once the page script
counts a `load` event from **every** iframe, which adds `.loaded`. So if one widget is slow or hangs (server
slowness, a network blip, a blocked request), the whole product demo stays hidden, even though the other two
widgets are ready. There's no timeout or fallback.

Also, the listeners are attached on `DOMContentLoaded`. In theory, an iframe that finishes before that would never be counted.

## Steps to reproduce
1. Block or hang `/iframe_widget/pre_op` (DevTools → Network request blocking can't hang a request; use the automated test)
2. Open `/`

## Expected
The loaded widgets appear. The failed one shows an error or placeholder.

## Actual
Nothing appears below the hero text.

## Covered by test
`tests/home/home.resilience.spec.ts` (`other widgets still appear when one widget never loads`), tagged `@known-bug` (fails until fixed).

Tests covering this bug are tagged `@known-bug` and call `await knownBug('BUG-012', …)`. They **fail (red) while the bug exists**. When they turn green, the bug is fixed: set `status: fixed`, then `verified` (see [[Known-Bugs-In-Tests]]).

## Suggested fix
Show each card when *its own* iframe loads, or add a timeout fallback (for example, show the container after 3 s anyway).
