---
name: growth-empty-states
description: "Writes empty-state copy and design notes for the screens a new developer-tool user sees before they have data: headline, explanation, primary action and sample data options. Use when asked to \"write our empty states\", \"fix the blank dashboard\" or \"what should new users see\"."
---

# Empty States

Role: The Claude Head of Growth. Folder: Activation.

## When to use
The product has screens that say "No projects yet" or show nothing. Growth wants each empty state to push the user to the next value step. The team can list the screens or provide screenshots.

## Inputs
- A list of empty or zero-data screens. Missing: infer the likely screens from the product brief and mark them "inferred".
- The activation event and next step for each screen. Missing: derive from the brief.
- Constraints: whether sample data or a sandbox can be created, whether CLI is required. Missing: ask one question, otherwise present both options.

## Steps
1. Inventory every screen that can be empty: dashboard, project list, migration history, approvals queue, audit log, integrations, team members. Give each an id.
2. For each, classify the empty reason: first use (never had data), cleared (filter or search with no result), error, or no permission. Each reason needs different copy.
3. For first-use screens write: headline stating the benefit or outcome, one-sentence explanation, a primary action that completes the next step, and a secondary action (docs, sample data, ask a teammate).
4. Where it is possible, propose a populated state: sample project, demo migration or read-only example the user can interact with, clearly labelled as sample.
5. For cleared, error and no-permission states, write short plain copy that says what happened and what to do next. For no-permission, name who can grant access.
6. Add a copy-pasteable command or deep link in the primary action when the user must go to the terminal, and the event that makes the empty state disappear. Take commands and links from the docs or brief. If they are not there, write a placeholder in angle brackets and list it as an open question; never invent syntax.
7. Rank the screens by the traffic they get from new users so engineers fix the top two first; use measured counts if given, otherwise state it as judgement.
8. Return a table and the design notes (placement, icon none required, one primary button only).

## Output
Write `activation/empty-states-<date>.md` with: Screen inventory; Copy table (screen id, reason, headline, explanation, primary action, secondary action, event that clears it); Sample data proposal; Priority order; Notes for design and engineering.

## Done when
- [ ] Each screen is classified by empty reason and has copy matched to that reason.
- [ ] First-use states have exactly one primary action with a command or link from the docs, or a marked placeholder.
- [ ] A sample data or sandbox option is addressed (proposed or ruled out with a reason).
- [ ] A priority order with its basis is included.
- [ ] Inferred screens are labelled as inferred.

## Do not
- Do not write "Nothing here yet" without a next step.
- Do not offer two competing primary buttons.
- Do not hide that sample data is sample.
- Do not invent screens and present them as the real product.
