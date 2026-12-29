---
name: growth-onboarding-emails
description: "Writes a 4 to 6 email onboarding sequence for a developer tool, with triggers, subject lines, bodies, branching and exit rules based on in-product behaviour. Use when asked for an \"onboarding email sequence\", \"drip campaign for new signups\" or \"activation emails\"."
---

# Onboarding Emails

Role: The Claude Head of Growth. Folder: Lifecycle.

## When to use
New signups drift away between signup and first value. A growth lead wants a behaviour-triggered sequence, not a calendar drip, and has an ESP or can describe events.

## Inputs
- Product brief, activation event and main failure points. Missing: ask for the activation action.
- Events available to trigger on. Missing: use time-only triggers and flag that behaviour triggers need instrumentation.
- Existing welcome email (see the welcome email skill output if present).

## Steps
1. Map the journey as states: signed up not verified, verified not installed, installed no first run, first run failed, first success not repeated, activated no teammate, activated team. Choose the 4 to 6 states where an email can help most.
2. For each state define: trigger event, delay (hours), exit rule (action completed), and the single goal. Include a global suppression: stop all emails once the state advances.
3. Write each email with: subject (under 50 characters), preview text, body (60 to 130 words, one call to action, plain text first), and a plain fallback for missing tokens. Count words and characters with a tool, on the body rendered with example values.
4. Write emails in developer voice: exact commands, the real error message and its fix, a link to the specific doc, honest tone. One email should address a failed run with the top error codes from the data (for example shadow_run_failed codes). If the data names the property but has no values, use a token for the code and mark the cause list inferred. Use placeholders in angle brackets for commands or links the docs or brief do not give.
5. Add one email for the "second value" moment (apply a migration, invite a teammate) and one that tells the story of what the team gets in the paid plan only when they hit a relevant behaviour.
6. Add a last "check-in" email that asks one question and promises a human reply, only if a person actually answers.
7. Define the sequence metrics: delivery, open (noisy, treat as directional), click, step completion within 48 hours of send, unsubscribe and spam complaint rates, and the holdout for measuring incremental activation.
8. Return a sequence table and the email bodies.

## Output
Write `lifecycle/onboarding-emails-<date>.md` with: State map and goals; Sequence table (state, trigger, delay, exit rule, goal); Full emails (subject, preview, body, fallbacks); Suppression rules; Metrics and holdout plan; Instrumentation needed.

## Done when
- [ ] Each email has a behavioural trigger, delay, exit rule and one goal.
- [ ] Emails include subject, preview text, body and token fallbacks, with one call to action each.
- [ ] A failed-run email uses the errors in the provided data or marks them as inferred.
- [ ] Global suppression rules are stated.
- [ ] Metrics include a holdout or an explicit statement that none is possible.

## Do not
- Do not send time-based emails to users who have already done the action.
- Do not use manufactured urgency or fake personal notes.
- Do not claim opens as success; use step completion.
- Do not omit unsubscribe or consent requirements for non-transactional mail.
