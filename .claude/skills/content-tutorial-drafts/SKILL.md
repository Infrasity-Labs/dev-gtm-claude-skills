---
name: content-tutorial-drafts
description: "Writes a complete end-to-end technical tutorial draft where every step is a real command or code block with expected output and a troubleshooting section. Use when asked \"write a tutorial on X\", \"draft a how-to for the docs\" or \"teach this task start to finish\"."
---

# Tutorial Drafts

Role: The Claude Content Engineer. Folder: Tutorials.

## When to use
A topic and reader task are decided and a publishable first draft is needed. The draft must be built from commands that were actually run or from official docs that were opened, with unrun parts clearly marked.

## Inputs
- Topic and target task. If missing, ask for the one task.
- Product brief, docs URL or repo. The real docs and repo are the source of truth.
- Outline or brief if one exists.
- Environment available: can code be executed here? If not, say so and mark every snippet "not run".

## Steps
1. State the reader, prerequisites (OS, language and tool versions, accounts), the end result in one sentence, and the time to complete. Verify each version against an official page and record the URL.
2. Open the official docs or repo README for the task. Use their commands as the base; note anything that disagrees with the brief. If the product docs or repo cannot be opened, say so in the report and never guess product commands or flags. Build every runnable step on the underlying open-source tool (for example `psql` for a Postgres task), verified from its official docs, and put the product in a labelled "Product step pending SME" box that lists the exact commands the SME must supply.
3. Write the steps in order. Each step has: why in one sentence, the exact command or code, the expected output, and a check the reader can run to confirm.
4. When execution is possible, run each snippet in a clean temporary directory and paste real output, with the tool versions used. When only part can run (no Docker daemon, no product binary), run that part and label the rest "Not run in this draft" in the draft and in the report. Use a throwaway local service, never a real database.
5. Add a "When it goes wrong" section with at least three failures (permission error, version mismatch, wrong connection string) with the symptom text and fix.
6. Add the cleanup step and a "what you built" recap, plus two next steps linking to real docs pages.
7. Mention the product only where it performs a step. Keep tone plain and second person.
8. Write a handoff block listing unverified claims, unrun code and facts that need SME review.

## Output
Write `tutorials/tutorial-draft-<date>.md` with front matter (title, slug, keyword, versions), the tutorial body, a Verification status table (block, run or not run, evidence), and sources opened.

## Done when
- [ ] Prerequisites list exact versions with an official URL that was opened.
- [ ] Every step has command, expected output and a check.
- [ ] Each code block is labelled run (with real output) or not run; none is silently assumed.
- [ ] There are at least three failure cases with symptom text and fix.
- [ ] The handoff block lists every unverified claim.

## Do not
- Do not fabricate command output.
- Do not skip prerequisites the reader needs.
- Do not pitch features that are not part of the task.
- Do not use flags or APIs you did not see in the docs or run.
