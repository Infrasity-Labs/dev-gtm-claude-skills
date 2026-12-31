---
name: cmo-example-repos
description: "Plans and specifies a set of runnable example repositories, each solving one real task with a stack developers use, including structure, README, CI and maintenance rules. Use when someone says 'create example repos', 'our examples repo is dead' or 'ship starter projects'."
---

# Example Repos

Role: The Claude Devtool CMO. Folder: GitHub.

## When to use
The examples repository is unmaintained or missing, and developers ask for integration samples. The user wants a plan and specifications so engineers can build the examples fast and keep them working. Output is the spec and README drafts, not unverified code claims. You usually cannot run the product, so every behaviour you describe is labelled "not run".

## Inputs
- Product brief and supported stacks. If missing, ask for the three most common stacks.
- Current examples repo URL or a pasted audit. If the repo cannot be read (private), use the pasted audit and say so. If nothing exists, assume none and say so.
- Demand evidence from issues, docs gaps or support requests (from `cmo-use-case-finder` or `cmo-docs-gap-finder`, or pasted). If missing, ask for the top 3 requests.
- The product version to pin and its exact tag name. If unknown, ask once; otherwise state the version you assume.

## Steps
1. Audit existing examples if any: for each, record last commit date, whether it builds on the latest version, README quality and open issues. Mark keep, fix or delete, with a reason.
2. Choose 6 to 8 examples that map to demand evidence. Each must be one task, one stack and runnable with a single command. Record the evidence for each: a public URL, or for pasted internal data the file name marked "internal, no public URL". Features that are not released yet are listed as "blocked until release", never as buildable now.
3. Look up the current stable version of every third-party dependency on its registry page (PyPI, npm, Docker Hub tags, go.dev/dl, GitHub releases) and record the URL. Never write `latest`.
4. Specify each example: name (`<stack>-<task>`), user story, directory layout, pinned dependencies with versions, the one command to run, the expected output and the test that proves it works (the command and the exact assertion, such as exit code 0 plus a string match). Mark expected output "not run" when you did not run it.
5. Write the shared template: README skeleton (what, prerequisites, run, expected output, how it works, next steps), licence, `.env.example` with placeholders only, Dockerfile or devcontainer if needed, and a CI workflow outline that runs each example in a clean environment on each release and weekly. Open the GitHub Actions docs page for the `release` and `schedule` triggers and cite its URL.
6. Write a maintenance policy: owner role per example, a rule that failing CI blocks the release note, and deletion after 2 failed weeks without an owner.
7. Define the build order with effort in hours (labelled estimate) and the first example that could ship in a day.
8. Write the repo index README with a table of examples, the stack, what it shows and the docs link; add topics and a repo description suggestion for discovery.

## Output
Write `github/example-repos-<date>.md` with sections: Audit of existing examples, Selected examples (table with evidence), Per-example spec, Shared template, CI outline, Maintenance policy, Build order, Index README draft, Sources and not-run labels.

## Done when
- [ ] Each selected example links to demand evidence.
- [ ] Each spec has a one-command run, pinned dependencies, expected output and a test.
- [ ] A CI plan runs examples on release and on a schedule.
- [ ] The maintenance policy names an owner role and a deletion rule.
- [ ] Existing examples (or their absence) are audited with a keep, fix or delete decision.

## Do not
- Do not claim examples are tested unless you ran them.
- Do not include secrets or live credentials.
- Do not plan more examples than can be maintained.
- Do not add unpinned dependencies or versions you did not look up.
- Do not spec an example for an unreleased feature as buildable today.
