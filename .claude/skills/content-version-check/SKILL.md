---
name: content-version-check
description: "Checks every tool, library, API and runtime version mentioned in a post against official release pages and flags outdated, deprecated or removed items. Use when asked \"are the versions in this post current\", \"check for deprecated commands\" or \"version audit\"."
---

# Version Check

Role: The Claude Content Engineer. Folder: Code Quality.

## When to use
Before publishing or when a post is a year old. Developer content rots when a flag is renamed or a version reaches end of life. The check compares claims in the text to primary sources.

## Inputs
- Post text.
- Date of the post and last update if known.
- Optional list of the products involved. If missing, extract them from the text.

## Steps
1. Extract every version claim, install command, flag, API path, and phrase like "latest", "newest" or "now supports". Record each with its line.
2. For each product find the official source: release page, changelog, docs version selector, or support policy page. Open it and record the URL and access date. Compute end of life against the access date, not the post date.
3. Compare. Mark each claim current, outdated (a newer stable exists), deprecated, removed, end of life, or not verifiable. Quote the exact line from the source that supports the verdict. If the product is its pages do not load, mark not verifiable. If the new pinned number needs a retest, write "pin after retest" instead of guessing.
4. Check commands and flags against the docs for the stated version. Note renamed or removed options and the replacement.
5. Check links in the post: open each, record status, redirect target or error.
6. Flag evergreen traps: relative claims such as "newest version" and "fastest" that age instantly; propose pinned wording.
7. Return an update list in priority order with the replacement text for each change.

## Output
Write `code-quality/version-check-<date>.md` with a claim table (line, claim, source URL, source quote, verdict, replacement), a link check table, an evergreen-trap list, and a prioritised fix list.

## Done when
- [ ] Every version or "latest" claim in the post is listed with a verdict.
- [ ] Each verdict cites an opened official URL and a quote or paraphrase from it.
- [ ] Dead or redirected links are recorded with the observed result.
- [ ] Replacement text is provided for each outdated claim.
- [ ] Unverifiable claims are marked not verifiable rather than guessed.

## Do not
- Do not use blog posts or third-party summaries as the version source when an official one exists.
- Do not rely on memory for release numbers.
- Do not leave "latest" unpinned in the replacement.
- Do not change meaning when updating; flag behavioural changes for the author.
