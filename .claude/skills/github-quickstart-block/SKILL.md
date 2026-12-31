---
name: github-quickstart-block
description: "Writes and verifies a README quickstart block that reaches a first success in minutes, plus a friction log of the current path. Use when someone says \"our quickstart is too slow\", \"write a 5 minute quickstart\" or \"first run takes too long\"."
---

# Quickstart Block

Role: The Claude GitHub Marketer. Folder: READMEs.

## When to use
New users abandon at install or config. The brief or issues show a long time to first success. The skill shortens the path and lists every point of friction found.

## Inputs
- Current quickstart text and install docs.
- A clean environment or the ability to describe one. If the commands cannot be run, say so and mark steps "not executed".
- Target time to first success. Default: under 5 minutes.

## Steps
1. Read the current quickstart and install docs and list every step with its estimated seconds. Mark estimates as estimates.
2. Run or trace each step in a clean environment when possible. Record each error, missing prerequisite, ambiguous placeholder and unclear success signal in a friction log with a severity (blocks, slows, annoys).
3. Cut: remove steps not needed for first success, merge installs, use defaults, and replace placeholders with a working value or a one-line way to get it (for example a Docker one-liner for the database).
4. Write the block as numbered code fences of at most 5 commands, each followed by one line of expected output. Where you did not run the command, describe the expected outcome in words and mark the exact text "capture from a real run"; never type output you did not see. List prerequisites (runtime, Docker, versions) above the block. If the docs and release notes use different command names for different versions, write for one named version and say which.
5. Add a "You should see" success check and a "If it fails" list with the 3 most common errors from the friction log or issues.
6. Add a next-step link to the example that proves a real use case.
7. Estimate the new time step by step and state what was executed versus traced.

## Output
Write `readmes/quickstart-block-<date>.md`: Friction log table, New quickstart Markdown (ready to paste), Troubleshooting lines, Before and after time with basis, Executed versus not executed.

## Done when
- [ ] A friction log with severity exists for the old path.
- [ ] The new quickstart has 5 or fewer commands, each with expected output (real, or described and marked for capture when not run) and a success check.
- [ ] The time estimate states how it was measured.
- [ ] Troubleshooting entries come from real friction or issues.

## Do not
- Do not claim a time you did not measure; label estimates.
- Do not hide a prerequisite to make the count look small.
- Do not leave placeholders such as `<your-db>` without telling the user how to get a value.
