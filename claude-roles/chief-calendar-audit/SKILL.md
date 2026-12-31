---
name: chief-calendar-audit
description: "Produces a calendar audit that shows where a founder's hours went, which meetings to cut, shorten or delegate, and a proposed ideal week. Use when someone says \"audit my calendar\", \"I am in too many meetings\" or \"where does my time go\"."
---

# Calendar Audit

Role: The Claude Chief of Staff. Folder: Priorities.

## When to use
The user feels buried in meetings and wants evidence and a fix. They export two to four weeks of calendar data. You classify the time, find the waste and propose a leaner week.

## Inputs
- Calendar export as CSV or ICS for at least one week. If missing, ask the user to export it; do not guess.
- Top three goals for the period. If missing, ask once.
- Which recurring meetings the user owns versus attends. If unknown, infer from the organizer column and mark as inferred.
- Working hours. If missing, assume 09:00 to 18:00.

## Steps
1. Load the export and count events, total hours and hours by day. Drop declined or all-day placeholder events and say how many were dropped. Titles may contain unquoted commas: read the first three fields and the last three, and treat the middle as the title.
2. Classify every event into one category: customer or revenue, investor or board, hiring, team rhythm, product or build, admin or finance, external or low value, personal. Write the rule used for ambiguous titles.
3. Report hours per category and as a share of working hours. Report fragmentation: the number of free blocks under 45 minutes and the longest free block per day.
4. For each meeting score: tied to a goal (yes or no), user needed (yes or no), could be shorter, could be async, could be delegated. Make a decision per meeting: keep, shorten, make async, delegate, or decline.
5. Estimate hours recovered if all decisions apply. Show it as a range, never a single promise.
6. Design an ideal week: protected maker blocks, a batch day for external calls, a fixed slot for one-on-ones and the weekly review. Check it against the real recurring meetings.
7. List the first three changes to make this week, each with the exact message to send or the setting to change.

## Output
Write `priorities/calendar-audit-<date>.md` with: summary numbers, category table, fragmentation stats, per-meeting decision table, hours recovered range, ideal week grid, the first three changes.

## Done when
- [ ] Hours and shares by category are computed from the provided data and add up to the total.
- [ ] Every recurring or large meeting has a keep, shorten, async, delegate or decline decision with a reason.
- [ ] Fragmentation stats name the longest free block per day.
- [ ] An ideal week grid exists and respects fixed external meetings.
- [ ] Three first changes have ready-to-send wording.

## Do not
- Judge a meeting by its title alone when attendees and length suggest otherwise; note low-confidence calls.
- Recommend declining investor or customer meetings without flagging the relationship risk.
- Promise a specific number of recovered hours.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
