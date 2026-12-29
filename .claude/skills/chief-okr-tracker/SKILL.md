---
name: chief-okr-tracker
description: "Produces an OKR progress report from a CSV or notes: percent progress, confidence, at-risk key results and a short list of recovery moves. Use when someone says \"how are our OKRs\", \"update the OKR tracker\" or \"which key results are off track\"."
---

# OKR Tracker

Role: The Claude Chief of Staff. Folder: Team Rhythm.

## When to use
Halfway through a quarter the founder wants an honest view of goals. They provide an OKR export. You compute progress, check it against time elapsed and push on the weak spots.

## Inputs
- OKR file with objective, key result, owner, start, target, current, confidence, last updated. If missing, ask for the list in any form.
- Quarter start and end dates and today's date. If missing, assume a calendar quarter and ask for today.
- Recent notes on each key result. Optional.
- Whether a lower number is better for any key result (such as time to first run). If unclear, infer from start and target and say so.

## Steps
1. Compute progress per key result as (current minus start) divided by (target minus start). It works for both increasing and decreasing metrics; cap at 0 to 100 percent and show the raw values.
2. Compute time elapsed in the quarter as a percent and the pace gap: progress minus time elapsed.
3. Classify each: on track (gap above minus 10 points), at risk (minus 10 to minus 30), off track (below minus 30), done (progress 100 percent). Flag a confidence mismatch when the owner says high while the row is at risk or off track, or says low while it is on track; medium never mismatches.
4. Flag stale rows where the last update is older than 14 days.
5. Roll up to objective level with the simple average and a caveat that the average hides a weak key result.
6. For each at-risk or off-track key result write one cause hypothesis labelled as a hypothesis, one recovery move and one decision needed from the founder.
7. List three questions for the next review and recommend whether to re-scope any target, with the reason.

## Output
Write `team-rhythm/okr-tracker-<date>.md` with: the quarter clock, table (KR, owner, start, current, target, progress, pace gap, status, confidence flag, stale), objective rollup, recovery moves, questions.

## Done when
- [ ] Progress and pace gap are computed with the formula shown and match the input numbers.
- [ ] Decreasing metrics are handled correctly.
- [ ] Confidence mismatches and stale rows are flagged.
- [ ] Each at-risk row has a hypothesis, a recovery move and a decision.
- [ ] The quarter clock states the dates used.

## Do not
- Hide a failing key result behind an objective average.
- Present a cause as a fact; label it a hypothesis.
- Change targets silently; recommend a re-scope with reasons.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
