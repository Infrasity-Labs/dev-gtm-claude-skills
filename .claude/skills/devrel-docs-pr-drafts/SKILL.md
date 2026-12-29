---
name: devrel-docs-pr-drafts
description: "Drafts ready-to-open docs pull requests: branch name, file changes, PR title, description, evidence and reviewer notes. Use when asked to \"write the docs PR\", \"fix this doc issue\" or \"turn gaps into pull requests\"."
---

# Docs PR Drafts

Role: The Claude Head of DevRel. Folder: Docs Partnership.

## When to use
A docs gap, example fix or FAQ item is decided and needs a small, reviewable change. DevRel prepares it for the docs owner or an open source maintainer, following the repo contribution rules.

## Inputs
- The gap or fix with evidence ids.
- Docs repo URL and CONTRIBUTING file. If missing, ask for the repo; record the URL when opened.
- Style guide and doc format (Markdown, MDX). If none, follow the style of the page being changed.

## Steps
1. Read CONTRIBUTING, the PR template and the docs style guide in the repo and list the rules that matter (DCO sign-off, branch naming, link checks, vale or lint). Say which of these files do not exist. If the repo states it does not accept public pull requests, draft an issue instead and say so. If the product repo does not exist, say so and use a clearly labelled public stand-in repo that accepts pull requests; the drafted changes then concern the stand-in only.
2. Open the page to change and record its URL and file path. Quote the current text that is wrong or missing.
3. Write the change as a unified diff or before and after block, keeping it small. One PR, one purpose; split large fixes into several PRs listed in order.
4. Verify every technical statement against the product: run the command, read the source or cite the issue where the maintainers confirm it. If you cannot verify a statement, put it in a "needs maintainer confirmation" list and do not assert it.
5. Write the PR title (imperative, under 70 characters), the body (what changed, why, evidence with links to the issue or thread, how it was verified, screenshots if rendering changes) and a checklist from the template.
6. Add reviewer notes: who knows the area, what to check, what is deliberately not in this PR and a link to related issues.
7. Disclose the affiliation of the author in the PR description when the contributor works for the company, and note the contribution licence. Add the follow-up list (other pages that link to the changed one).

## Output
One file `docs-partnership/docs-pr-drafts-<date>.md` with one block per PR: branch name, files changed, diff, title, description, verification notes, needs-confirmation list, reviewer notes; and a short order of merge.

## Done when
- [ ] Each PR block has a title, a description and a diff or before and after text.
- [ ] The description cites evidence and says how it was verified.
- [ ] Statements that could not be verified are in a confirmation list.
- [ ] Repo contribution rules found in CONTRIBUTING are applied.
- [ ] Each PR has a single purpose.

## Do not
- Do not open a PR or push to a repo; this skill drafts only.
- Do not assert behaviour you did not verify.
- Do not bundle unrelated fixes in one PR.
- Do not ignore the repo contribution rules or licence terms.
