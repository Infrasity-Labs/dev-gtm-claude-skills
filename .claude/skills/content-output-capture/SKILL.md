---
name: content-output-capture
description: "Captures real, reproducible terminal output and results for a post by running commands, cleaning noise and secrets, and storing them with environment info. Use when asked \"get the real output for these commands\", \"capture the terminal results\" or \"replace the fake output in the draft\"."
---

# Output Capture

Role: The Claude Content Engineer. Folder: Code Quality.

## When to use
A draft shows expected output that was typed from memory or is stale. Readers trust output blocks, so each must come from an actual run with the command, version and date recorded.

## Inputs
- The commands to capture, or the post that contains them.
- A runnable environment and the tool installed. If not available, say which outputs cannot be captured and keep their blocks marked "illustrative".
- Redaction rules: hostnames, tokens, usernames. Assume redact all identifiers.

## Steps
1. List each command whose output appears or should appear in the post, with the step it belongs to.
2. Prepare a clean state: new temp directory, fresh database or container, known sample data, locale set to a fixed value, color disabled where possible (`NO_COLOR=1`).
3. Run each command exactly as the post shows it. Save stdout, stderr and exit code to files named `out-<NN>.txt`. Record tool version output and OS. If a command fails as the post shows it, record that real failure and also capture the corrected command.
4. Re-run once to test determinism. Identify unstable parts such as timestamps, durations, IDs and ordering. Two runs close together can hide changes, so also judge by inspection: anything with a clock, user name, path or random value is not deterministic, and a later third run confirms it.
5. Normalise: replace unstable values with a consistent marker and say so in a note on the page ("duration varies"), redact secrets, and trim long output with an explicit `...` line, never by editing the middle silently.
6. Diff captured output against the output in the draft and list every difference with the required text change.
7. Prepare final output blocks with the command and the version they were captured on.

## Output
Write `code-quality/output-capture-<date>.md` with environment record, a table (command, exit code, deterministic yes or no, normalisations applied), final output blocks, a draft-versus-captured diff list, and anything not captured with the reason.

## Done when
- [ ] Each captured block lists the command, exit code and tool version.
- [ ] Determinism was tested by a second run and the result is recorded.
- [ ] Every normalisation or redaction is declared in the report.
- [ ] Differences from the draft output are listed with replacement text.
- [ ] Outputs that could not be captured are marked illustrative with a reason.

## Do not
- Do not type or edit output to look nicer; trimming must be explicit.
- Do not leave tokens, hostnames or emails in captured text.
- Do not capture from an environment that differs from the post prerequisites without saying so.
- Do not run commands that alter shared or production systems.
