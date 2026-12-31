---
name: cmo-readme-rewrite
description: "Rewrites a GitHub README so a developer understands the product in 30 seconds, installs it in one command and reaches a first result, with badges, demo, comparison and contributing sections. Use when someone says 'fix our README', 'rewrite the repo landing page' or 'our README does not convert'."
---

# README Rewrite

Role: The Claude Devtool CMO. Folder: GitHub.

## When to use
The README is long, vague or outdated, and the repo gets visits that do not become stars or installs. The user has the current README, the product brief and access to docs. The result should read like an engineer wrote it.

## Inputs
- Current README text or repo URL. If missing, ask for the file.
- Product brief or messaging doc (from `cmo-messaging-doc`). If missing, derive claims from the README and mark them.
- Install command and quick example from the docs (for example `quickstart-current.md`). If missing, find them in the docs and record the URL. If you cannot run the commands, say "not run" next to them.

## Steps
1. Audit the current README: title, first sentence, badges, install, example, features, docs link, licence, contributing, security contact. Mark each as good, weak or missing, and count the lines before the first code block (about 40 lines is one screen).
2. Open the READMEs of 3 admired tools in the same space (raw file or repo page). Record each URL and a one line note on its first screen, install format and contributing stance. Do not copy text.
3. Write the first screen: the name, a one line description that says what it does and for whom, 3 badges at most (build, version, licence) and an install command. Keep only badges that exist for the real repo; if you cannot check one, list it as "to verify" and never invent coverage, chat or sponsor badges. If the docs offer no one-command install, show what they offer and flag the gap for the maintainers. Never invent a package manager install.
4. Write the quick start: one example that produces visible output, ideally in under 2 minutes. Use commands from the docs or inputs. If the real flow takes longer, write the shortest honest flow, record the real time and the fix needed, and never claim 2 minutes. Show expected output: captured from a real run if you made one, otherwise describe what the command prints using the brief or docs, in a block labelled "expected output (not run, maintainer to paste real output)". Never write made-up terminal output.
5. Add a short "Why" section with the pain, a comparison table of at most 4 rows or a "how it differs" note, a list of at most 6 features, links to docs, examples and issues, supported platforms, and the status of beta or planned features. Every competitor cell must come from a page you opened; if not, write "not verified".
6. Add Contributing, Community (where to ask questions), Security contact and Licence sections that reflect the repo as it is. If a fact is unknown (for example the security contact), write a marked placeholder for the maintainer.
7. Add a source trace: each command, number and competitor claim in the new README mapped to an input file or an opened URL.
8. Create a before and after change list with reasons, and a 5 item maintainer checklist to keep the README accurate.

## Output
Write `github/readme-rewrite-<date>.md` containing the full new README in a markdown block, the audit table, the 3 reference READMEs with URLs, a source trace, a list of changes with reasons, and a maintainer checklist.

## Done when
- [ ] The new README has a one line description, install command and a quick example with expected output in the first screen or two.
- [ ] The audit table rates each element of the old README.
- [ ] Claims and commands trace to inputs or opened pages.
- [ ] Beta or unsupported features are labelled honestly.
- [ ] A change list explains each major edit.

## Do not
- Do not invent features, badges, sponsors, install methods or terminal output.
- Do not add star-begging or growth hacks.
- Do not copy other READMEs.
- Do not bury the install command below the fold.
- Do not describe competitors from memory.
