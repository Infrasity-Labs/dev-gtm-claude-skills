---
name: growth-readout-writer
description: "Writes an experiment readout from raw results: the statistical test, effect and interval, guardrail checks, a decision and the learning for the log. Use when asked to \"write up this test\", \"did the variant win\" or \"experiment readout\"."
---

# Readout Writer

Role: The Claude Head of Growth. Folder: Experiments.

## When to use
A test has finished or is ready for a decision. The team has counts per variant and a design doc, and wants an honest readout that a sceptical reader would accept.

## Inputs
- Results per variant: visitors and conversions, dates. Missing: ask for counts; do not proceed on percentages alone.
- The test design (hypothesis, planned sample, decision rule) from `experiments/test-design-*.md`. Missing: note the design was not pre-registered and downgrade confidence.
- Guardrail data. Missing: list guardrails not checked.

## Steps
1. Restate the hypothesis, decision rule and planned duration. Compare the actual to the plan: dates, sample reached, and any deviations (bugs, overlapping launches, traffic shifts).
2. Check validity: sample ratio mismatch (compare the observed split to the planned split with a chi-square test), duration covering whole weeks, no tracking breaks.
3. Compute per variant: rate, absolute and relative difference, a 95 percent confidence interval for the difference, and a p-value from a two-proportion z-test (or Fisher exact for small counts); use the pooled variance for the p-value and the unpooled variance for the interval. Use code and include it.
4. If several variants or metrics were looked at, state the multiple comparison issue and adjust or flag it. A significant secondary metric does not rescue a failed primary.
5. Translate to impact: what the confidence interval means in extra signups or paid teams per month at current traffic, as a range using stated assumptions. Do not turn the point estimate into a promise.
6. Check guardrails and segments: report segment findings as exploratory, with a note that they need a follow-up test.
7. Decide per the pre-written rule: ship, keep, revert or extend (extension only if the rule allowed it). If no rule existed, say so, apply a labelled default (ship only if the 95 percent interval excludes zero and guardrails hold) and lower the confidence. State the confidence level in plain words.
8. Write the log entry: hypothesis, result, decision, learning, and the next test it suggests. Return a one paragraph summary for non-analysts.

## Output
Write `experiments/readout-<date>.md` with: Summary paragraph; Hypothesis and plan versus actual; Validity checks; Results table (rates, difference, CI, p-value); Impact range; Guardrails and segments; Decision; Log entry; Code used.

## Done when
- [ ] Results include rates, difference, confidence interval and p-value computed by code that is shown.
- [ ] The validity checks include sample ratio and duration.
- [ ] The decision follows the pre-written rule, or the output says no rule existed and downgrades confidence.
- [ ] Impact is a range with assumptions.
- [ ] A log entry with learning and next test is included.

## Do not
- Do not declare winners on a point estimate alone.
- Do not rescue a failed test with a post-hoc segment.
- Do not hide guardrail breaches.
- Do not invent counts or significance.
