---
name: cmo-signup-flow
description: "Audits the signup and first-run flow of a developer product step by step, measures friction and drop-off risk, and proposes a shorter flow with copy and a measurement plan. Use when someone says 'fix our signup', 'people sign up but never use it' or 'audit the onboarding flow'."
---

# Signup Flow

Role: The Claude Devtool CMO. Folder: Website.

## When to use
The user wants to see exactly where a new developer stalls between the sign up button and the first success. Only flows the user owns or can see publicly should be audited.

## Inputs
- Signup URL or screenshots of each step, the first-run screens and welcome emails. If the product is not public or cannot be opened, audit the supplied walkthrough and label it 'based on the team's walkthrough, times are their estimates'. If nothing is available, ask for it; only audit what is available.
- Funnel numbers by step if available. If missing, mark them not available.
- Definition of activation. If missing, propose one.

## Steps
1. Define activation as a single event (for example first migration applied). Write the event name and where it is logged.
2. Walk the flow from the call to action to the activated state. For each step record: screen, fields asked, decisions required, time, clicks, and any wall (credit card, approval, email verification, sales form, waiting). Write 'not observed' for anything you did not see, and 'estimate' for times you did not measure.
3. Count total fields, clicks and minutes. Mark every item that could be removed, deferred until after first value, or defaulted. Check also for GitHub or Google sign-in, a no-signup try path and a CLI path.
4. Check the first-run moment: does the user see a next action within 10 seconds, sample data, a checklist, or an empty screen? Check the welcome email: subject, first link, whether it goes to the quickstart.
5. Compare with 2 comparable developer tools. Open their public install or signup pages and quickstarts, and record the steps count, whether an account is required, and URLs with the date opened. Create an account only if the user asks you to and you use a real, honest identity within the tool's terms. Otherwise write 'account not created' and mark form fields hidden behind scripts or logins 'not observed'.
6. Propose the new flow in at most 6 steps, with the copy for the main screens, and a prioritised list of changes with effort and the expected effect on activation (as a hypothesis, not a promise).
7. Write the instrumentation plan: event per step, drop-off report, and a review date after 100 new signups.

## Output
Write `website/signup-flow-<date>.md` with sections: Activation definition, Step table (screen, fields, clicks, time, wall), Totals, First-run and email review, Peer flows (URLs), Proposed flow with copy, Change list, Instrumentation plan.

## Done when
- [ ] Activation is defined as one event.
- [ ] Every step has fields, clicks and walls recorded.
- [ ] Removable or deferrable items are marked.
- [ ] The proposed flow has at most 6 steps with copy for key screens.
- [ ] The instrumentation plan names the events and a review point.

## Do not
- Do not invent drop-off percentages; use provided numbers or say not available.
- Do not recommend removing legal or security requirements.
- Do not create deceptive accounts for competitor research, and do not fill competitor forms with invented data.
- Do not promise conversion lifts.
