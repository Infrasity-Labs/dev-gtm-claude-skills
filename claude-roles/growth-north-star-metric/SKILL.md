---
name: growth-north-star-metric
description: "Produces a north star metric recommendation with definition, input metrics, counter-metrics and a decision memo, for a product-led developer tool. Use when asked \"what should our north star be\", \"pick one metric for the company\" or \"what do we optimise\"."
---

# North Star Metric

Role: The Claude Head of Growth. Folder: Growth Model.

## When to use
A founder or head of growth wants one metric the whole team can move, tied to customer value and revenue. The team currently tracks signups or stars, which are easy to inflate.

## Inputs
- Product brief and pricing. Missing: ask for the one-line description of what the user does that is valuable.
- Current metrics the team reports and how they are defined (a dashboard, a spreadsheet).
- The billing unit (seat, usage, flat pilot). If unknown, state the assumption.

## Steps
1. Write the value moment of the product in one sentence from the user perspective (for the example brief: a migration applied safely after a shadow run). Say where it appears in the data as an event.
2. List 5 to 8 candidate metrics across the types: acquisition (signups), engagement (weekly active teams), value (successful core actions per team per week), revenue (MRR, paying teams). Write each definition precisely with numerator, denominator and time window.
3. Score every candidate 0 to 2 on: reflects customer value, leads revenue, can be moved by the team in a quarter, hard to game, measurable today. Show the score table with one line of reasoning per cell that is not obvious.
4. Choose one. A candidate scoring 0 on "can be moved by the team in a quarter" is not eligible, whatever its total. If the top totals tie, prefer a value-delivered count at team level (for example weekly teams with at least one applied migration) over a user count or a revenue lag measure. If the total score and your choice disagree, say so and explain. State why the runner-up lost.
5. Define 3 to 5 input metrics that decompose the north star (new activated teams, retained teams, reactivated teams) as a simple equation, and name an owner per input.
6. Add 2 counter-metrics that stop gaming (for example rollbacks per applied migration, support tickets per active team, or paid conversion) and the threshold that would trigger a review.
7. Set the current baseline from the data. If the data cannot produce it, write exactly which event must be instrumented and who adds it.
8. Write the memo and one slide-ready sentence: "Our north star is X, currently Y, and it moves when Z."

## Output
Write `growth-model/north-star-metric-<date>.md` with: Value moment; Candidate table with scores; Decision and rationale; Definition (numerator, denominator, window, event names); Input metric equation and owners; Counter-metrics; Baseline or instrumentation gap; The one-sentence statement.

## Done when
- [ ] Exactly one north star is chosen with a precise definition (numerator, window, event).
- [ ] The candidate table has at least 5 metrics scored on the stated criteria.
- [ ] Input metrics form an equation that reconciles with the north star.
- [ ] At least 2 counter-metrics with trigger thresholds are listed.
- [ ] The baseline is computed from provided data or the instrumentation gap is named.

## Do not
- Do not pick signups, stars or revenue alone without arguing it against the criteria.
- Do not invent a baseline number.
- Do not define the metric with vague words like "engaged".
- Do not add more than one north star.
