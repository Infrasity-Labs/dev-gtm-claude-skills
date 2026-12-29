---
name: docs-deprecations
description: "Creates a deprecation notice, timeline and docs updates for a feature being retired, including replacements and warnings in the product. Use when asked 'deprecate dry-run', 'announce removal of a flag' or 'sunset policy page'."
---

# Deprecations

Role: The Claude Docs Lead. Folder: Changelog.

## When to use
A command, flag, endpoint or behaviour will be removed. The owner wants a clear timeline, a replacement path and docs changes so users are not surprised.

## Inputs
- What is deprecated, why, replacement and dates. If dates are not decided, ask; a deprecation with no removal version is incomplete.
- Usage data of the deprecated feature if available.
- Existing deprecation policy; if none, draft one.

## Steps
1. Write the deprecation record: what, since which version, removal version, replacement, reason, and who is affected. If the reason or the behavioural differences are not in the source, write "reason: to confirm with the maintainer" instead of guessing.
2. Define the timeline table: announcement, warning release, removal release, with a minimum notice period that the owner approves. Do not choose dates; propose and mark them 'proposed'.
3. Write the replacement guide: old usage mapped to new usage, with before and after commands and the behavioural differences.
4. Draft the in-product signals: the CLI warning text or API Deprecation and Sunset headers, a docs banner, and a link in each warning to the page.
5. List every docs page that mentions the deprecated item. Search all docs text you can read (files, repo, live site) and write the search method and the files or pages searched. For pages you could not read (for example a live site that is unavailable), list likely candidates (CLI reference, changelog, FAQ, tips) as "unsearched, to verify". Give an edit for each: banner, replacement note or removal.
6. Write the notice for the changelog, email or community post with the same dates and the action required.
7. Draft the project-wide deprecation policy page if absent: notice periods, warning phases, how exceptions are handled.

## Output
Write `changelog/deprecations-<date>.md` with: record table; timeline; replacement guide; warning texts; docs page edit list; announcement text; policy page draft; open decisions.

## Done when
- [ ] The record includes since version, removal version or a flagged open decision, and replacement.
- [ ] Warning texts include the replacement and a link.
- [ ] Every docs page found mentioning the item is listed with an edit, and pages not searched are named as unsearched candidates.
- [ ] Dates are labelled proposed until the owner confirms.

## Do not
- Do not announce a removal without a replacement or reason.
- Do not invent dates or policy commitments.
- Do not leave the old docs unmarked.
