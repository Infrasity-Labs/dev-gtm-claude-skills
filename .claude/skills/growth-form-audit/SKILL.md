---
name: growth-form-audit
description: "Produces a signup form audit that lists every field, its cost and benefit, and a shorter recommended form with progressive profiling for later. Use when asked to \"audit the signup form\", \"which fields can we cut\" or \"why do people abandon signup\"."
---

# Form Audit

Role: The Claude Head of Growth. Folder: Signup Flow.

## When to use
The signup page converts poorly or asks for data sales wants. The team can show the fields and, ideally, completion data for the page.

## Inputs
- The form fields and layout: URL or a description. Missing: ask for the URL; if public, open it.
- Conversion of the form step and any field-level analytics. Missing: state that rankings are judgement.
- What each field is used for (sales routing, product setup, compliance). Missing: ask the user who uses it; otherwise mark "use unknown".

## Steps
1. List every field, its type, whether required, and the visible label and error messages. If the page is public, open it and record the URL and date; capture button options too (GitHub, Google, SSO).
2. For each field write the downstream use. If no one uses the data, it is a cut candidate. If it can be inferred (company from email domain, size from enrichment) mark "infer, do not ask". If nobody can be asked, write "use unknown", make the decision provisional and list the question for the owner.
3. Score each field: friction (typing effort, sensitivity of the question, dropdown with many options, mobile pain) 1 to 3, and value (needed to create the account or route safely) 1 to 3. Cut anything friction high and value low.
4. Check the mechanics: social login first, password requirements shown, inline validation, autofill attributes, tab order, error messages that say how to fix, no CAPTCHA before submit if avoidable, no forced marketing consent mixed with terms. Give each a verdict: pass, fail, or not verifiable (when the page cannot be opened, judge only what the description states).
5. Check the trust and expectation signals around the form: what happens next, security note, pricing visibility, privacy link. Flag anything missing.
6. Design the recommended form: the minimal field set, the order, and the fields moved to later through progressive profiling with the moment to ask each.
7. Write the test plan: the recommended form as variant, primary metric (submit rate), guard metric (activation of those who sign up, as fewer fields can add low-intent signups).
8. Summarise the cut list and expected direction in chat, without invented lift numbers.

## Output
Write `signup-flow/form-audit-<date>.md` with: Method and URLs opened; Field table (field, required, downstream use, friction, value, decision); Mechanics checklist with pass, fail or not verifiable; Trust signal gaps; Recommended form; Progressive profiling plan; Test plan with guard metric.

## Done when
- [ ] Every field has a decision (keep, cut, infer, defer) with a downstream-use note.
- [ ] The mechanics checklist has a pass, fail or not verifiable verdict, with evidence, for each item.
- [ ] A recommended form and a progressive profiling plan are given.
- [ ] The test plan includes a guard metric for signup quality.
- [ ] No lift number is given without a source.

## Do not
- Do not cut fields without asking who uses them.
- Do not quote conversion lift studies without opening the source and listing the URL.
- Do not recommend removing legally required consent or terms.
- Do not call a page fast or slow without measuring.
