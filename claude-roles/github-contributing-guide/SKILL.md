---
name: github-contributing-guide
description: "Writes or upgrades CONTRIBUTING.md so a stranger can set up, test and open a first PR in 30 minutes. Use for \"write a CONTRIBUTING file\", \"make contributing easier\" or \"our contributors keep failing CI\"."
---

# Contributing Guide

Role: The Claude GitHub Marketer. Folder: Contributors.

## When to use
Repos lose contributors at setup and review. The guide must be tested: a newcomer following it should reach a passing test run. It also sets expectations on review time and scope.

## Inputs
- Repo URL, build and test commands, and the current CONTRIBUTING if any.
- Code of conduct and licence (DCO or CLA?). Ask once; default to Apache-2.0 with DCO sign-off only if the repo already uses it.
- Review workflow: who reviews, expected time. Default: first response within 3 business days.

## Steps
1. Read the repo: README, Makefile, CI workflows, existing CONTRIBUTING, PR history of the last 10 merged PRs. Record URLs. Note what contributors actually have to do. If the repo cannot be opened (private repo), use the supplied README and brief, label the result "based on supplied data" and mark every command you could not see as "assumed, not verified".
2. Read GitHub's docs on contributing guidelines and compare with two respected OSS repos (URLs recorded); note their sections.
3. Draft sections: ways to contribute (docs, examples, bugs, code), dev setup with commands, running tests and lint, branch and commit conventions, PR checklist, review process and timing, code of conduct link, getting help.
4. Run the setup commands from a clean clone if possible and fix the guide until the tests pass. Record the result. If there is no clone to run (inaccessible repo), write "not executed" in the Verification record with the reason, and list each command as unverified.
5. Add a section for first-time contributors with the link to the `good first issue` list and a note that questions are welcome.
6. Add a short "what we will not merge" list (scope control) based on maintainers' input; omit if none is available rather than guessing.
7. Provide a 10-line version for the README Contributing section.

## Output
Write `contributors/contributing-guide-<date>.md` with the full CONTRIBUTING.md in a code fence, the short README blurb, a Verification record and Questions for maintainers.

## Done when
- [ ] Setup, test, branch, PR and review sections exist with exact commands.
- [ ] The setup was executed or marked "not executed".
- [ ] Review timing and help channel are stated.
- [ ] A short README blurb is provided.

## Do not
- Do not invent maintainer policies; ask or leave them out.
- Do not make the guide longer than 150 lines.
- Do not require a CLA unless the repo uses one.
