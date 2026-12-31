---
name: chief-cash-report
description: "Produces a weekly cash report from bank or ledger exports: balance, inflows, outflows, burn, runway and the three things to watch. Use when someone says \"how much cash do we have\", \"weekly cash report\" or \"what is our burn\"."
---

# Cash Report

Role: The Claude Chief of Staff. Folder: Finance.

## When to use
The founder needs to know where money stands without waiting for the accountant. They provide a CSV of balances or transactions. You compute and explain the numbers, and flag data problems.

## Inputs
- Cash or transaction export. If missing, ask for the last 3 to 6 months of monthly figures.
- Known upcoming one-off payments and receipts: taxes, annual plans, hires, funding. If missing, ask once; otherwise state none were provided.
- Open invoices, for example `invoices.csv`. Optional.
- Accounting basis: cash or accrual. If unknown, treat the data as cash and say so.

## Steps
1. Load the data and check it: months are consecutive, opening cash equals the previous closing cash, and closing equals opening plus revenue minus costs. Report any mismatches with their size before using the numbers. Use the reported closing cash for runway, show the computed closing cash beside it, and flag the gap for the accountant.
2. Compute for each month: total outflow, net burn (outflow minus revenue), and gross burn. Show the arithmetic once for the latest month.
3. Compute average net burn over the last 3 months and the latest month. State which one the runway uses.
4. Compute runway in months as closing cash divided by average net burn. Show a range using the latest-month burn and the 3-month average.
5. Show the trend: revenue growth month over month, and the largest cost lines with share of outflow.
6. Add known upcoming payments and receipts and show the effect on the cash at the end of the next three months.
7. Write the three things to watch, each with a number, and one decision the numbers suggest, labelled a suggestion.

## Output
Write `finance/cash-report-<date>.md` with: data checks, summary table (cash, burn, runway range), monthly table, cost mix, upcoming items, watch list, decision suggestion, assumptions.

## Done when
- [ ] Data consistency checks are reported before the analysis.
- [ ] Runway is shown as a range with the formula and burn basis.
- [ ] Largest cost lines appear with their share of outflow.
- [ ] Upcoming one-offs are shown or explicitly stated as not provided.
- [ ] Assumptions list the accounting basis.

## Do not
- Round a number to look better.
- Include funding that has not closed in cash.
- Give tax or accounting advice; flag items for the accountant.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
