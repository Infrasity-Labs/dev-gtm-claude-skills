---
name: content-repo-companion
description: "Designs a companion code repository for a tutorial: structure, README, one folder per step, tests and CI so readers can clone and run. Use when asked \"make a repo for this tutorial\", \"set up the examples repo\" or \"companion code for the post\"."
---

# Repo Companion

Role: The Claude Content Engineer. Folder: Tutorials.

## When to use
A tutorial has code and readers will want to run it without copy-paste errors. Often the examples repo is unmaintained, so the design includes a way to keep it alive.

## Inputs
- The tutorial draft. If missing, ask for the task and language.
- Existing examples repo if any. If missing, plan a new one.
- Language, version targets and license. Assume the product license and the latest stable runtime, and verify the version at an official URL.

## Steps
1. Decide the layout: one repo per product or a monorepo with one folder per tutorial. Prefer a monorepo; each folder must be runnable alone.
2. Define the folder structure: `README.md`, `step-01` to `step-NN` snapshots (or git tags), `final/`, `Makefile` or script with `make run` and `make test`, `.env.example`, and a `docker-compose.yml` if a database is needed.
3. Draft the README: what you build, prerequisites with versions, quick run in under five commands, expected output, link back to the post, troubleshooting, license.
4. Add a smoke test per tutorial that runs the final code and asserts the expected output. Show the test file content.
5. Write a CI workflow that runs every folder weekly and on pull requests, tested against the oldest, a middle and the newest supported runtime or database version, plus a dependency update bot configuration, so breakage surfaces. Check the workflow keys, schedule behavior and bot ecosystem names against the official CI and bot docs and record the URLs. Choose an off-the-hour cron time, and note any documented rule that disables schedules on quiet repos.
6. Cross-link: each post step links to its folder or tag; the repo README links to the post; list the exact link text.
7. Scaffold the tree in a named directory (a temp directory is fine) and state its path. Run the smoke test against a throwaway local service; if the container runtime is not available, run it against a locally installed service and label the container commands "not run". Also break the code once in a copy and show the smoke test fails. Mark the CI workflow "not run on the CI host" unless it ran there, and parse the YAML files to catch syntax errors.

## Output
Write `tutorials/repo-companion-<date>.md` containing: layout tree, README text, smoke test and CI snippets, link map between post and repo, maintenance plan, and a verification note (which parts were run).

## Done when
- [ ] A folder tree is given with a runnable final state and per-step snapshots.
- [ ] The README includes versions, quick run and expected output.
- [ ] A smoke test and a scheduled CI workflow are specified in full.
- [ ] The post-to-repo link map names each step and target.
- [ ] The maintenance plan names the trigger and owner role for updates.

## Do not
- Do not commit secrets or real connection strings.
- Do not add dependencies the tutorial does not use.
- Do not claim tests pass unless run.
- Do not leave the repo without a scheduled check.
