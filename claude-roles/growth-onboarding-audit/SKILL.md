---
name: growth-onboarding-audit
description: "Produces a step-by-step audit of the first-run experience of a developer tool, with time-to-value measured, friction ranked and fixes proposed. Use when asked to \"audit our onboarding\", \"why is time to first run so long\" or \"review the quickstart\"."
---

# Onboarding Audit

Role: The Claude Head of Growth. Folder: Activation.

## When to use
A growth lead sees signups that never reach value. They have a public quickstart or signup flow, and often a user-reported time to first success. The audit walks it as a new user would.

## Inputs
- The product URL, docs quickstart URL or repo. Missing: ask for the quickstart URL.
- Activation definition and current rates by step. Missing: assume first successful run of the core action and flag it.
- Optional: support tickets, session notes or user quotes about setup.

## Steps
1. Write the target: the shortest path from landing to the first value moment. Count the minimum actions it should take.
2. Walk the real path. If the product is public, open each page with web fetch and record every URL. If not public, use the described flow and say it is a desk audit. Number each step, count clicks, commands, fields and decisions.
3. Time each step: use measured data where given, otherwise estimate and mark "estimated". Total the time to first value.
4. For each step log friction types: unclear instruction, missing copy button, required decision with no default, context switch (terminal to browser to email), waiting, prerequisites assumed, error with no recovery path.
5. Rank friction by users lost times fix effort. Use observed drop-off per step where available; otherwise rank by severity and label it judgement.
6. Propose the fix for the top 5 with the exact change (for example replace three install methods with one detected default, add a sample migration the user can run unchanged, add a sandbox database). State the expected effect as a hypothesis, never a promised number.
7. Define the new target path and the 3 metrics to confirm it worked (time to first run, step completion rates, 7 day activation).
8. Write the file; in chat give the total time now versus target and the top 3 fixes.

## Output
Write `activation/onboarding-audit-<date>.md` with: Scope and method (desk audit or live walk, URLs opened); Step table (step, actions, time, source of time, friction, drop-off); Ranked friction list; Top 5 fixes with exact change and hypothesis; Target path; Metrics to verify.

## Done when
- [ ] Every step in the real path is listed with action count and time, tagged measured or estimated.
- [ ] Friction is ranked with the ranking basis stated.
- [ ] The top 5 fixes each name an exact change and a verifying metric.
- [ ] URLs opened (or "desk audit") are recorded.
- [ ] No outcome is promised as a number without a basis.

## Do not
- Do not describe pages you did not open.
- Do not suggest a redesign when a copy or default change fixes it.
- Do not average time across users who failed and succeeded without saying so.
- Do not invent drop-off numbers.
