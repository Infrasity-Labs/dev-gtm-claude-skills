---
name: growth-board-slide
description: "Writes a board or investor growth slide: headline metric, trend, drivers, what changed, next quarter plan and asks, in a one-slide format with a speaker note and data table. Use when asked for a \"board slide\", \"investor growth update\" or \"one slide on growth\"."
---

# Board Slide

Role: The Claude Head of Growth. Folder: Analytics.

## When to use
A founder needs one slide for a board or investor update that tells the true growth story for a product-led developer tool, using the numbers they actually have, with caveats a sceptical investor would respect.

## Inputs
- Metrics by month for 4 to 6 months. Missing: ask for them; do not fill gaps.
- The goal and plan for next quarter (for example `growth-model/goal-tree-*.md`). Missing: write the plan section as "to be set" with options.
- Context: launches, hires, spend, major wins and misses this period. Missing: ask for the single biggest thing that changed.

## Steps
1. Choose the one headline: the metric that best tells the truth about growth (paying teams or MRR with the activation rate), and write it in one sentence with the number and the period.
2. Build the data table: the 4 to 6 month trend for visits, signups, activation rate, paid teams, MRR; compute the month over month growth and the compound monthly rate with the arithmetic shown. Show the base size next to every growth rate.
3. Write the drivers: what moved the headline (a channel, a launch, a fix) with evidence from the data, or "not established".
4. Write the honest part: the weakest metric (for example activation at 14 percent of verified signups) and what is being done about it. Investors trust slides that name the problem.
5. Write the plan: top 3 bets for the next quarter, each with a target number, a leading indicator and an owner; and the asks (introductions, hires, decisions) as concrete items.
6. Design the slide layout: title as the takeaway sentence, left side chart spec (line chart of paid teams and MRR; a funnel for the latest month), right side 3 bullets, footer with data source and date. Produce a text layout and, if the user wants, a markdown table for the chart data.
7. Write 150 words of speaker notes, and a list of likely questions with answers using only the data. Where an answer rests on a handful of outcomes, state the count, and label run rates as run rates, not forecasts.
8. Check for integrity: every number on the slide appears in the data table; supplied data is labelled if used.

## Output
Write `analytics/board-slide-<date>.md` with: Slide title and layout; Chart data table; Bullets; Plan and asks; Speaker notes; Likely questions and answers; Number trace (each slide number to its source).

## Done when
- [ ] The slide has a takeaway title and one headline metric with number and period.
- [ ] Growth rates are computed with arithmetic shown.
- [ ] The weakest metric is stated with the action.
- [ ] Plans have targets, indicators and owners, and the asks are concrete.
- [ ] A number trace links every number to the data.

## Do not
- Do not hide a declining metric.
- Do not use a growth rate from a tiny base without noting the base.
- Do not invent customers, logos or forecasts.
- Do not add more than one slide of content.
