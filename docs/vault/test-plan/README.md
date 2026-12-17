# test-plan/

**Purpose:** one test plan per page/feature: the list of scenarios and which spec file covers each one.
This is how we see coverage gaps at a glance.

- File name: `<Page-Name>-Test-Plan.md`
- Each row has an ID (H1, V2, …), the scenario, the spec file, the tags, and a status emoji.
- Update the row whenever a spec is added or changed, or a bug is fixed.
- The `ptai-test-writer` agent keeps this file in sync.
