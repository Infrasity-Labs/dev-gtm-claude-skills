---
name: devrel-code-walkthroughs
description: "Creates a guided code walkthrough of a sample project or repo path: file map, reading order, annotated snippets and exercises. Use when asked to \"walk through the example repo\", \"explain this code to developers\" or \"annotated sample\"."
---

# Code Walkthroughs

Role: The Claude Head of DevRel. Folder: Content.

## When to use
There is a sample app, example repo or reference integration that developers copy but do not understand. The walkthrough works as a blog post, docs page or video outline.

## Inputs
- Repo URL or local path of the sample. If unreachable, ask the user once for the files or a path. If nobody can supply them, do not describe the missing repo: pick a real public example repo of a comparable tool, clone or fetch it, say at the top that it is a stand-in, and walk through that one instead.
- The question the walkthrough answers (for example "how does a migration get planned and applied in CI"). If missing, infer from the repo README and state it.
- Reader level. Default: mid-level engineer new to the product.

## Steps
1. Read the README, the dependency file and the entry points. List the files with a one-line purpose each. Note the language and the version the code needs.
2. Pick the single path through the code that answers the question and write it as a reading order of 4 to 8 stops, each stop being a file and line range.
3. For each stop show the snippet (10 to 25 lines max, copied exactly) and annotate: what it does, why it is written this way, and the one thing that confuses newcomers.
4. Check for traps: hidden configuration, environment variables, versions pinned, secrets handling. Add a "before you run it" list from what the code requires.
5. Add a data-flow summary in a short text diagram (boxes and arrows in plain text) of the path through the files.
6. Add 3 exercises with expected results (change a config, add a step, break something on purpose and read the error) and a "common edits" table.
7. Record any bugs, stale instructions or dead code found as a separate list for the docs partnership folder, with file and line.

## Output
One file `content/code-walkthrough-<date>.md` with: Question answered, File map, Before you run it, Walkthrough stops (with exact snippets and line refs), Data flow, Exercises, Issues found in the sample.

## Done when
- [ ] Every snippet is copied from a file that was read and carries a file path and line range.
- [ ] The walkthrough has 4 to 8 ordered stops answering one stated question.
- [ ] A before-you-run-it list covers versions and configuration.
- [ ] At least 3 exercises with expected results are included.
- [ ] Issues found in the sample are listed separately.

## Do not
- Do not paraphrase code you did not open or invent line numbers.
- Do not dump whole files; keep snippets short.
- Do not explain every file; follow one path.
- Do not silently fix problems in the sample; log them.
