# conventions/

**Purpose:** the rules this repo follows, so every contributor (human or agent) writes tests the same way.

| Note | Covers |
|---|---|
| `POM.md` | Layers, page objects vs components vs fixtures, adding a page |
| `Locators.md` | Locator priority, iframes, banned patterns |
| `Tagging.md` | Tag meanings and npm scripts |
| `Test-Data.md` | Where data lives, PII/phone rules |
| `Known-Bugs-In-Tests.md` | How tests for open bugs fail red until fixed |

Change a convention by editing the note **and** adding an ADR in `decisions/` if it reverses an earlier choice.
The `ptai-reviewer` agent checks code against these notes.
