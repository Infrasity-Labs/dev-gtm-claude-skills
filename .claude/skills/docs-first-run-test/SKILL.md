---
name: docs-first-run-test
description: "Runs a cold first-run test of a quickstart as a brand new user and reports every stall, error and unclear line with timings. Use when asked 'test our quickstart', 'does the getting started work' or 'time to first success'."
---

# First-Run Test

Role: The Claude Docs Lead. Folder: Quickstarts.

## When to use
A quickstart exists and nobody has recently followed it from scratch. The tester role is a fresh reader who follows only the written page, never inside knowledge.

## Inputs
- Quickstart page: URL, file or text. If missing, ask for it.
- An environment to run commands: a clean container or machine. If commands cannot be run, do a paper walkthrough and label every verdict 'unrun'.
- Target OS and runtime versions. If not given, assume one common setup and state it.

## Steps
1. Record the environment: OS, architecture, language and tool versions, and the start time. Begin with nothing installed beyond what prerequisites list.
2. Follow the page literally, one step at a time. Never fix a problem from your own knowledge without logging it as a stall first.
3. For each step log: step number, command, expected output per page, actual output, time taken, result (pass, pass with workaround, fail, unrun). In a paper walkthrough write 'not measured' for time and 'unrun' for result; a step you can only predict may carry a 'predicted fail' note, never a pass.
4. On any stall log the minute (or 'n/a, paper walkthrough'), the symptom, the exact error text (or 'predicted, not observed' with the evidence), what you tried, and the page edit that would have prevented it.
5. Check consistency: file names, flags and versions mentioned in later steps against earlier ones and against the tool's --help or release notes.
6. Compute total time to first success, or the minute you gave up, and compare with the promise on the page. If nothing was run, write 'not measured', name the first step that would block a cold reader, and quote any time reports from other sources as reported, not measured.
7. Write fixes as exact replacement text for each stall, ordered by minutes lost.

## Output
Write `quickstarts/first-run-test-<date>.md` with: environment; step log table; stall list with timestamps; consistency issues; total time versus promise; replacement text for each fix; verdict (ready, needs fixes, blocked).

## Done when
- [ ] Every step in the page appears in the log with a result.
- [ ] Each stall has the exact error or symptom text and a concrete page fix.
- [ ] Total time is recorded or the blocking step is named.
- [ ] Runs that were not executed are marked unrun rather than passed.

## Do not
- Do not use knowledge the page does not give and call the step a pass.
- Do not hide failures by silently adjusting commands.
- Do not report timings you did not measure.
