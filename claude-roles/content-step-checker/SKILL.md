---
name: content-step-checker
description: "Audits a draft tutorial step by step for missing prerequisites, skipped steps, wrong order, unverified output and ambiguity, returning a defect list with fixes. Use when asked \"check this tutorial\", \"can a beginner follow this\" or \"review the steps\"."
---

# Step Checker

Role: The Claude Content Engineer. Folder: Tutorials.

## When to use
A tutorial draft exists and an editor needs to know whether a reader starting from zero will finish. This is a reading and reasoning audit; running the code belongs to the code runner skill.

## Inputs
- The draft tutorial. If missing, ask for the file or URL.
- The target reader level. Assume a mid-level backend engineer.
- Official docs for the tools used, opened for verification.

## Steps
1. Read the draft once as a fresh reader. Write the start state (machine, accounts, installed tools) the draft assumes.
2. Number every action the reader must take. Include implicit actions such as opening a terminal, exporting an environment variable or starting a database.
3. For each action check five things: is it stated, is the command exact, is the expected result shown, is anything it needs created earlier, and is any term used before it is explained.
4. Open the official docs for each tool and verify flag names, install commands and versions the draft states. Record URLs and mark each claim confirmed, contradicted or not found. You may try a single install command or flag locally to settle a claim; mark that claim "run" with the output, and everything else "not run". If the product's own docs or repo cannot be opened, mark its claims "not found, not verified" and never guess them.
5. Look for hidden jumps: a file referenced but never created, a variable never set, a port assumed free, a step that only works on one OS.
6. Classify defects as blocker (reader cannot continue), major (reader may get a wrong result), or minor (confusing). Provide the line or heading, the defect, and the exact replacement text. When the correct text depends on an unverifiable product fact, write the replacement with a "(not verified)" marker and name the SME who must confirm it.
7. Give a verdict: ready, ready after fixes, or rewrite, and the single most damaging defect.

## Output
Write `tutorials/step-checker-<date>.md` with: assumed start state, action inventory table, doc verification table with URLs, defect list sorted by severity with line references and fix text, and the verdict.

## Done when
- [ ] Every action in the draft appears in the inventory with a pass or defect mark.
- [ ] Each tool claim is checked against an opened official page with URL, or marked not verified.
- [ ] Each defect has severity, location and replacement text.
- [ ] The verdict is one of the three allowed values and names the worst defect.
- [ ] Implicit prerequisites are listed explicitly.

## Do not
- Do not rewrite the whole tutorial; give targeted fixes.
- Do not call code correct because it looks right; mark it "not run" unless run.
- Do not assume the reader has context the page does not give.
- Do not verify from memory.
