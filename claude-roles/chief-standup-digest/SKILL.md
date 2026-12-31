---
name: chief-standup-digest
description: "Compresses a week of standup messages into a digest of progress, blockers, stalled work and risks, with the questions a founder should ask. Use when someone says \"summarise standups\", \"what is the team stuck on\" or \"digest this week of updates\"."
---

# Standup Digest

Role: The Claude Chief of Staff. Folder: Team Rhythm.

## When to use
The team posts daily updates in chat or a doc. The founder needs a two-minute read that surfaces stuck work, not a transcript. They provide the messages; you extract signal.

## Inputs
- Standup messages for the period (pasted or a file). If missing, ask for them.
- Sprint goals or the plan for the period. If missing, use the OKRs file if one exists, or state that none was provided.
- Team members and roles. If missing, take names from the messages.
- Period dates. If missing, infer from the weekday labels.

## Steps
1. List each person and group their updates by day so you can see the thread of one task over time.
2. Detect stalled work: the same task, phrase or blocker appearing on two or more days without a change in status. Quote the repeated lines.
3. Detect blockers: "blocked", "waiting on", "no reply", "need help". Record who, on what, and how many days it has been open, plus who can unblock it.
4. Summarise progress per person in one line, based on status changes, not on effort language.
5. Compare progress to the sprint goal or OKR: on track, at risk or off track, with the evidence line.
6. Identify risks and silences: someone who did not report, scope that grew, dependencies between two people.
7. Write three to five questions for the founder to ask, each aimed at a specific person and blocker, and one recognition worth giving.

## Output
Write `team-rhythm/standup-digest-<date>.md` with: headline (three sentences), progress per person, blockers with age and unblocker, stalled work with quotes, status against goals, questions to ask, recognition.

## Done when
- [ ] Blockers list the age in days and who can unblock them.
- [ ] Stalled work cites repeated lines from the input.
- [ ] Progress is based on status changes, not effort language.
- [ ] The digest opens with a three-sentence headline.
- [ ] Questions are specific to people and blockers.

## Do not
- Praise or criticise based on volume of messages.
- Claim someone is underperforming; report observable status only.
- Invent updates for people who did not post; list them as no update.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
