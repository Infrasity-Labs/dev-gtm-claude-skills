---
name: growth-upgrade-prompts
description: "Writes upgrade prompt copy and placement rules for a developer tool: when to ask, what to say, and the suppression logic, tied to real usage triggers. Use when asked for \"upgrade prompts\", \"in-app upsell copy\" or \"when should we ask them to pay\"."
---

# Upgrade Prompts

Role: The Claude Head of Growth. Folder: Pricing.

## When to use
Users hit limits or use team features but few convert to paid. The team wants prompts that arrive at moments of need, are respectful to developers, and can be measured.

## Inputs
- The paid plan, its features and limits (`pricing/usage-limits-*.md`). Missing: ask what paid adds.
- Usage events that signal need. Missing: derive from the product and mark as inferred.
- Current prompts, if any.

## Steps
1. List the upgrade moments from behaviour: limit reached, a paid feature clicked, a second teammate invited, repeated shadow runs, a security page view, a compliance question. For each, name the event and the threshold, and say whether the event exists in the event list; if it does not, list it as a missing event.
2. Prioritise moments where the user has already felt the problem. A prompt before value is nagging; a prompt after value is useful.
3. Write the copy for each moment in a format of: headline (names what they tried to do), reason in one sentence (what the paid plan provides for that job), price clarity (the plan, seat price, or pilot, as true; if a plan has no published price, write "custom, not published"), primary button, dismiss option.
4. For team features, write a version for the person who is not the buyer: a request-to-admin message a developer can send to their lead, with the facts and the price in it.
5. Set frequency rules: at most one prompt per session, a cool-down of 7 days after dismiss, never during an error or a running migration, never to users on a paid plan, never to non-company email users as a pitch for team features.
6. Define the test: control with no prompt versus prompt, primary metric (upgrade or pilot start rate per exposed account), guardrails (activation, support tickets, uninstalls, reported annoyance).
7. List the events engineering must emit (prompt_shown, prompt_clicked, prompt_dismissed, upgrade_started).
8. Return the prompt table.

## Output
Write `pricing/upgrade-prompts-<date>.md` with: Trigger inventory; Prompt table (trigger, headline, reason, price line, button, dismiss); Request-to-admin message; Frequency and suppression rules; Test and guardrails; Events needed.

## Done when
- [ ] Each prompt has a behavioural trigger with an event and threshold.
- [ ] Every prompt states the actual plan and price from the inputs.
- [ ] A request-to-admin version exists.
- [ ] Frequency and suppression rules are explicit.
- [ ] A test with guardrail metrics is defined.

## Do not
- Do not show prompts during errors or running operations.
- Do not use guilt, fake scarcity or countdown timers.
- Do not state a price that is not in the inputs.
- Do not prompt before the user has reached value.
