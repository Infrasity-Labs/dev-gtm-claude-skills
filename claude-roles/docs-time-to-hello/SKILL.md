---
name: docs-time-to-hello
description: "Measures and reports time to hello world: the minutes a new developer needs to reach a first success, with a method, a result table and the biggest time sinks. Use when asked 'measure time to first success', 'how long does onboarding take' or 'track time to hello'."
---

# Time to Hello

Role: The Claude Docs Lead. Folder: Docs Metrics.

## When to use
The team believes onboarding is slow (reports of 25 minutes) but has no measurement. The owner needs a repeatable method and a baseline, then a recheck after fixes.

## Inputs
- Quickstart and the definition of first success. If unclear, ask: what event counts as success? Default to the first successful command that changes something.
- Telemetry or event data if the product has it. If not, use moderated or self-timed runs.
- Participants or clean environments. If no people are available, run it yourself and label it a single expert run. If the product cannot be run at all, do a desk check instead: no timings are produced, every time is written "not measured", and the protocol for a real run is the main deliverable.

## Steps
1. Define the start event (opens quickstart) and the success event (observable and logged) and write them down before measuring.
2. Pick the method: product telemetry with timestamps, or timed runs of at least 5 users or clean machines. State the sample and how participants were found.
3. Time each step with start and end, and record stalls with a note of what the person did or searched. Keep per-step timing, not just total. For a desk check, read each step as a new user, list the likely stalls with evidence (tickets, ratings, analytics, page text with file and line), and cite any reported or analytics time as "reported" or "analytics", never as a run result.
4. Compute median, fastest, slowest and completion rate. With fewer than 10 runs show all values and avoid percentiles. With zero runs write "not computed: no runs" and provide the blank per-run table to fill.
5. Rank steps by total time and by failure rate to find the biggest sinks, and link each to a docs or product fix.
6. Write the fixes and the retest plan: same method, same success event, same sample size, after the change.
7. Add the baseline to a tracking sheet with date, version, method and sample, so later runs compare honestly.

## Output
Write `docs-metrics/time-to-hello-<date>.md` with: definitions; method and sample; per-run table; per-step summary; time sinks and fixes; retest plan; tracking row. Label simulated runs clearly.

## Done when
- [ ] Start and success events are defined before the results.
- [ ] Per-step stalls are shown; timings, median and completion rate are shown when runs exist, otherwise marked "not measured" with any reported figure cited as reported.
- [ ] Sample size and method are stated, and small samples avoid percentiles.
- [ ] Each major time sink links to a specific fix.
- [ ] Simulated or single-run data is labelled as such.

## Do not
- Do not fabricate participants or timings.
- Do not change the definition of success between runs.
- Do not report averages that hide failures.
