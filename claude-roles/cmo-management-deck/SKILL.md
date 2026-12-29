---
name: cmo-management-deck
description: "Builds a monthly management update for founders or the board: headline, funnel results against targets, what worked and failed, spend, risks and decisions needed, in 8 to 10 slides of text. Use when someone says 'prepare the marketing update', 'board deck for marketing' or 'monthly report to leadership'."
---

# Management Deck

Role: The Claude Devtool CMO. Folder: Measurement.

## When to use
A CMO or founder must report marketing results to leadership. They have funnel numbers and targets and want a concise deck that leads with the outcome and asks for decisions. Leaders read the first slide, so it must hold the story.

## Inputs
- Funnel data and targets (and the target file from `cmo-campaign-targets`). If missing, use the numbers given and state that targets were not set. Confirm the reporting month is complete, or label it partial.
- Campaigns run and their spend (the data may only have a note and a spend column). If missing, ask for the list or mark spend unknown.
- Upcoming plans and decisions required. If missing, derive candidate decisions from the data and mark them proposals. Customer feedback is optional; if none is given, write 'no customer evidence supplied' on that slide.

## Steps
1. Calculate the month's headline numbers from the data: visits, signups, activated, paying teams, spend, and change versus last month and versus the 3 month average. Show the arithmetic in an appendix. Say whether paying teams is a running total or new payers.
2. Compare each number with its target: on, below or above target. For missing targets write 'no target'.
3. Write slide 1: the headline in one sentence (result, reason, what we need), then 3 numbers. A leader should be able to stop reading here.
4. Write slides 2 to 5: funnel with the biggest leak, campaigns (what we did, result per activated team, keep, change or stop), what worked and what failed with evidence, and learning from customers. For a campaign month compare with the neighbouring organic months; if the lift is no bigger than the organic monthly change, say the data shows no lift and that one month cannot prove cause.
5. Write slide 6: spend and efficiency: spend, cost per signup, cost per activated team and cost per paying team, only if the spend data exists.
6. Write slide 7 and 8: risks and dependencies (for example engineering time for onboarding fixes) and next month's plan with targets.
7. Write the last slide: decisions needed, each with options, a recommendation, an owner and a deadline.
8. Check the deck: every number appears in the data, no claim without evidence, no jargon, and each slide has a title that says the point.

## Output
Write `measurement/management-deck-<date>.md`, one section per slide with a point-stating title, the content in bullets or a small table, speaker notes, plus an appendix of calculations and data sources.

## Done when
- [ ] Slide 1 states the outcome, reason and ask in one sentence with 3 numbers.
- [ ] All numbers are traceable to the data or the appendix arithmetic.
- [ ] Each campaign has a keep, change or stop recommendation.
- [ ] The final slide lists decisions with options, a recommendation, owner and deadline.
- [ ] Missing targets or spend are marked, not filled.

## Do not
- Do not invent or round numbers to look better.
- Do not hide misses; show what failed.
- Do not use vanity metrics as headline.
- Do not exceed 10 slides.
