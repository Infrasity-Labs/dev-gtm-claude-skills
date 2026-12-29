---
name: launch-signup-check
description: "Runs a walkthrough audit of the signup and first-run path, timing each step and listing friction fixes before launch traffic arrives. Use when the user says \"test the signup flow\", \"will the signup hold up on launch day\" or \"check onboarding before we launch\"."
---

# Signup Check

Role: The Claude Launch Lead. Folder: Website.

## When to use
A launch can double a day of signups. The signup, confirmation email, install and first success must work for a stranger on a phone and a laptop. The skill walks the path as a new user, measures what it can and ranks the fixes.

## Inputs
- The signup URL, the product install path and docs. If the URL is missing, ask for it.
- Analytics or a funnel snapshot if any (signups, activated). If none, say the audit is a walkthrough only.
- Constraints: no creation of real accounts if the user forbids it; use a test account and say so.

## Steps
1. Write the path you will test: arrive from a launch link with a UTM, view the page, start signup, confirm email, reach the product, install, first success. Define the finish line for first success (for example a migration applied in a shadow run).
2. Walk the path on desktop (about 1440 px wide) and on a phone-size viewport (about 390 px wide) using a browser tool or `curl` with each user agent. For every step record the URL, time in seconds, anything confusing, and any error. Use a test email you control and say so; do not use a stranger address. If the signup URL does not exist or is unreachable, do not invent times: list each planned step with "not tested", and time one real public signup page as a labelled stand-in without submitting any form.
3. Check the technical edges that launch traffic exposes: load time of the signup page, form errors on a bad email or a long name, whether the UTM survives to the signup record, whether the confirmation email arrives and how fast, spam folder placement, password rules, social login failures, rate limits stated.
4. Check security and trust items visible to a visitor: HTTPS, privacy and terms links, data handling statement, whether a credit card is demanded too early.
5. Check the install command from the docs on a clean environment if tools allow. Record the time to first success and compare it with any known number such as 25 minutes; if you cannot run it, mark "not tested".
6. Rank the findings P0 (blocks), P1 (loses signups), P2 (polish) with an exact fix and an effort estimate in hours given as a guess and labelled so.
7. Define launch-day monitoring: a daily funnel view, an alert for signup errors, the person on call (name if given, otherwise write the role, for example "founder on duty, name to confirm") and a rollback or a waitlist fallback if the system fails.

## Output
One file `website/signup-check-<date>.md` with: Test path and finish line, Step log (URL, seconds, notes, device), Technical edge checks, Trust checks, Install result, Findings table (priority, issue, fix, effort), Monitoring and fallback.

## Done when
- [ ] The step log covers both desktop and a phone-size viewport with a URL and a measured time (or "not tested") per step.
- [ ] The confirmation email and UTM survival were checked or marked not tested.
- [ ] Findings are ranked P0 to P2 with exact fixes.
- [ ] A monitoring and fallback plan names an on-call person or a role marked to confirm.
- [ ] Nothing is reported as tested that was not run.

## Do not
- Do not create accounts with someone else details.
- Do not load-test a production site without permission.
- Do not claim an email arrived if you did not see it.
- Do not guess times; measure or write not tested.
