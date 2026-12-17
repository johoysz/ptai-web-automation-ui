# src/pages/components/

**Purpose:** component objects for UI pieces that are reused or repeated (navbar, footer, agent widget card).
Page objects **compose** these instead of duplicating locators.

- A component is scoped to a root (a locator or an iframe's `contentFrame()`), so every locator inside it is relative.
- `AgentWidget` takes an `Agent` from `src/data/agents.ts`, so one class covers every agent card.
- Naming: `PascalCase.ts`. Vault note: `docs/vault/app/components/<Component>.md`.
