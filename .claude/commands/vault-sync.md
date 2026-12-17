---
description: Check the vault against the live app/build and update stale notes
---
1. Read the current build from the footer of `$BASE_URL` (default https://staging.physicianstrust.ai). Compare it with the `build:` frontmatter in `docs/vault/app/**`.
2. For each page and component note, check the live content (copy, routes, form contract, regexes) against the note and against `src/data/*`.
3. List the differences. Update the notes and the `build`/`updated` frontmatter for facts that changed. Don't touch test code; suggest using `ptai-test-healer` if the data files need changes.
4. For each open bug in `docs/vault/bugs/`, re-check quickly whether it still reproduces, without submitting forms. Report any that look fixed.
