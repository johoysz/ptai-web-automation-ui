---
tags: [app]
updated: 2026-12-17
build: v1.94.4-stg
---
# App Overview — PhysiciansTrust.AI

**What it is:** AI agents for healthcare practices that take on admin work: appointment confirmations,
balance collection, and pre-op prep. Visitors on the public page can try each agent. They enter a name and phone number, and the agent phones them.

## Environments
| Env | URL | Notes |
|---|---|---|
| Staging | https://staging.physicianstrust.ai | Default `BASE_URL`. Footer shows `Build: vX.Y.Z-stg`. |
| Auth | https://auth.physicianstrust.ai | OIDC (Auth0-style `/authorize`). Same tenant for staging. |

## Tech observations
- Server-rendered HTML (Flask-like: CSRF hidden `csrf_token`, `session` cookie). Served via envoy.
- Bootstrap 5.3 CSS from CDN, font *Plus Jakarta Sans*, Google Analytics `G-J0MMX49P44`.
- Static assets are cache-busted with `?v=<build>`.
- **Rate limiting:** the staging edge returns `403 Forbidden` under bursts. A full 5-project run with ~10 workers was blocked part-way through, then recovered within minutes. Keep `WORKERS` at 4 or fewer; `BasePage.goto` reports 403/429 clearly.
- No CSP / X-Frame-Options headers, so widgets can be embedded on other sites (`/iframe_widget/*`).

## Routes known so far
| Route | Anonymous behaviour |
|---|---|
| `/` | Public landing page → [[Home-Page]] |
| `/home` | 302 → `/login` |
| `/login` | 302 → `auth.physicianstrust.ai/authorize` → hosted login page `/u/login` (Auth0 Universal Login) |
| `/iframe_widget/<slug>` | Public widget form → [[Agent-Widget]] (unknown slug → 404) |
| `/robots.txt` | 403 |

## Related
[[Home-Page]] · [[Agent-Widget]] · [[2026-12-17-home-page]]
