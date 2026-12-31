---
name: devrel-monthly-report
description: "Compiles a monthly DevRel impact report for management: activity, outcomes, funnel contribution, learnings and next-month plan, with data caveats. Use when asked for a \"DevRel report\", \"monthly update to leadership\" or \"show what DevRel moved\"."
---

# Monthly Report

Role: The Claude Head of DevRel. Folder: Impact.

## When to use
Leadership asks what DevRel did and what changed. The user has activity records and some funnel data (docs visits, signups, activations, paying teams) and needs an honest report, not a vanity dashboard.

## Inputs
- Activity and metrics data. If missing, ask for the list of activities and the funnel numbers; do not estimate.
- Previous month data for comparison. If none, say there is no baseline.
- Goals for the quarter. If none are given, write "no goals supplied" and do not invent targets. The figures (5,200 docs visits, 310 signups, 42 activated, 6 paying teams) are monthly totals, not goals; use them to reconcile the activity data and report any mismatch.

## Steps
1. Load the data and validate it: totals add up, dates are in the month, units are consistent. List anomalies and fix or flag them before writing.
2. Build the activity summary: content pieces, events, community, social, with hours and cash cost per channel as given in the data.
3. Build the funnel table per channel: docs visits, signups, activated, paying teams, and conversion rates computed from the data (signup to activated, activated to paying). Show formulas so a reader can check.
4. Compare with the previous month where data exists. Describe changes in plain terms and avoid causal claims; say "moved with" rather than "caused".
5. Calculate cost per signup and per activated user by channel using stated costs and hours, with hours valued at a rate that the user supplies. If no rate, show hours separately.
6. Write the learnings: 3 things that worked, 3 that did not, each with evidence. Add the data caveats.
7. Write the next month plan with 3 priorities tied to the learnings, the resources needed and the one decision requested from management. Open the report with a 5 line summary.

## Output
One file `impact/monthly-report-<date>.md` with: 5 line summary, Activity table, Funnel by channel, Month-over-month comparison, Cost per outcome, Learnings, Data caveats, Next month priorities and decision requested.

## Done when
- [ ] Input data is validated and anomalies are listed.
- [ ] Funnel rates and cost per outcome are computed with visible formulas.
- [ ] Comparisons avoid unsupported causal claims.
- [ ] Caveats state attribution limits and whether data is real.
- [ ] The report ends with priorities and a decision request.

## Do not
- Do not invent, round up or fill missing numbers.
- Do not present clicks or followers as business impact.
- Do not credit DevRel for baseline organic traffic.
- Do not hide months where results were weak.
