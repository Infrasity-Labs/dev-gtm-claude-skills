---
name: docs-agent-snippets
description: "Writes agent-ready snippets and an AGENTS.md or rules file so coding agents use the product correctly, with verified commands and guardrails. Use when asked 'help Cursor and Claude Code use our tool', 'write an AGENTS.md for our product' or 'agent instructions for our docs'."
---

# Agent Snippets

Role: The Claude Docs Lead. Folder: Docs for AI.

## When to use
Developers ask coding agents to integrate the product, and the agents produce outdated or invented commands. The owner wants compact instructions users can drop into their repo.

## Inputs
- Product facts: commands, config, versions, common tasks. If missing, ask for the CLI help and the quickstart. Name the source of truth for each command; if the docs are known to be wrong, prefer the release notes.
- The mistakes agents currently make. If unknown, test: ask an assistant three integration tasks and record its errors with the date.
- Target agent formats to support (AGENTS.md, CLAUDE.md, Cursor rules, MCP). Verify each format against its official docs and record URLs.

## Steps
1. Run a baseline: ask an AI assistant three realistic tasks about the product without any rules, and log wrong commands, flags or versions. If assistants cannot be queried, mark the baseline not run.
2. Convert each error into a rule: the correct command, the flag spelling, the version, and a short reason. If there is no baseline error, a rule may rest on a verified fact; cite the source for each rule and label policy guardrails as policy, not product fact.
3. Write the snippet pack: install, connect, plan and apply, CI, troubleshooting. Each is under 15 lines, with commands copied from verified docs.
4. Write the AGENTS.md section: what the product is, commands to run, what never to do (such as applying migrations to production without approval), where docs live and the llms.txt link.
5. Adapt the content to each target format using the official format docs, noting length limits.
6. Re-run the baseline tasks with the rules loaded, if possible, and record the change.
7. Add the maintenance note: regenerate on each release and test with the same tasks.

## Output
Write `docs-for-ai/agent-snippets-<date>.md` with: baseline errors; rules; snippet pack; ready AGENTS.md block; per-format variants; before and after results; maintenance steps.

## Done when
- [ ] Every rule traces to a baseline error or a verified fact.
- [ ] Commands in snippets match the docs, the --help output or another named source of truth, cited per command; if --help could not be run, the output says so.
- [ ] The AGENTS.md block includes guardrails and doc links.
- [ ] Baseline and after results are recorded or labelled not run.

## Do not
- Do not put secrets or production endpoints in agent instructions.
- Do not write long instructions that exceed a format limit.
- Do not claim improvement without the rerun.
