---
name: github-weekly-report
description: "Compiles a one-page weekly GitHub growth report: stars, traffic, issues, releases, contributors, signups and next actions. Use for \"weekly repo report\", \"Monday GitHub update\" or \"send the growth numbers\"."
---

# Weekly Report

Role: The Claude GitHub Marketer. Folder: Metrics.

## When to use
Founders and platform leads want one honest page each week. The report must show trends, causes and decisions, not only numbers. It pulls from the other skills' outputs.

## Inputs
- Weekly data: stars, forks, clones, views, referrers, issues opened and closed, PRs, releases, signups and activations.
- Last week's report for comparison. If none, use the prior week row of the data for WoW and say there is no earlier report.
- Goals for the quarter. Ask once; otherwise note "no goals given".

## Steps
1. Collect the numbers and the source of each. Any missing metric (issues closed, PRs, response times, activations) gets "not provided".
2. Compute week-over-week change (this week minus last, divided by last) with formulas and flag changes above 20 percent, noting if the base is small (under 50).
3. Pull the events of the week: releases, posts, mentions, awesome-list merges, notable issues. Link each.
4. Explain the top 3 movements with one probable cause each and the evidence; say "unknown" when evidence is absent.
5. Report the funnel: visitors, clones, signups, activated, paying, using only supplied values and showing conversion ratios.
6. Report health: median time to first response on issues and PRs (computed from data or "not provided"), open P0 issues, stale PRs.
7. End with decisions: 3 actions for next week with owner, a risk list and an ask of the reader.

## Output
Write `metrics/weekly-report-<date>.md`: Headline (2 sentences), Scorecard table with WoW, Events, Movement explanations, Funnel, Health, Next week actions.

## Done when
- [ ] The scorecard has WoW values and a source or "not provided" for each metric.
- [ ] Each major movement has a cause with evidence or "unknown".
- [ ] The funnel ratios are computed from supplied numbers.
- [ ] The page ends with three owned actions.

## Do not
- Do not exceed one page of main content (about 400 words plus the tables).
- Do not fill gaps with estimated numbers.
- Do not present correlation as proven cause.
