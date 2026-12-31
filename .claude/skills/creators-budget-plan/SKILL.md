---
name: creators-budget-plan
description: "Builds a creator campaign budget with a spend split by creator and format, production and boost costs, a reserve and break-even targets. Use when someone says 'plan the creator budget', 'how should we split 10,000 USD', or 'what will this campaign cost in total'."
---

# Budget Plan

Role: The Claude Creator Manager. Folder: Pricing.

## When to use
The team has a total budget or a goal and a shortlist. The manager needs a line-by-line plan that survives finance review and shows what each dollar is expected to produce.

## Inputs
- Total budget and currency. If missing, ask once; if there is none, offer three tiers (small, medium, large) and say so.
- Shortlist with quotes or estimated rates.
- Funnel numbers from the brief (for example 310 signups, 42 activated, 6 paying teams per month and 40 USD per seat). If missing, state assumptions plainly.
- Launch date and campaign length.

## Steps
1. List cost lines: creator fees, agency or platform fees, product access and credits, creative or editing support, paid boosts, tracking tools, discount budget, and a contingency of 10 to 15 percent.
2. Allocate by creator with a rule that holds up: for example 60 to 70 percent of the total to proven fits, 20 to 30 percent to test creators, 10 to 15 percent to reserve (the reserve is the contingency line, not a second one). Put non-fee lines (boosts, credits, tools) inside the bucket they serve. Show the rule and let the user change it.
3. For each line, give the estimated views from the median and the expected clicks at a stated click rate. Take click-rate and conversion assumptions from the user's past data; otherwise mark them as assumptions with a low, base and high case.
4. Compute funnel scenarios: signups, activated teams and paying teams, using the brief's observed rates. Show the arithmetic and label it as scenario, not forecast.
5. Compute break-even: the number of paying seats needed to recover the spend, using the product price and a stated retention assumption.
6. Hold part of the budget as gated lines, which are counted in the total but not released until checked. Set decision gates: after creator one, review the first 14 days of views and clicks; do not release the second payment tranche until the checkpoint is met.
7. Add payment terms: deposit and final payment on publish, and a cap on total commitment.

## Output
File `pricing/budget-plan-<date>.md`: budget table by line and creator, assumptions, three scenarios, break-even, decision gates, payment terms.

## Done when
- [ ] Every cost line has an amount and the total equals the stated budget.
- [ ] Includes a contingency and a decision gate before further spend.
- [ ] Scenarios show the arithmetic and label assumptions as assumptions.
- [ ] A break-even number is computed from the product price.
- [ ] Allocation rule is stated.

## Do not
- Do not present scenario numbers as predictions.
- Do not leave out taxes, fees or product credits if they apply.
- Do not spend the whole budget before the first result is measured.
