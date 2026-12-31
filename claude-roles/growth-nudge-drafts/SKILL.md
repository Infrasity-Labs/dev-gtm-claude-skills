---
name: growth-nudge-drafts
description: "Writes short nudge messages for stuck or inactive users across email, in-app and CLI output, each tied to a specific stuck state and a single next step. Use when asked for \"nudge drafts\", \"re-engage stalled users\" or \"messages for users who stopped midway\"."
---

# Nudge Drafts

Role: The Claude Head of Growth. Folder: Lifecycle.

## When to use
The team has users who started and stopped: installed but no run, failed run, trial with no team invite. They want short, specific messages by state and channel, not a generic reminder.

## Inputs
- Stuck states with counts. Missing: derive 5 states from the funnel and say so.
- Channels available: email, in-app banner, CLI hint, Slack or Discord community. Missing: assume email and CLI output.
- Common failure causes from support or logs. Missing: mark causes as hypotheses.

## Steps
1. List the stuck states and rank them by number of users and distance to value. Prefer states closest to value.
2. For each state write the likely cause in plain terms and what the evidence is (a metric, a support pattern, an error code). Label hypotheses.
3. For each state and channel write a nudge. Email: subject under 50 characters, 40 to 90 words. In-app: a headline under 8 words and a one-line body. CLI: one line printed after a failed or incomplete command with the exact fix. All include a single next step. Check every limit with a tool (count words on the rendered text). If the exact command or fix is not in the docs or brief, write a placeholder in angle brackets and say so.
4. Make the nudge helpful before it is a reminder: include the fix, a sample, the correct command or link; offer a human option for complex setup (book a call only if someone staffs it).
5. Set timing and caps: the delay after the last action, maximum 2 nudges per state, none after the user advances, none on weekends if the audience is working developers, with the time zone note.
6. Write the exclusion rules: paying customers, users who unsubscribed, users mid-migration, accounts with open support tickets.
7. Define measurement: share of nudged users who complete the next step within 72 hours versus a holdout, and unsubscribe rate.
8. Return a table of nudges by state and channel.

## Output
Write `lifecycle/nudge-drafts-<date>.md` with: Stuck state ranking; Cause and evidence per state; Nudge table (state, channel, copy, delay, cap); Exclusions; Measurement plan.

## Done when
- [ ] Each stuck state has a stated cause with evidence or a hypothesis label.
- [ ] Every nudge has one next step and fits the stated length limits.
- [ ] Caps, delays and exclusion rules are explicit.
- [ ] The measurement plan uses a holdout or states why none is possible.
- [ ] CLI and in-app variants exist when those channels are available.

## Do not
- Do not nudge with guilt or fake urgency.
- Do not write nudges that only say "we miss you".
- Do not nudge more than twice per state.
- Do not send nudges to people who opted out.
