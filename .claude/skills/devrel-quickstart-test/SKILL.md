---
name: devrel-quickstart-test
description: "Runs a timed first-time-user test of a quickstart and reports each step, time, friction and fix. Use when asked to \"test our quickstart\", \"time to first success\" or \"walk through onboarding like a new user\"."
---

# Quickstart Test

Role: The Claude Head of DevRel. Folder: Docs Partnership.

## When to use
The quickstart is suspected to be slow or broken (the brief says it takes 25 minutes). A fresh Claude or a teammate follows it literally on a clean setup and records what a stranger would hit.

## Inputs
- Quickstart URL or file and the product install source. If you cannot open it, ask for a copy. If the product and its quickstart do not exist, say so and do not invent a quickstart; to rehearse the method, run it document-only on a clearly labelled public stand-in quickstart, and keep findings about the stand-in.
- Environment available: OS, shell, whether you can run commands. If commands cannot be run, run a document-only walk-through and label it that way.
- Target persona and the success definition (for example a first migration applied to a sample database).

## Steps
1. Define success and start a timer (record the clock times). Write the persona assumptions: what the person has installed and knows.
2. Open the quickstart, record the URL and version shown. Follow it literally, one step at a time, using only what is written; do not use outside knowledge to repair gaps without recording the gap.
3. For every step record: the step text, command, time spent, result (pass, fail, workaround), the exact error output and what you did next. If you cannot execute commands, record "document-only" and note where a stranger would have to guess.
4. Mark friction types: missing prerequisite, wrong path or flag, unclear wording, silent failure, long wait, unexplained concept, and unsafe default.
5. Compute the timeline: total time to first success, time in each phase (install, configure, first run), number of failures, number of times outside help was needed.
6. Propose fixes by impact: for each friction give the exact text or command change. Estimate time saved only as an ordering aid (large, medium, small), not as a number.
7. Write the shortened quickstart outline (5 steps or fewer) that would fit the reported pain, and a retest plan to run after the fixes with the same method.

## Output
One file `docs-partnership/quickstart-test-<date>.md` with: Setup and method (document-only or executed), Step log table (step, time, result, error, workaround), Timeline summary, Friction list, Fix proposals, Proposed shorter quickstart, Retest plan.

## Done when
- [ ] The log has one row per quickstart step with its result and a time (measured, or "not measured" for a document-only review).
- [ ] The report states whether commands were executed or it was a document-only review.
- [ ] Every failure includes the real error text or the observed gap.
- [ ] Fixes include exact wording or command changes.
- [ ] A retest plan and a shorter quickstart outline are included.

## Do not
- Do not mark steps passed that were not run in an executed test.
- Do not use hidden knowledge to skip gaps without logging them.
- Do not quote time numbers you did not measure.
- Do not change the quickstart itself without proposing it in the report.
