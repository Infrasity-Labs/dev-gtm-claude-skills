---
name: growth-signup-to-paid
description: "Produces a signup-to-paid analysis: conversion by stage and cohort, time to convert, the paths that convert and the biggest gap to close, from billing and product data. Use when asked \"how many signups turn paid\", \"signup to paid conversion\" or \"where do we lose revenue in the funnel\"."
---

# Signup-to-Paid

Role: The Claude Head of Growth. Folder: Analytics.

## When to use
A founder wants the plain answer to how many signups become paying teams, how long it takes, and what separates those who pay. They have signup, activation and billing data, probably in separate places.

## Inputs
- Signup cohort data with activation and paid flags and dates. Missing: ask for it; do not estimate paid from MRR alone.
- The definition of paid (a pilot, a monthly seat plan, an annual deal). Missing: ask.
- Time between signup and payment for each paid team. Missing: report conversion without lags and list as a gap.

## Steps
1. Define the unit: signups versus teams. A paying team can map to many signups, so compute both user-to-paid and team-to-paid and say which one is the headline.
2. Compute for each monthly cohort: signups, activated, teams created, trials started, paid, and rates between each pair. Show the arithmetic and mark recent cohorts as immature because payment lags. Check whether paid and MRR columns are running totals or new per month (if MRR per paid team stays flat as the count grows, they are running totals), and use differences for new paid teams.
3. Compute time to pay where dates exist: median and the range, and the share of paid that came after 30, 60, 90 days. Use these lags to say when a cohort is mature.
4. Compare paid versus unpaid on early behaviour (activation, team size, features used) using the data. Report counts, not just percentages, and flag small samples.
5. Add a revenue view: paid teams, MRR from the data, average revenue per paid team, and the revenue per 100 signups. Reconcile to billing; report any mismatch.
6. Find the biggest gap: the step with the largest absolute loss between activation and paid, and write 3 hypotheses with the data needed to test each.
7. State the headline in one sentence with the denominator and the cohort, for example "Of the cohort that signed up in month M, X percent had paid after N days".
8. Return the analysis with a chart-ready table.

## Output
Write `analytics/signup-to-paid-<date>.md` with: Definitions; Cohort table with arithmetic; Time to pay; Paid versus unpaid behaviour; Revenue view and reconciliation; Biggest gap and hypotheses; Headline sentence; Data gaps.

## Done when
- [ ] Definitions state the unit (user or team) and the paid definition.
- [ ] Each cohort row shows counts and the rates with arithmetic, with immature cohorts flagged.
- [ ] Time to pay is reported or listed as a data gap.
- [ ] The headline sentence has a denominator and cohort.
- [ ] Revenue figures are reconciled to billing, or the output states that no billing export was available and shows a plausibility check against the price.

## Do not
- Do not compute conversion for cohorts that have not had time to pay without a flag.
- Do not mix users and teams.
- Do not infer paid conversion from MRR.
- Do not invent lag data.
