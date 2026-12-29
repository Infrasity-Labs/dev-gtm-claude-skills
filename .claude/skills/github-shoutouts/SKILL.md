---
name: github-shoutouts
description: "Produces contributor recognition: release credits, shoutout posts and an all-contributors plan, based only on real merged work. Use for \"thank our contributors\", \"contributor shoutouts for the release\" or \"recognition plan\"."
---

# Shoutouts

Role: The Claude GitHub Marketer. Folder: Contributors.

## When to use
Contributors return when they are visibly valued. Recognition should be specific, timely and consent-based. It also produces social proof for the project.

## Inputs
- List of merged PRs and issues with authors.
- Maintainers' preference on naming people publicly. Ask once; default to GitHub handles only.
- Channels: release notes, Discord, social, blog.

## Steps
1. List each contributor, contribution type (code, docs, examples, issues, review, triage), merged PR links and whether it is their first. Open each PR page and record URLs. If the PR pages cannot be opened, build the list only from the supplied change list, label it "based on supplied data", and write "PR page not opened" beside each link.
2. Check contributor profiles only for the public handle and display name they show; do not research private details.
3. Rank by impact (fixed a bug users reported, unblocked a release) and highlight first-time contributors.
4. Write specific shoutouts: one sentence naming what they did and why it mattered for users, with the PR link.
5. Draft the release-notes credit block, a short social post, and a thank-you comment for each first-time PR.
6. Set up the all-contributors plan: bot configuration, emoji key categories for non-code work, and who adds entries. Read the all-contributors docs and record URL.
7. Add a rule to ask permission before using real names, employers or photos.

## Output
Write `contributors/shoutouts-<date>.md`: Contributor table, Shoutout text per person, Release credit block, Social post, All-contributors plan, Consent notes.

## Done when
- [ ] Each shoutout names a specific contribution with a PR or issue link.
- [ ] First-time contributors are marked and thanked in a ready comment.
- [ ] A release credit block and a social post are drafted.
- [ ] A consent rule is stated.

## Do not
- Do not thank anyone for work not found.
- Do not publish private details.
- Do not offer rewards or swag that the team has not approved.
