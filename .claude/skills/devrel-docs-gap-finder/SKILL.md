---
name: devrel-docs-gap-finder
description: "Finds documentation gaps by comparing developer questions and failures with the docs: missing, wrong, hidden and confusing pages, ranked by impact. Use when asked \"what is wrong with our docs\", \"docs audit\" or \"gaps developers hit\"."
---

# Docs Gap Finder

Role: The Claude Head of DevRel. Folder: Docs Partnership.

## When to use
Developers complain about docs or keep asking things the docs should answer. The DevRel lead partners with the docs owner and needs an evidence-based list of fixes, not opinions.

## Inputs
- Docs site URL or repo (the brief mentions a docs site). If missing, ask for the URL; do not review pages you cannot open. If the docs do not exist or are private, write "docs not opened" for every row and list the pages to check; to rehearse the method, a clearly labelled public stand-in docs site is allowed, but its findings are never claims about the real product.
- Question sources: community export, feedback items, support threads (and feedback-items.md).
- Docs analytics if available (search terms, top exit pages). If none, say so.

## Steps
1. Extract the questions and failures from the sources, with ids. Drop questions about bugs; keep the ones that docs could prevent.
2. For each question, search the docs the way a developer would (use the site search and the three likely keywords), open each page that comes up, and record the URL. Write what the docs say, if anything.
3. Classify each result: missing (no answer), wrong (answer is inaccurate or outdated), hidden (answer exists but is not findable in 2 searches or clicks), confusing (present but needs unstated knowledge), or fine.
4. Check the standard pages: install, quickstart, config reference, rollback, error messages, supported databases, upgrade guide, and comparison with other tools. Note missing pages in a "page inventory" table.
5. Score each gap: how many people asked, whether it blocks first success, and how fast it can be fixed (under 30 minutes, under a day, larger). Rank by blocking first, count second.
6. For the top 8 gaps (or all gaps if there are fewer) write the fix proposal: the page, the exact content to add or correct in a sentence or two, and the evidence ids. Hand the details to the docs PR drafts skill.
7. List what you could not verify (pages behind logins, versions not available) and recommend 3 analytics checks to run.

## Output
One file `docs-partnership/docs-gap-finder-<date>.md` with: Sources and method, Question to docs trace table (URLs), Gap table (type, askers, blocks first success, effort), Page inventory, Top 8 fix proposals, Unverified items.

## Done when
- [ ] Every gap is traced to a question id and the docs URL that was opened.
- [ ] Each gap has a type from the missing, wrong, hidden, confusing set.
- [ ] Gaps are ranked using the stated rule with counts.
- [ ] Each of the top fixes (up to 8) names a page and the content change.
- [ ] Items that could not be verified are listed.

## Do not
- Do not claim a page is missing without searching and opening results.
- Do not judge style when no developer complained.
- Do not rewrite docs in this skill; propose fixes only.
- Do not read pages behind a login or quote private threads.
