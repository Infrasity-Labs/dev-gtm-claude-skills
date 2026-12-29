---
name: chief-runway-model
description: "Builds a runway model with base, upside and downside scenarios from monthly numbers, plus the levers that extend runway and the dates to act. Use when someone says \"model our runway\", \"what if we hire two engineers\" or \"when do we need to raise\"."
---

# Runway Model

Role: The Claude Chief of Staff. Folder: Finance.

## When to use
The founder is deciding whether to hire, spend or raise. They provide cash, burn and revenue history and the choices under consideration. You build transparent scenarios with every assumption visible.

## Inputs
- Monthly cash history. If missing, ask for current cash, monthly costs and monthly revenue.
- Planned changes: hires with start month and cost, price changes, spend commitments. If missing, ask once.
- Revenue growth assumption or pipeline, for example `pipeline.csv`. If missing, derive the recent average growth and label it a trend, not a forecast.
- Fundraising lead time. If missing, assume 6 months from first outreach to cash and say so.

## Steps
1. State the starting point: cash, last 3-month average revenue and cost, and net burn. Show the arithmetic.
2. Define three scenarios. Base: recent trend continues. Downside: revenue flat and a stated cost rise. Upside: revenue growth at a stated higher rate. Put the growth and cost numbers in an assumptions table.
3. Project 18 months month by month for each scenario: revenue, costs, net burn, closing cash. Mark the month cash hits zero.
4. Add each planned change as its own line so its effect can be isolated, for example "hire two engineers: runway falls by N months".
5. Compute the latest safe date to start fundraising: the zero-cash month minus the lead time and a three-month buffer.
6. List levers ranked by months gained: spend cuts, price changes, collecting invoices, delaying hires. Estimate each from the data, with the arithmetic.
7. Write the one-paragraph decision memo: what the model says, what it does not know, and the next review date.

## Output
Write `finance/runway-model-<date>.md` with: starting point, assumptions table, three scenario tables, effect of each planned change, fundraising date, levers, decision memo. Add a `.csv` copy of the monthly projections if useful.

## Done when
- [ ] Every assumption appears in an assumptions table.
- [ ] Three scenarios project at least 12 months and mark the zero-cash month.
- [ ] Each planned change has an isolated effect on runway in months.
- [ ] The fundraising start date shows its formula.
- [ ] The memo states what the model does not know.

## Do not
- Present a projection as a forecast without its assumptions.
- Count unsigned deals as revenue in the base case.
- Give investment or tax advice.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
