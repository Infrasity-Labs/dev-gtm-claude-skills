---
name: docs-sample-writer
description: "Writes small runnable code samples for a documented task, each with setup, expected output and notes on what to change. Use when asked 'add examples to this page', 'write a sample for this API call' or 'our examples repo is stale'."
---

# Sample Writer

Role: The Claude Docs Lead. Folder: Code Samples.

## When to use
A page lacks examples, or the examples repo has rotted. The owner wants minimal, correct samples tied to a task, not demos.

## Inputs
- The task or page the sample belongs to, and the API or CLI facts. If missing, ask which page and which endpoint or command.
- Target language and runtime versions. If not given, pick the most common in the brief and state it.
- Ability to run the code. If not, label output 'not run'.

## Steps
1. State the sample's one purpose and the line of the page it supports. Keep it under 40 lines; split if longer.
2. Pin versions: runtime, library and product version. Check that the API calls exist in the spec or --help output.
3. Write the sample with real names, minimal imports, no hidden helpers, error handling for the one failure that matters, and comments only where a reader would wonder why.
4. Mark placeholders in one consistent style and read secrets from environment variables.
5. Run it in a clean directory if possible. Record the command and real output; otherwise write the expected output and label it not run. If the real service is unavailable and you run against a local stand-in, label the result 'stand-in run', say what the stand-in invents, and never present its output as real service behaviour.
6. Add a short 'what to change' list and the next step.
7. Add a header comment or front matter listing tested versions and date, so a snippet test can keep it fresh.

## Output
Write `code-samples/sample-writer-<date>.md` with each sample as: Purpose, Prerequisites, Code, Run it, Expected output, What to change, Tested with; plus a 'not run' list.

## Done when
- [ ] Each sample has pinned versions, code, run command and expected output.
- [ ] Secrets are read from environment variables or marked placeholders.
- [ ] Samples are run, or clearly labelled not run.
- [ ] Each sample serves a named page or task.

## Do not
- Do not use APIs or flags that were not verified.
- Do not write large demo apps.
- Do not hide setup in helper files the page does not show.
