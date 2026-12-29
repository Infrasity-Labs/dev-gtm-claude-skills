---
name: docs-docs-report
description: "Writes a monthly docs performance report that ties docs work to activation and support, with honest caveats and next actions. Use when asked 'docs report for leadership', 'show docs impact' or 'monthly docs metrics'."
---

# Docs Report

Role: The Claude Docs Lead. Folder: Docs Metrics.

## When to use
Leadership asks whether docs matter. The owner has traffic, signup, activation and support numbers and needs a one-page story with evidence and limits.

## Inputs
- Funnel numbers. If missing, ask for the last two months.
- Docs activity: pages shipped, fixes, and dates. If missing, list what is unknown.
- Support, search and rating data.

## Steps
1. Lay out the funnel for the period and the previous one: docs visits, signups, activated, paying. Compute conversion between each pair and the change, showing the arithmetic. If only one period is available, report that period, write "change: not available (no previous period)" and never invent a previous one.
2. Add docs-specific metrics: top pages, search zero-result rate, ratings, support tickets mentioning docs, time to first success if measured.
3. List docs changes shipped and their dates. For each, say which metric it could move, and compare before and after windows. If no change list or dates were provided, write "unknown" and skip the comparison.
4. State what you can and cannot conclude: correlation, small samples, missing attribution, seasonality. Never claim causation from a before and after alone.
5. Write three insights, each as claim, evidence, confidence (high, medium, low).
6. Write the next month's plan: three actions linked to the weakest funnel step, with the metric and target as a stated goal, not a forecast.
7. Write a 150-word executive summary last, using only numbers from the report.

## Output
Write `docs-metrics/docs-report-<date>.md` with: executive summary; funnel table with conversions; docs metrics; changes shipped; insights with confidence; limits; next month plan; data sources.

## Done when
- [ ] Funnel conversions are computed correctly from the given numbers.
- [ ] Each insight shows evidence and a confidence level.
- [ ] A limits section names causation and sample caveats.
- [ ] Every number in the summary appears in the body.

## Do not
- Do not invent numbers or targets presented as results.
- Do not claim docs caused signups without attribution evidence.
- Do not hide a metric that went down.
