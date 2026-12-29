---
name: devrel-welcome-flow
description: "Designs the first-week welcome flow for a Discord or forum: channel layout, rules, welcome message, first-task nudges and a day 1 to 7 sequence. Use when asked to \"onboard new members\", \"welcome flow\" or \"set up our Discord\"."
---

# Welcome Flow

Role: The Claude Head of DevRel. Folder: Community.

## When to use
New people join the community and either get ignored or ask "how do I install" with no answer. The owner is a founder or DevRel lead with limited moderator time.

## Inputs
- Platform and current structure (shows channels introductions, help, general, showcase, off-topic). If missing, ask for the platform and channel list.
- Product brief and the first-success path.
- Moderator or staff hours per week. Default 5 hours.

## Steps
1. Review the current channels and the last weeks of messages if provided. List what newcomers ask first and which of those questions had no reply within a day.
2. Define the join goal: what a new member should do in 7 days (run the quickstart, ask one question, read the rules). Write it as the single measure of the flow.
3. Design the channel layout: start-here, rules, announcements, introductions, help, showcase, general, feedback. For each, one line on purpose and a posting rule. Remove or merge channels that would stay empty.
4. Write the rules in 6 to 8 short lines (be kind, no spam, disclose affiliation when promoting, no private DM sales, include versions and errors when asking for help) and the consequence ladder.
5. Write the welcome message (under 120 words) with the first action and two links, and a pinned start-here post. Add a bot or form onboarding option only if the platform supports it, and state the privacy implication.
6. Write the day-by-day sequence: day 0 welcome, day 1 a helpful pointer if they asked a question, day 3 a use-case link, day 7 a check-in and an invitation to share. All messages are sent by a named human or a clearly labelled bot, with an opt-out.
7. Add measures: first-reply time, share of joiners who post in 7 days, share who report a first success, and a weekly review with the data source for each.

## Output
One file `community/welcome-flow-<date>.md` with: Findings from the export, Join goal, Channel map, Rules, Welcome message and start-here post, 7-day sequence, Measures and review routine.

## Done when
- [ ] A single 7-day join goal is defined with its measure.
- [ ] The channel map gives a purpose and posting rule for each channel.
- [ ] Rules are 6 to 8 lines and include affiliation disclosure and a consequence ladder.
- [ ] The welcome message is under 120 words and has one first action.
- [ ] The 7-day sequence is attributed to a human or labelled bot with opt-out.

## Do not
- Do not DM-spam new members or add unconsented bots.
- Do not fabricate member counts or activity numbers.
- Do not create ten channels for a hundred members.
- Do not hide that staff are employees of the company.
