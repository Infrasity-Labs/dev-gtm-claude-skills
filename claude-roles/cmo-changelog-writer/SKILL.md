---
name: cmo-changelog-writer
description: "Turns commits, pull requests and release notes into a reader-friendly changelog entry and a short announcement, grouped by user impact with upgrade notes. Use when someone says 'write the changelog', 'release notes for 1.0' or 'summarise what changed'."
---

# Changelog Writer

Role: The Claude Devtool CMO. Folder: Docs & Onboarding.

## When to use
A release is coming and the raw material is a list of merged pull requests or commit messages. The user wants an entry that tells developers what changed, what could break and what to do, and that doubles as announcement copy.

## Inputs
- Commit log, pull request list, release draft or a tag range (for example from the product repo). If missing, ask for the previous and next version, or read the repo's merged PRs and record URLs. If the product repo does not exist, use a real public repo and tag range as a labelled stand-in and say so at the top.
- Existing changelog format. If missing, use Keep a Changelog sections.
- Product brief for naming.

## Steps
1. Collect all changes in the range with their ids, titles and links. Note authors for thanks and confirm each item is user-facing or internal.
2. Classify each into Added, Changed, Fixed, Deprecated, Removed or Security. Flag any breaking change and any change that needs a migration step; read the code diff or PR description to be sure.
3. Rewrite each item from the user's side: what can they now do or what no longer happens, in one sentence. Keep ids and links. Merge duplicates and drop internal refactors into one 'Internal' line.
4. Write upgrade notes: required steps in order, commands, and how to roll back. Write 'none' only if you checked that nothing is breaking.
5. Write the headline for the release in under 12 words and a 3 bullet summary of the changes that matter most.
6. Draft a 120 word announcement for the blog or community, with the upgrade command and a link to the full changelog. Disclose that the author is part of the project when posted in external communities.
7. Check each statement against its PR or commit; list anything you could not verify. If the release notes mention a feature that is not in the commit log, do not put it in the grouped changes; list it under unverified. If a PR has no description, say you classified it from the title.

## Output
Write `docs-and-onboarding/changelog-<version-or-date>.md` with: version header and date, headline, summary bullets, grouped changes with links, breaking changes and upgrade notes, contributor thanks, the announcement draft and an unverified list.

## Done when
- [ ] Every change has an id or link and a category.
- [ ] Breaking changes and migration steps are in a separate section with ordered steps.
- [ ] The headline is under 12 words and the announcement is about 120 words.
- [ ] Entries read from the user's perspective, not as commit messages.
- [ ] An unverified list exists or states none.

## Do not
- Do not claim a change that is not in the log.
- Do not hide breaking changes in a long list.
- Do not use hype words; describe the result.
- Do not include private or security-sensitive details before a fix ships.
