---
tags: [app, component]
component-object: src/pages/components/Footer.ts
updated: 2026-12-17
---
# Footer

`<footer>` (role `contentinfo`) with three muted spans:
"Made with Love in the USA" · "Copyright © 2026 PhysiciansTrust.AI" · "Build: v1.94.4-stg".

- `Footer.buildVersion()` returns the build under test. Specs attach it as a `build` annotation.
- The build number changes every release, so visual tests **mask** it.
- Use it to tag exploratory notes and bug reports.
