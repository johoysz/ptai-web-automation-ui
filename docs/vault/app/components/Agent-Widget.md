---
tags: [app, component]
component-object: src/pages/components/AgentWidget.ts
data: src/data/agents.ts
updated: 2026-12-17
build: v1.94.4-stg
---
# Agent Widget (`/iframe_widget/<slug>`)

Self-contained "Try the agent" card, embedded on [[Home-Page]] as a same-origin iframe.
All three widgets use the same template; only logo, title and subtitle differ.

| slug | Title | Subtitle |
|---|---|---|
| `patient_engagement` | Keep Patients on Track — Effortlessly | Automate appointment confirmations and scheduling to keep patients on track. |
| `collection_assistance` | Collect Patients Balances Faster | Streamline copay collection and open balances to keep payments on time. |
| `pre_op` | Less Time on Calls, More Time for Care | Free up your back-office team by automating patient prep for surgeries, labs, and more. |

## Form contract
- `<form method="POST">` with no action, so it posts to its own URL.
- Hidden `csrf_token`.
- `#name` (label "Your Name"): required, pattern `^[A-ZÀ-Ÿa-zà-ÿ]{2,30}( [A-ZÀ-Ÿa-zà-ÿ]{1,30})?$`.
  Its title says: *2-30 characters for a single name, or a first and last name separated by a space.*
- `#phone` (label "Your Phone Number", `type=tel`): required, pattern `^\+?[0-9 ]{7,15}$`.
  Its title says: *7 to 15 digits. Use an optional '+' for international numbers.*
- Button `button.submit-btn` "Try Now".

## Submit behaviour
`handleButtonLoading()` runs on submit. It clears the button text, shows `.loading-circle` and disables the button.
It restores the button after **80 000 ms**, although the code comment says "3-second delay" ([[BUG-009-submit-feedback]]).
A real submit makes the AI agent **phone the number**, so tests mock it (see [[ADR-001-mock-widget-submit]]).

## Validation findings
See [[BUG-001-phone-accepts-spaces]], [[BUG-002-phone-rejects-common-formats]], [[BUG-003-name-rejects-real-names]].
The case tables are in `src/data/validation-cases.ts`.

## Accessibility
- Logo `alt="Demo Logo"` is the same on all three widgets ([[BUG-006-title-and-alt-text]]).
- Try Now contrast is 3.97:1 ([[BUG-011-color-contrast]]).
