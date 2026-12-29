---
name: growth-welcome-email
description: "Writes a welcome email, subject line options and a plain-text version for developer tool signups, built around the single next step that reaches first value. Use when asked to \"write a welcome email\", \"fix our welcome email\" or \"first email after signup\"."
---

# Welcome Email

Role: The Claude Head of Growth. Folder: Signup Flow.

## When to use
The product sends a bland welcome email or none. A growth lead wants one email that gets new users to the first successful run, written for developers and sent from a real person.

## Inputs
- Product brief and activation step. Missing: ask for the one action that reaches value.
- Current welcome email text. Missing: say there is nothing to compare.
- Sender name and reply-to policy. Missing: assume a named founder with a monitored inbox and flag it.

## Steps
1. State the single goal of the email: one action, and the event that confirms it. Write the goal and the baseline.
2. Pick the trigger and timing: send immediately after verified signup (not before verification) and suppress if the user has already completed the action.
3. Write 5 subject lines with different angles (outcome, plain, question, short command, personal), each under 50 characters, no all caps, no emojis, no spam words. Mark the recommended one and the A/B pair.
4. Write the body in 80 to 130 words (count with a tool, using example values for the tokens): one line on why they signed up (use their event, such as the database type chosen), the single next step with the exact command or link, what they will see when it works, and a reply invitation that is true ("hit reply, I read these"). Take the command or link from the docs or brief; if it is not there, use a placeholder in angle brackets and flag it.
5. Add the fallback: one link to a person or the troubleshooting section for the most common failure, based on the support or drop-off data if given.
6. Produce a plain-text version and check the HTML is not required: links short, no image-only content, an unsubscribe or preference footer as law requires for non-transactional mail.
7. List the tokens used (first name, database type, install command) with a fallback for each missing value, so no email says "Hi ,".
8. Define success: click rate on the CTA, first-run rate within 24 hours for recipients versus a holdout if one is feasible; no invented targets.

## Output
Write `signup-flow/welcome-email-<date>.md` with: Goal and trigger; Subject lines (5, one recommended, A/B pair); Email body (plain text and light HTML note); Tokens and fallbacks; Suppression rules; Success metrics and test plan.

## Done when
- [ ] The email has one goal and one call to action with a command or link from the docs, or a marked placeholder.
- [ ] Five subject lines under 50 characters are provided with a recommendation.
- [ ] The body is between 80 and 130 words and has a plain-text version.
- [ ] Tokens have fallbacks and suppression rules are stated.
- [ ] Success metrics are listed without invented targets.

## Do not
- Do not use fake personalisation or fake urgency.
- Do not promise that replies are read if the user has not confirmed that.
- Do not put three calls to action in one email.
- Do not send this before email verification.
