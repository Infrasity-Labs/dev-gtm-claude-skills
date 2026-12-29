---
name: cmo-signup-funnel
description: "Builds a developer funnel report from visits to signups, activation and paid teams, with stage conversion rates, trend, biggest leak and source breakdown. Use when someone says 'analyse our funnel', 'where do we lose people' or 'monthly funnel numbers'."
---

# Signup Funnel

Role: The Claude Devtool CMO. Folder: Measurement.

## When to use
The team has monthly counts but no one has turned them into stage rates and a diagnosis. The user provides numbers from analytics, product data and billing. The report must label small samples honestly.

## Inputs
- Funnel data by month and source. If missing, ask for visits, signups, activated and paid per month. Ask or assume whether the paid column is a running total of paying teams or new payers in the month, and say which.
- Definitions of each stage, especially activation. If missing, write the assumed definition and flag it.
- Campaign or event calendar for annotation. If missing, mark spikes 'cause unknown'.

## Steps
1. Load the data and check it: months in order, no negative or missing values, stage counts not rising from stage to stage (activated greater than signups is an error), the latest month possibly incomplete, and a paid column that is a running total (then it is a stock, not a monthly flow). List data issues and do not repair them silently.
2. Compute the conversion for each stage and month: visit to signup, signup to activation, activation to paid. Show a table with counts, rates and the formula once. Round to 1 decimal. If paid is a running total, mark activation to paid as 'stock over flow, indicative only'. For any rate with a small count (under 30 events in the numerator) show the count and an approximate 95 percent interval, and say the rate is imprecise.
3. Compute the trend: the change from the first to the last month in counts and rates, and the 3 month average against the previous 3. Say 'no clear trend' when changes are within month-to-month noise (use the range of the monthly values as the reference). Report only what the months show; with 6 months say it is a short window.
4. Find the biggest leak: the stage with the lowest rate and the largest number of people lost, and say which matters more. Compare the effect of a 1 point improvement at each stage on paid teams (show arithmetic, using the latest month's rates).
5. Break down by source if data exists and mark any source with fewer than 30 signups as 'too small to compare'. If only free-text notes exist (for example 'organic only', 'newsletter sponsorship'), say there is no source column and do not split counts by it.
6. Annotate months with campaign events and explain spikes only where an event is recorded.
7. Write 3 recommendations tied to numbers, with the next measurement and who should do it. Suggest the instrumentation to add where data was missing.

## Output
Write `measurement/signup-funnel-<date>.md` with sections: Data quality notes, Funnel table, Trend, Biggest leak with arithmetic, Source breakdown, Annotated events, Recommendations, Missing instrumentation.

## Done when
- [ ] Data checks were run and issues listed.
- [ ] The table shows counts and conversion rates for every month and stage.
- [ ] The biggest leak is identified with arithmetic.
- [ ] Small sample sources are labelled.
- [ ] All recommendations cite a specific number from the table.

## Do not
- Do not extrapolate trends from fewer than 3 months.
- Do not attribute causes without recorded events.
- Do not fix data silently.
- Do not mix visits and unique visitors.
