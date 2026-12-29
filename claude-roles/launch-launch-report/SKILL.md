---
name: launch-launch-report
description: "Compiles the launch week report: signups and activation by channel, against targets, with trend, cost and honest caveats. Use when the user says \"how did the launch go\", \"write the launch report\" or \"show signups from launch week\"."
---

# Launch Report

Role: The Claude Launch Lead. Folder: Recap.

## When to use
The launch week has ended and leadership wants one document with numbers they can trust. The data usually sits in analytics exports, a signup table and notes. The report shows what happened, what it was worth and what is uncertain.

## Inputs
- Daily or hourly data by source: visits, signups, activated, paying teams. If a CSV is given, read every row. If it is missing, ask for an export; do not estimate.
- The launch targets (see Launch Targets). If none, report results without a pass or fail verdict and say so.
- Effort and cost: hours and any spend. If missing, report cost as not provided.
- Qualitative notes: comments, press, creators, bugs.

## Steps
1. Load the data and check it: row count, date range, missing values, totals by source, and whether signups are at least activations and so on. Record any data issue and how you handled it; do not drop rows silently. Treat rows labelled `baseline` that are dated after the first launch-channel row as untagged organic traffic and report them as their own "organic, untagged" line. Note source and day combinations that have no row as "no row", not as zero.
2. Establish the baseline only from dates before the first launch-channel row in the same data and compute the average per day. If fewer than three baseline days exist, state it as a weak baseline.
3. Compute launch week totals by source and by day: visits, signups, activated, paying teams, plus rates (visit to signup, signup to activated). Show the arithmetic and a table sorted by source contribution.
4. Put the baseline per day, the expected week, the actual week and the lift in one table, so every number quoted in the summary sits in a table. Compute the lift over baseline: extra signups and activations beyond the baseline average for the launch week, and report lift for the whole week, since a per-source baseline does not exist unless the data has one, and mark source attribution as approximate when UTM tracking is missing or when sources overlap.
5. Compare to targets: floor, plan, stretch, with a plain verdict for the headline target. If there is no target, write "target not set", give no verdict, and list the numbers a target would have been compared with.
6. Write the quality read: which source gave activated users and not just signups; which source gave paying teams, with the small number caveat. Do not generalize from a handful of teams.
7. Add a section on qualitative outcomes: press and creator pieces with URLs, notable comments, issues opened, stars gained if provided, and risks seen.
8. Write the three conclusions and the three things to do next, and a data caveats list (attribution, sample size, anything estimated).

## Output
One file `recap/launch-report-<date>.md` with: Summary (five lines), Data checks, Baseline, Results tables by source and day, Lift and rates with arithmetic, Target comparison, Quality read, Qualitative outcomes with URLs, Conclusions and next steps, Caveats.

## Done when
- [ ] The data checks section states row count, date range and any issue handled.
- [ ] Totals by source and by day are shown and add up to the data.
- [ ] The baseline and lift arithmetic is shown and attribution caveats are stated.
- [ ] The target comparison gives a verdict only when targets exist.
- [ ] Every number in the summary appears in a table derived from the input.

## Do not
- Do not invent or smooth numbers.
- Do not claim causation from one week of data.
- Do not hide that paying teams are a tiny sample.
- Do not mix up signups and activations.
