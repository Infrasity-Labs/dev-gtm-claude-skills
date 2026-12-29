---
name: content-version-updates
description: "Updates a post for the new release of a tool: finds changed commands and behaviours from release notes, rewrites affected sections and records evidence. Use when asked \"update this post for version X\", \"the CLI changed, fix our tutorials\" or \"release update for old content\"."
---

# Version Updates

Role: The Claude Content Engineer. Folder: Refresh.

## When to use
The product or a dependency shipped a new version and older posts and docs describe old behaviour. This is a targeted update from primary sources, with changed code re-run.

## Inputs
- The posts to update.
- Old and new versions. If the new version is not given, open the official release page and state the latest stable found, with URL.
- Release notes, migration guide and docs for the new version. For a unreleased product, use the provided notes file, cite its path and label it planned. Still check every real dependency the post names (database, language, runtime) against its own official page.

## Steps
1. Open the official release notes, changelog and migration guide. Record URLs. Extract breaking changes, renamed commands, removed flags, new defaults, and new features relevant to the post.
2. Search the posts for each affected term, command and flag (for example `grep -n`). Build a table of occurrences (post, line number, old text).
3. Decide the treatment for each: replace, add a version note ("in versions before 1.0 use..."), or remove. Keep old-version content only when many readers still run it.
4. Write the new text and code. Run the changed code in a clean environment on the new version when possible and record the command, the version printed by the tool and the real output. If you can only run it on another version, say which, and mark the new-version run unrun. Code for a unreleased product is always unrun.
5. Update version statements, install steps, screenshots list and links. Use version pinning, not "latest".
6. Add an update note at the top with the date, version and what changed.
7. Create a log of every change for the editor and a list of pages not changed with the reason.

## Output
Write `refresh/version-updates-<date>.md` with release sources (URLs), the occurrence table, the change log with before and after text, run evidence, and the pages left unchanged.

## Done when
- [ ] Release sources are official URLs that were opened and are listed.
- [ ] Every affected occurrence is in the table with a decision.
- [ ] Changed code was re-run on the new version, or is marked unrun.
- [ ] The update note has a date and version.
- [ ] Versions are pinned and not described as "latest".

## Do not
- Do not rely on a blog or social post for breaking changes.
- Do not delete old-version guidance that many readers still need without a note.
- Do not change prose unrelated to the version.
- Do not claim a rerun that did not happen.
