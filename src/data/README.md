# src/data/

**Purpose:** typed test data and expected content. Specs and page objects read from here, so copy and data changes are made in one place.

| File | Contents |
|---|---|
| `agents.ts` | The AI agent widgets: slug, iframe title, heading, subtitle, logo. Drives parametrised tests. |
| `home-content.ts` | Expected home-page copy (hero, footer patterns). |
| `validation-cases.ts` | Name/phone `{ value, valid, why, bug? }` tables, plus `VALID_LEAD`. |

Rules: use `as const`; `valid` reflects the **requirement**; link bug IDs; no real PII or real phone numbers.
