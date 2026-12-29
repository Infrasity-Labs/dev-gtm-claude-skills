---
name: growth-test-design
description: "Produces a one-page experiment design: hypothesis, variants, metrics, population, randomisation, duration, guardrails and decision rule, ready for engineering and analytics. Use when asked to \"design this A/B test\", \"write the experiment spec\" or \"how should we run this test\"."
---

# Test Design

Role: The Claude Head of Growth. Folder: Experiments.

## When to use
A prioritised idea is ready to run. Someone must specify it so it can be built, analysed fairly and read out without arguments afterward.

## Inputs
- The idea or hypothesis and surface (for example `experiments/test-backlog-*.md` or a single idea such as a copy button in the quickstart). Missing: ask for the change and the page.
- Baseline conversion and weekly volume. Missing: ask; mark sizing as pending.
- The tools used (feature flags, A/B platform, analytics). Missing: assume a feature flag and server-side assignment and write that down.

## Steps
1. Write the hypothesis in the form: "If we [change] for [population], then [primary metric] will [direction] because [mechanism]". Add what we will do with each result.
2. Define the unit of randomisation (visitor, user, account) and eligibility. Use account level for team features to avoid contamination; note cross-device and logged-out to logged-in handling.
3. Define variants exactly: what changes and what is held constant, with screenshots or copy attached. One substantive change per test; bundled changes are a "package test" and labelled so.
4. Define metrics: primary (one), secondary, guardrails (activation, errors, support tickets, page speed), and the exact event definitions and attribution window.
5. Size: baseline, minimum detectable effect (the smallest change worth shipping), power 80 percent, alpha 5 percent, one or two sided (state it), visitors per variant, calendar days using weekly traffic, rounded up to whole weeks to cover weekday cycles. Run the calculation with the sample sizer method and show the formula. If you set the minimum effect to fit the traffic rather than the business value, say so.
6. Write the quality checks: sample ratio mismatch check, event firing verified in QA, no overlapping tests on the surface, a stop rule for harm (guardrail breaches), and no peeking before the planned end unless using a sequential method you name. Give the harm stop rule a numeric threshold and a minimum sample.
7. Write the decision rule: ship if the primary metric improves beyond the threshold and guardrails hold, hold if flat, revert if harm. Add the owner of the decision and the readout date.
8. Return the spec.

## Output
Write `experiments/test-design-<date>.md` with: Hypothesis and decision per outcome; Population and randomisation; Variants; Metrics with event definitions; Sample size and duration; QA and stop rules; Decision rule; Owners and dates.

## Done when
- [ ] The hypothesis includes change, population, metric, direction and mechanism.
- [ ] The unit of randomisation and eligibility are specified.
- [ ] The sample size calculation shows inputs, formula and result, or the test is declared not feasible.
- [ ] Guardrails and a stop rule for harm are defined.
- [ ] The decision rule is written before the test and names an owner.

## Do not
- Do not test multiple changes and call it a clean result.
- Do not change the primary metric after seeing data.
- Do not call tests early.
- Do not skip the sample ratio mismatch check.
