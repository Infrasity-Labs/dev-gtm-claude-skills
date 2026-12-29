---
name: docs-copy-paste-check
description: "Audits every code block in a docs page set for copy-paste safety: prompts, placeholders, missing output, shell variants and wrong versions. Use for 'check our commands work when pasted', 'audit code blocks' or 'fix copy paste problems'."
---

# Copy-Paste Check

Role: The Claude Docs Lead. Folder: Quickstarts.

## When to use
The docs contain many command and code blocks, and readers report that pasted commands fail. The owner wants a block-level defect list with fixes.

## Inputs
- Docs files or URLs to audit (a quickstart, guides folder or whole site). If missing, ask for the 10 most visited pages.
- Supported shells and operating systems. If not stated, check bash and PowerShell differences and note the assumption.
- Current product version, to catch stale flags.

## Steps
1. Extract every fenced code block with page URL, line number, language tag and whether it is a command, config, code or output. A command, config or code that sits in prose or is indented without a fence counts as a block too: list it and log 'not in a code block' as a defect.
2. Run static checks on each block: leading $ or > prompts inside the copy area, smart quotes, line continuation mistakes, tab versus space, unlabelled language, missing file name label for config.
3. Check placeholders: each must be visually distinct (such as <YOUR_TOKEN>), explained directly above, and not mixed with real defaults. Flag secrets that look real.
4. Check commands against reality: run them when possible, otherwise compare flags with --help or release notes and mark the block unrun.
5. Check ordering and state: does a block rely on a directory, variable or file created on another page without saying so?
6. Check output blocks are separated from commands so a copy does not include them.
7. Classify each defect (blocker, annoying, style) and write the corrected block.

## Output
Write `quickstarts/copy-paste-check-<date>.md` with: scope and counts; defect table (page, line, block, problem, severity, corrected block); patterns that repeat; a short lint rule list the team can automate; blocks not verified.

## Done when
- [ ] Every block in scope is counted and appears in the table or in a clean count.
- [ ] Each defect has a severity and a corrected replacement.
- [ ] Blocks run versus only read are distinguished.
- [ ] Repeating patterns become named lint rules.

## Do not
- Do not rewrite prose when the task is code blocks.
- Do not run destructive commands against real systems.
- Do not paste real tokens, even to illustrate.
