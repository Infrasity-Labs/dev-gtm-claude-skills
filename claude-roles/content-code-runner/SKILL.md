---
name: content-code-runner
description: "Extracts every code block from a post, runs each in a clean environment, and reports pass, fail or not runnable with real output and fixes. Use when asked \"test the code in this post\", \"run all snippets\" or \"does this tutorial actually work\"."
---

# Code Runner

Role: The Claude Content Engineer. Folder: Code Quality.

## When to use
A draft or published post contains code and nobody has executed it end to end. The result is evidence, not opinion: each snippet either ran or it did not.

## Inputs
- The post file or URL. If missing, ask for it.
- A runnable environment. If no database, cloud account or the product binary is available, say so and mark dependent blocks "not runnable here" with the reason.
- Versions to target. If unspecified, use what the post states and note drift.

## Steps
1. Extract all fenced code blocks with their language, heading and order. Number them B1, B2 and so on.
2. Classify each: standalone (can run alone), sequential (depends on earlier blocks), needs-service (needs a database or API), or illustrative (not meant to run, such as config fragments and blocks of expected output). Compare expected-output blocks with the real output of the block they follow and list any difference.
3. Create a clean temporary directory. Install the stated versions only. Record commands and the versions actually installed.
4. Run blocks in post order, one at a time. Save stdout, stderr and exit code. Reset state before each block (delete temp databases or files) and note any block that fails on a second run. Use local stand-ins such as a Docker Postgres when allowed; state when you substituted.
5. When a block fails, find the cause (typo, wrong flag, version drift, missing step). Check the official docs and record the URL. Propose the corrected block and rerun it. If the failure comes from a stand-in (for example SQLite instead of PostgreSQL), label it as a stand-in limit, not a post bug.
6. For network or service blocks that cannot be run, validate syntax only (parser, `bash -n`, a compile check) and mark as "syntax only".
7. Produce the report and the corrected code blocks ready to paste.

## Output
Write `code-quality/code-runner-<date>.md` with an environment record, a results table (block, class, status run, syntax only or not run, exit code, evidence excerpt), each failure with cause and fix, the corrected blocks, and sources opened.

## Done when
- [ ] Every code block is listed with a class and a status.
- [ ] Run results quote real output excerpts, never invented output.
- [ ] Each failure has a cause and a corrected block that was rerun, or a statement that it could not be rerun and why.
- [ ] The environment record gives the actual versions used.
- [ ] Blocks not run are marked with the exact reason.

## Do not
- Do not mark a block passed because it looks right.
- Do not run destructive commands against real or shared databases.
- Do not paste secrets in the report.
- Do not hide a substitution made to run a block.
