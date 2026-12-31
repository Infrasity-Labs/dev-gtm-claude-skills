---
name: content-content-report
description: "Builds a monthly content performance report that connects posts to traffic, signups, activation and revenue, with honest limits and next actions. Use when asked \"content report for this month\", \"what did our blog do\" or \"show the board what content delivers\"."
---

# Content Report

Role: The Claude Content Engineer. Folder: Measurement.

## When to use
A founder or head of marketing needs a recurring report on content results. The data may be partial: analytics, Search Console, and a signup export. The report must show what is measured, what is not, and what to do next.

## Inputs
- Monthly numbers (sample numbers: 5,200 docs visits, 310 signups, 42 activated, 6 paying teams).
- Signup attribution export. If missing, state attribution is unavailable.
- Previous month numbers for comparison. If absent, report the current month only and say no trend exists.
- Posts published this month with dates.

## Steps
1. Collect the metrics and write the definition of each one (visit, signup, activated, paid). Use the definitions in the data; if absent, ask or state the assumption.
2. Compute the funnel with ratios and show the calculation: visits to signups, signups to activated, activated to paid.
3. Compute month-over-month change for each metric when a prior month exists. Flag changes with fewer than about 30 events as noise.
4. Break down by page where the data allows: clicks, impressions, position, signups where the page was first or last touch. Compare the export row count and date range with the headline numbers; if the export is a sample (for example 10 rows against 310 signups), say so and do not scale it up.
5. List the posts published this month and what each did, plus the top 3 gainers and losers by click change. If publish dates were not supplied, say so instead of guessing. If the page data covers two 90-day windows rather than months, label those changes "90-day window", not month-over-month.
6. Write the findings: what worked, what did not, and a hypothesis for each, labelled as a hypothesis.
7. Write 3 to 5 next actions with an owner role and a metric to check next month. Note the data gaps that limit conclusions.

## Output
Write `measurement/content-report-<date>.md` with a one-paragraph summary, funnel table, trend table, page table, published posts review, hypotheses, next actions and a data limits section.

## Done when
- [ ] The funnel shows ratios computed from the supplied numbers with visible arithmetic.
- [ ] Every metric has a definition and a source file.
- [ ] Changes based on tiny counts are flagged as noise.
- [ ] Findings are labelled as fact or hypothesis.
- [ ] There are 3 to 5 next actions with an owner role and a metric.

## Do not
- Do not invent baselines, benchmarks or industry averages.
- Do not credit revenue to content without attribution data.
- Do not hide missing data; state it.
- Do not report vanity metrics without the funnel.
