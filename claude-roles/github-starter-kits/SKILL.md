---
name: github-starter-kits
description: "Designs and scaffolds starter kit repos (template repos) that give a developer a working project in one command. Use for \"build a starter template\", \"make a starter kit for our tool\" or \"template repo for framework X\"."
---

# Starter Kits

Role: The Claude GitHub Marketer. Folder: Example Repos.

## When to use
The product works with a framework or stack that developers pick at project start. A starter kit meets them there, and every kit is a new indexed surface that links back to the product.

## Inputs
- Product brief and the stack to target. Ask which stack; default to the top one in the product docs.
- Target repo name pattern from the naming convention. If none, use `starter-<stack>`.
- Access to create files; the output may be a folder plus a plan.

## Steps
1. Check the docs for the supported versions and the official install steps, then pick pinned versions. Also pin the language runtime, base images and Actions (read the release page of each for the current tag). Record URLs.
2. Search GitHub for existing starters in the same space (the search page works when the API is rate limited) and open two repo pages; note stars, last commit, license, file count and what they lack. Record URLs.
3. Define the kit scope: one command to run, one working feature that shows the product value, tests, CI workflow, and nothing else. Limit to 15 files.
4. Scaffold the file tree: README (what, run, expected output, how to adapt), source, config with `.env.example`, Makefile or scripts, `.github/workflows/ci.yml`, LICENSE, and a "Use this template" note.
5. Write the README with the quickstart block, a diagram description, links to the product docs and the repo topics to set.
6. Add a maintenance block: dependabot or renovate config, a monthly CI schedule so breakage is detected, and the owner. Note that GitHub disables scheduled workflows in public repos after 60 days without repository activity, so the owner must keep the repo active.
7. Run what can be run (formatter, config parse, `docker compose config`, tests) and paste the real output. If the product package cannot be installed, mark every product-dependent command "not executed", list it under commands to verify, and never write invented program output; show only an "expected shape" block labelled as such.

## Output
Create the kit under `example-repos/starter-<stack>/` and a summary `example-repos/starter-kits-<date>.md` with: Research, Scope, File tree, Commands to verify, Topics and description for GitHub, Maintenance plan, Executed versus not executed.

## Done when
- [ ] The kit has a README, CI, licence, pinned versions and an env example.
- [ ] The README quickstart is 5 commands or fewer with expected output.
- [ ] Two existing starters are cited with URLs.
- [ ] The summary states what was executed and what was not.

## Do not
- Do not commit real secrets or keys.
- Do not use unpinned latest versions.
- Do not describe expected output you did not see unless it is marked as expected.
