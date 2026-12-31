---
name: growth-budget-pacing
description: "Produces a paid budget pacing tracker and a reallocation recommendation from spend and results to date, with daily pace, projected month end and actions. Use when asked for \"budget pacing\", \"are we overspending\" or \"reallocate ad spend\"."
---

# Budget Pacing

Role: The Claude Head of Growth. Folder: Paid.

## When to use
A month of paid spend is underway. The team has spend and results per campaign and wants to know if they are on pace, which campaigns earn their budget and what to shift.

## Inputs
- Budget for the period and dates. Missing: ask for budget and period.
- Spend and results per campaign to date, including downstream results. Missing: ask for the export; do not estimate.
- Break-even cost per qualified outcome (see `paid/channel-tests-*.md`). Missing: compute from price and rates or flag it.

## Steps
1. Compute the pacing: percent of budget spent versus percent of period elapsed, daily average spend, projected month end spend at the current pace, and the days of budget remaining. Show formulas.
2. Compute per campaign: cost per click, cost per signup, per activated user, per sales-qualified lead, and per paid team where counts exist. Show the counts behind each cost, and flag any with under 10 outcomes as low confidence.
3. Compare each campaign to break-even and classify: scale, hold, fix, or pause. Write the rule used for each class.
4. Recommend a reallocation: move X dollars from campaigns classed pause or fix to those classed scale, with caps on increases (up to about 20 percent per step to avoid resetting learning). State the expected effect as a hypothesis, not a forecast. If the caps stop you from moving all the freed money, say so and state where the rest goes.
5. List which pacing checks need a platform export you do not have (daily caps, schedule, impression share) instead of guessing, then check for pacing errors: daily caps, ad schedule, uneven spend early, a campaign limited by budget or by audience size, and platform delivery problems.
6. Set alerts: spend above 120 percent of pace, cost per activated above 2x break-even for 7 days, zero conversions after a set spend.
7. Write the next review date and what data would change the recommendation.
8. Return the tracker table and the action list.

## Output
Write `paid/budget-pacing-<date>.md` with: Period and budget; Pace table (spent, elapsed, projected); Campaign table (spend, outcomes, costs, class); Reallocation plan; Pacing issues; Alerts; Next review.

## Done when
- [ ] Pace calculations are shown and projected spend is derived from them.
- [ ] Every campaign has costs per downstream outcome with the counts behind them and a confidence flag.
- [ ] Each campaign has a class with a written rule.
- [ ] The reallocation sums to zero net change, or the output states the net change in committed spend (increase or decrease) and what happens to the difference.
- [ ] Alert thresholds are defined.

## Do not
- Do not move more than the stated cap on one campaign without justification.
- Do not judge on fewer than 10 outcomes without flagging it.
- Do not forecast revenue from clicks.
- Do not invent conversion counts.
