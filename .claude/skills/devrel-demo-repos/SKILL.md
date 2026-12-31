---
name: devrel-demo-repos
description: "Specifies or audits a demo repository: structure, README, one-command start, tagged checkpoints, CI and maintenance rules. Use when asked to \"build a demo repo\", \"fix our examples repo\" or \"make the sample runnable\"."
---

# Demo Repos

Role: The Claude Head of DevRel. Folder: Demos.

## When to use
The team has an unmaintained examples repo or needs a new one for demos, talks and tutorials. The deliverable is either an audit with fixes or a build spec that an engineer can implement in a day or two.

## Inputs
- Existing repo URL or path, if any (the brief mentions an unmaintained examples repo). If no access, write a build spec and label it as a spec.
- Use cases the repo must serve (for example the top 3 from the series plan).
- Supported stacks and versions.

## Steps
1. If a repo exists, clone or open it, record the URL and last commit date. Try the README instructions on a clean setup. Record each failure with the command and the error text.
2. Audit against a checklist: README with outcome and time to run, one command start (make or compose), pinned versions, sample data, licence, .env example with no secrets, tests that run in CI, issue templates, last release compatible with the current product version.
3. Decide the repo shape: one repo with folders per use case, each runnable alone, plus tags for live coding checkpoints. List folder names and what each shows.
4. For each folder write a README spec: outcome, prerequisites, run command, expected output, how to break it on purpose, and links to the matching tutorial.
5. Add a CI plan: build and run each example on every pull request and on a weekly schedule to catch drift when the product releases.
6. Add a maintenance rule: owner, review cadence, version bump checklist for each product release, and a policy for archiving examples that fail for 2 weeks.
7. Produce the fix list ordered by effort (under 1 hour, under 1 day, larger) with the failing command that proves each item.

## Output
One file `demos/demo-repos-<date>.md` with: Audit results (with evidence), Target structure, README specs per folder, CI plan, Maintenance rules, Prioritised fix list.

## Done when
- [ ] Every audit finding includes the command run and the observed error, or says repo not accessible.
- [ ] The target structure names each folder and its use case.
- [ ] A CI plan covers pull request and scheduled runs.
- [ ] The fix list is ordered by effort.
- [ ] An owner and a per-release checklist are defined.

## Do not
- Do not report failures you did not observe.
- Do not commit secrets or real credentials in examples.
- Do not add dependencies without a reason.
- Do not describe code you did not open.
