---
name: growth-form-copy
description: "Writes the copy around a conversion form: field labels, helper text, button text, error messages, consent lines and the thank-you page, for signup, pilot or demo forms. Use when asked for \"form copy\", \"improve the CTA button text\" or \"write the thank you page\"."
---

# Form Copy

Role: The Claude Head of Growth. Folder: Landing Pages.

## When to use
A landing page form or signup page has generic labels and a dead-end confirmation. The team wants copy that sets expectations, reduces fear and sends the user to the next step.

## Inputs
- The form fields and purpose. Missing: ask for the form type and fields.
- What happens after submit (email, access, a call within 1 business day). Missing: ask, since copy must be truthful.
- Privacy and consent requirements. Missing: flag to check with legal; do not write legal text beyond plain summaries.

## Steps
1. Define the form type and its promise: self-serve signup, pilot request, demo or talk-to-sales. Write the expectation line: what the user gets and when.
2. Write field labels and helper text for each field: plain labels, no placeholder-only labels, examples where answers vary, and a reason in one line for any sensitive field ("so we can route you to the right engineer").
3. Write the button: verb plus outcome ("Start a shadow run", "Request a pilot"), not "Submit". Offer 3 variants and recommend one.
4. Write inline error messages for each field and a form-level error: say what is wrong and how to fix it, never blame the user.
5. Write the consent and microcopy: a line near the button on what happens with the email, a link to the privacy page, separate unticked marketing consent where required.
6. Write the thank-you or confirmation page: confirmation, what happens next with timing, one next action (docs quickstart, a sample repo), and a way to reach a human. If no support address or privacy URL was given, write a marked placeholder instead of inventing one. Add a confirmation email subject and a two line body.
7. Write the follow-up SLA statement only if the user confirms they can meet it. Define the tracking events (form_view, field_error, form_submit, thank_you_view).
8. Return the copy table.

## Output
Write `landing-pages/form-copy-<date>.md` with: Form promise; Field copy table (label, helper, error); Button variants; Consent microcopy; Thank-you page and confirmation email; Tracking events.

## Done when
- [ ] Every field has a label, helper text where needed and an error message.
- [ ] The button copy uses a verb and outcome with a recommended variant.
- [ ] The thank-you page states what happens next and offers one next action.
- [ ] Promises about timing are only those confirmed by the user.
- [ ] Consent microcopy exists with a note to confirm with legal.

## Do not
- Do not promise response times the team cannot meet.
- Do not tick marketing consent by default.
- Do not write legal terms as if reviewed.
- Do not use "Submit" as the button text.
