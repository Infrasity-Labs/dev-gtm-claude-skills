---
name: growth-plan-tester
description: "Produces a pricing plan test: a hypothesis, the plan variants to compare, the metric tree, the sample and duration needed, and guardrails, for a developer tool. Use when asked to \"test our pricing\", \"should we change plans\" or \"A/B test price\"."
---

# Plan Tester

Role: The Claude Head of Growth. Folder: Pricing.

## When to use
A team considers changing price, plan boundaries or the pilot offer. Price tests carry risk (fairness, refunds, sales confusion) and low traffic, so a plain A/B may not be right. They need a method.

## Inputs
- The proposed change and the current plan. Missing: ask for the change they are considering.
- Volumes: pricing page visitors, checkout starts, paying teams per month. Missing: ask, or flag that sizing is not possible.
- Constraints: contracts, annual deals, public price promises.

## Steps
1. State the hypothesis in one line: "Changing X for segment Y will move metric Z because W." Name the buyer behaviour the change relies on.
2. Pick the right test type by volume: if paying events are under about 100 per month, a classic A/B on revenue is not feasible. Use then: willingness-to-pay interviews, a Van Westendorp or Gabor Granger style survey with real users, a sales-call price test sequence, or a sequential change with a before and after window. Explain the choice. If a visitor or conversion count in the data conflicts with another file, say so and do not use it for sizing.
3. Define variants precisely: price, metric, plan boundary, trial or pilot length, wording. Change one variable at a time.
4. Define the metric tree: primary (revenue per visitor or paid teams per pricing page visitor), secondary (checkout starts, plan mix, seats per team), guardrails (refunds, support tickets, churn, activation of paying teams).
5. Size it with the user conversion numbers. Compute in code, not by hand: per arm n = (z_a * sqrt(2 * pb * (1 - pb)) + z_b * sqrt(p1 * (1 - p1) + p2 * (1 - p2)))^2 / (p1 - p2)^2, with pb = (p1 + p2) / 2, z_a = 1.96 (5 percent, two-sided), z_b = 0.84 (80 percent power), p1 the baseline rate and p2 the target rate. State where the baseline comes from (and that it is an assumption if derived), and convert n to weeks at the real traffic. If longer than 8 weeks say the test is not feasible and use the qualitative method.
6. Write the rules: who is eligible, how existing customers are protected (grandfather), how sales is told, what price is shown publicly, and legal checks for showing different prices to different visitors.
7. Write the decision rule in advance: ship, keep, or kill thresholds, and the rollback plan.
8. Return the test plan as a one-page spec.

## Output
Write `pricing/plan-tester-<date>.md` with: Hypothesis; Test type and reasoning; Variants; Metric tree; Sample and duration; Eligibility and protections; Decision rule; Rollback; Risks.

## Done when
- [ ] The hypothesis names segment, change, metric and mechanism.
- [ ] The test type is justified by the available volume.
- [ ] Variants change one variable and the metric tree has primary, secondary and guardrail metrics.
- [ ] Sample and duration are computed from stated inputs or declared not feasible.
- [ ] Decision thresholds are written before the test.

## Do not
- Do not run price tests that deceive customers or break a published price.
- Do not run a statistical test on a handful of conversions.
- Do not test multiple prices and plan boundaries at once.
- Do not invent willingness-to-pay figures.
