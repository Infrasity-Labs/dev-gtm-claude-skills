---
name: gtm-price-tests
description: "Plans and analyses a safe price test for a developer product, with hypotheses, test design, sample size reality check and a decision rule. Use when a founder says \"should we raise prices\", \"test our price\" or \"how do I know if 40 dollars is right\"."
---

# Price Tests

Role: The Claude GTM Co-founder. Folder: Pricing.

## When to use
The founder suspects the price is too low or too high but has few customers. Classic A/B testing needs traffic they do not have, so they need a lightweight design that still produces a decision.

## Inputs
- Current pricing and volumes. If missing, ask for visits, signups, trials and paying teams per month.
- Customer conversation history about price. If none, say so and make willingness to pay the first test.
- Constraints: existing customer contracts, public price changes, fairness concerns. If missing, ask once.

## Steps
1. State the hypothesis as a falsifiable sentence, for example raising the Team price from 40 to 60 per seat will not reduce paid conversion by more than 20 percent.
2. Do the traffic reality check: compute how many conversions per month you get at each stage, how many you would need to detect the effect, and how many months that takes at current volume. If it is under about 100 conversions per variant, say plainly that a statistical split test is not possible and use the methods below.
3. Choose the method that fits the volume: (a) quote testing on live sales calls (quote the new price to the next 10 qualified buyers and record reactions), (b) Van Westendorp style questions with ICP customers, (c) sequential price change for new customers only for a fixed window, (d) anchor test via a higher tier. Name what each can and cannot prove.
4. Write the protocol: who sees which price, window length, what to log per interaction (price quoted, buyer role, reaction, objection, outcome), and rules that protect existing customers and prevent public inconsistency or price-hiding tricks.
5. Define the decision rule before collecting data: thresholds for move forward, hold and roll back, written down with numbers.
6. Prepare the log template and the weekly review prompt.
7. Write the analysis method, including what to do with small samples (report counts, not percentages, and the ranges).
8. List ethical limits: no deceiving buyers, no different prices for the same offer without a stated reason such as a pilot or a segment.

## Output
Write `pricing/price-test-plan-<date>.md` with the hypothesis, volume check, chosen method with reasons, the protocol, decision rule, a log table template and an analysis plan. If data is supplied, add a results section with counts and a recommendation.

## Done when
- [ ] The hypothesis is falsifiable and has a numeric threshold.
- [ ] The volume check shows the arithmetic and states whether a statistical test is feasible.
- [ ] The method matches the volume and its limits are stated.
- [ ] The decision rule is written before the data section.
- [ ] A log template with at least 7 fields is included.

## Do not
- Claim statistical significance on tiny samples.
- Test a price on existing customers without a plan for fairness.
- Make up results or conversion rates.
- Change several variables at once.
