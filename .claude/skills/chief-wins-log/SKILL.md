---
name: chief-wins-log
description: "Builds a dated wins log with evidence and effect, and turns it into talking points for the team, investors or a review. Use when someone says \"log our wins\", \"what have we achieved this quarter\" or \"I need proof of progress\"."
---

# Wins Log

Role: The Claude Chief of Staff. Folder: Weekly Review.

## When to use
Progress is invisible when the team is busy. The founder provides weekly recaps, notes and metrics. You collect real wins with evidence, so morale, updates and reviews have facts.

## Inputs
- Sources of wins: recaps, standups, closed deals, release notes, customer messages, for example `standup-notes.md`, `pipeline.csv` and `okrs.csv`. If missing, ask for at least one week of material.
- An existing wins log to append to. If missing, start one.
- The audience for the talking points: team, investors, clients or a review. If missing, produce all three.
- The company goals. Optional; used to tag wins.

## Steps
1. Read every source and list candidate wins: shipped, signed, fixed, learned, hired, saved money, recovered a customer.
2. Test each win: is there evidence (file, quote, number), who did it, and what changed because of it. Reject those without evidence and list them as "claimed, no evidence".
3. Write each win in one sentence in this form: who did what, the effect, the evidence reference, the date.
4. Tag each by company goal and by type, and mark which wins were small but compounding.
5. Quantify where the data allows with computed figures, for example a drop in time to first run from 25 to 17 minutes, taken from the inputs only.
6. Write recognition lines for named people, specific enough to be believable.
7. Create talking points for the chosen audiences: three for the team, three for investors with metrics, and three for a review, each linking to a win.

## Output
Write `weekly-review/wins-log-<date>.md` with: dated wins table (date, win, person, effect, evidence, goal), rejected claims, recognition lines, talking points by audience.

## Done when
- [ ] Every win has a date, a person and an evidence reference.
- [ ] Claims without evidence are listed separately.
- [ ] Numbers in wins are computed from the inputs.
- [ ] Recognition lines name specific work.
- [ ] Talking points are written for the requested audiences.

## Do not
- Inflate wins or credit the wrong person.
- Turn activity into a win without an effect.
- Delete earlier entries; append and date.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
