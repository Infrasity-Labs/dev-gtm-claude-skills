---
name: cmo-tutorial-drafts
description: "Writes a complete technical tutorial draft with prerequisites, runnable steps, expected output, troubleshooting and a clear call to action, from a chosen use case. Use when someone says 'draft a tutorial', 'write a how-to for X' or 'turn this use case into a guide'."
---

# Tutorial Drafts

Role: The Claude Devtool CMO. Folder: Technical Content.

## When to use
The backlog gives a target use case. A marketer or devrel lead needs a draft that an engineer can verify in one pass. The draft must be honest about what has been run and what has not.

## Inputs
- Use case and target reader (from `cmo-use-case-finder` or the user). If missing, ask for one use case and the reader's skill level.
- Product docs or repo with the commands. If missing, read the public docs at the product site and record URLs.
- Environment the user can run: OS, language version, database. If missing, assume a Docker-based local setup and say so.
- Optional: a house style guide.

## Steps
1. Read the top 3 existing tutorials on the topic by opening each page, and record URLs. If a page will not load, say so and do not cite it. List what each requires the reader to install and where beginners would get stuck.
2. Define the promise in one line: 'In 15 minutes you will have X working'. Set the finish state as an observable result such as output on screen or a passing check.
3. Outline: Why this matters (3 sentences), Prerequisites with versions, Setup, Steps (each step has a command, expected output and a 'if you see Y' note), Verify, Cleanup, Troubleshooting (3 to 5 real errors), Next steps.
4. Write the draft in second person, one action per step, every command in a code block with the exact version or flag. Keep prose under 40 words per paragraph.
5. If you can run the commands in your environment, run them and paste the real output. Generic parts (for example SQL on a scratch local database) can be run even when the product itself cannot. If you cannot run a block, mark it with 'UNTESTED' in a comment above it and list it in a verification checklist.
6. Add a short 'what this tutorial does not cover' section and one honest comparison with the manual or competing approach.
7. End with one call to action tied to the next task (star, docs, example repo), never a hard sell. Add title options (3), meta description and suggested slug.

## Output
Write `technical-content/tutorial-draft-<date>.md` containing front matter (title options, slug, meta), the full tutorial, a verification checklist of untested blocks, and the sources opened.

## Done when
- [ ] The tutorial states a promise and an observable finish state.
- [ ] Every step has a command and expected output, or the code block is marked UNTESTED and listed in the checklist.
- [ ] Prerequisites list exact versions.
- [ ] There are at least 3 troubleshooting entries.
- [ ] URLs of opened reference tutorials are listed.

## Do not
- Do not invent command output; use real output or label as untested.
- Do not use flags that you did not find in docs.
- Do not pad with product marketing before step one.
- Do not skip cleanup instructions.
