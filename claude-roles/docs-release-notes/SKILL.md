---
name: docs-release-notes
description: "Turns commits and pull requests into user-facing release notes grouped by what changed and why it matters, with upgrade impact up top. Use when asked 'write release notes for 1.0', 'summarise this release' or 'changelog from commits'."
---

# Release Notes

Role: The Claude Docs Lead. Folder: Changelog.

## When to use
A release is coming and the raw material is a commit list, PR titles or issue labels. The owner wants notes written for users, not for the team.

## Inputs
- Commits or PRs between two tags. If missing, ask for the two version tags and run git log.
- Product brief and audience. If unknown, assume developers who use the CLI or API.
- Previous release notes, to match format. If none, use the Keep a Changelog groups.

## Steps
1. Read every item. Drop internal chores (dependency bumps, typos, refactors) unless users feel them. Record what you dropped.
2. Classify each remaining item: breaking, new, improved, fixed, deprecated, security. Breaking and security go first.
3. Rewrite each entry in user terms: what you can do now or what no longer happens, one or two sentences, with the command or setting name in code format and the PR or issue link.
4. Add why it matters where it is not obvious, using only what the PR says; ask the author if the reason is unknown.
5. Write a headline summary of three bullets and an 'Upgrade at a glance' box: breaking changes, required actions, minimum versions.
6. Check claims: any speed or size number must cite the PR or benchmark the source names. If you cannot open that PR, keep the number only with the label "source claim, not verified"; if the source names no benchmark, remove the number.
7. Verify links and version number format. Open each link; if the repo is unreachable, write "not opened" instead of claiming they work. Do not invent a release date: write "not provided". Then produce a short announcement blurb for the blog and a one-line version for social.

## Output
Write `changelog/release-notes-<date>.md` with: version and date; summary; upgrade at a glance; sections Breaking, Security, New, Improved, Fixed, Deprecated; dropped items list; announcement blurb. Keep entries linked to PRs.

## Done when
- [ ] Entries are grouped, written in user terms and linked to a PR or issue.
- [ ] Breaking and security items appear first with required action.
- [ ] Every numeric claim cites a source or is removed.
- [ ] Dropped internal items are listed.
- [ ] An upgrade-at-a-glance section exists.

## Do not
- Do not paste commit messages unedited.
- Do not invent reasons or benchmarks.
- Do not bury breaking changes in the middle.
