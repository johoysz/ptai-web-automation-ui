---
tags: [app, component]
component-object: src/pages/components/Navbar.ts
updated: 2026-12-17
---
# Navbar

`<div class="navbar" role="navigation" aria-label="Main navigation">`

| Element | Locator | Target |
|---|---|---|
| Brand (logo + "PhysiciansTrust.AI") | `getByRole('link', { name: /PhysiciansTrust\.AI/ })` | `/home` (anonymous → `/login`, [[BUG-008-brand-link-forces-login]]) |
| Logo img | `getByRole('img', { name: 'PhysiciansTrust.AI logo' })` | — |
| Login | `getByRole('link', { name: 'Login' })` (styled as a button) | `/login` → auth provider |
| Skip link | `getByRole('link', { name: 'Skip to main content' })` | `#main-content` (missing) |

Login contrast is 3.86:1 ([[BUG-011-color-contrast]]).
