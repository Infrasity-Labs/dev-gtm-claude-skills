---
name: growth-sample-sizer
description: "Calculates the sample size and run time for an A/B test from a baseline rate, minimum detectable effect, power and significance, and explains the result and alternatives. Use when asked \"how many visitors do we need\", \"can we test this\" or \"how long should the test run\"."
---

# Sample Sizer

Role: The Claude Head of Growth. Folder: Experiments.

## When to use
A growth person must know whether an A/B test is feasible at their traffic. They have a baseline conversion and weekly visitors, and need the number, the assumptions and options if the number is too large.

## Inputs
- Baseline conversion rate and the metric. Missing: ask for baseline.
- Weekly eligible visitors per surface, both arms combined (total traffic to the page, not per variant). Missing: ask.
- Minimum effect worth shipping (relative or absolute). Missing: propose 3 values (10, 20, 30 percent relative) and compute each.

## Steps
1. State the inputs: baseline p1, relative minimum detectable effect, power (default 80 percent), significance (default 5 percent, two-sided), allocation (50/50).
2. Compute p2 = p1 x (1 + MDE). Use the two-proportion formula n per variant = ((z_alpha/2 x sqrt(2 x pbar x (1 - pbar)) + z_beta x sqrt(p1 x (1 - p1) + p2 x (1 - p2)))^2) / (p2 - p1)^2, with pbar = (p1 + p2) / 2, z_alpha/2 = 1.96 and z_beta = 0.84 (scipy's exact 1.960 and 0.842 are fine; say which you used). Use code (Python) to compute rather than by hand and print the result.
3. Produce a table across at least 3 MDE values: n per variant, total visitors, weeks at the given weekly traffic (round up to whole weeks; apply a 7 day minimum).
4. Interpret: if weeks exceed 6 to 8, the test is not practical. Offer options: raise the MDE and accept bigger effects only, test a higher-traffic step (an earlier funnel step), combine pages, use a more frequent proxy metric (a clicked CTA, with a plan to validate against the real outcome), run a pre/post or qualitative study, or ship without a test where the change is low risk.
5. Note the traps: peeking inflates false positives; multiple variants need correction or more traffic; with several metrics pick one primary; tiny baselines violate the normal approximation, so use an exact method in that case and say which.
6. Check the plausibility of the effect: a 50 percent relative lift on a headline is rarely realistic; say so as guidance without citing numbers you did not verify.
7. Return the table and a plain-language verdict: feasible, feasible with larger MDE, or not feasible, and what to do.

## Output
Write `experiments/sample-sizer-<date>.md` with: Inputs; Formula and code used; Results table; Verdict; Alternatives if not feasible; Traps; The code snippet so the result can be re-run.

## Done when
- [ ] Inputs and formula are stated, and results come from code actually run.
- [ ] Results cover at least 3 MDE values with visitors per variant and weeks.
- [ ] A clear verdict is given for the stated traffic.
- [ ] Alternatives are provided when the test is not feasible.
- [ ] The code is included so the user can rerun it.

## Do not
- Do not compute by hand from memory when code can be run.
- Do not hide that tiny baselines need exact methods.
- Do not pick an MDE to make the test look feasible without saying so.
- Do not give a verdict without the traffic input.
