---
name: chief-metrics-sheet
description: "Designs and fills an investor metrics sheet: definitions, formulas, monthly values and data-quality notes, from raw exports. Use when someone says \"build a metrics sheet\", \"what KPIs should I track for investors\" or \"clean up our numbers\"."
---

# Metrics Sheet

Role: The Claude Chief of Staff. Folder: Investors.

## When to use
Investors ask for the same numbers repeatedly and definitions drift. The user provides raw data. You build one agreed sheet with clear definitions and note where the data is weak.

## Inputs
- Raw exports: revenue, customers, product usage, funnel, cash, for example `cash.csv`, `clients.csv` and the sample monthly numbers. If missing, ask which exports exist.
- The investors' or the board's requested metrics. If missing, use the default set in step 2.
- Definitions already in use. Optional.
- Months to include. If missing, use the last 6.

## Steps
1. List the data sources and the period covered by each. Note any gaps or overlaps.
2. Choose the metric set by stage: MRR, net new MRR, paying customers, churned MRR, logo churn, signups, activated teams, activation rate, cash, net burn, runway, and gross margin if costs are known. Drop any that the data cannot support and say why.
3. Write a definition for each: formula, source column, inclusion rules, and period. Example: activation rate equals activated teams divided by signups in the same month.
4. Calculate the values by month and show the formula applied to the latest month.
5. Run data-quality checks: totals reconcile, no negative or duplicate rows, definitions identical across months. List the failures.
6. Add a notes column explaining anomalies and a confidence flag for each metric: high, medium or low.
7. List the instrumentation to add for missing metrics, ordered by value to investors.

## Output
Write `investors/metrics-sheet-<date>.md` with a table of definitions, a monthly values table (also a `.csv` copy saved beside it), data-quality results, notes and flags, and the instrumentation backlog.

## Done when
- [ ] Each metric has a formula, source and inclusion rule.
- [ ] Latest month values reconcile to the input and the formula is shown.
- [ ] Data-quality failures are listed.
- [ ] Each metric has a confidence flag.
- [ ] Unsupported metrics are dropped with a reason.

## Do not
- Calculate a metric the data cannot support.
- Change definitions between months without flagging it.
- Count pilots or free users as paying.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
