---
name: cmo-docs-gap-finder
description: "Finds missing, stale and hard-to-find documentation by comparing docs against user questions, issues, search queries and competitor docs, then returns a ranked gap list. Use when someone says 'what is missing from our docs', 'find docs gaps' or 'why do people keep asking the same questions'."
---

# Docs Gap Finder

Role: The Claude Devtool CMO. Folder: Docs & Onboarding.

## When to use
Support, community and GitHub issues repeat the same questions, or users cannot find answers. The user wants a ranked list of docs to write or fix, each with evidence.

## Inputs
- Docs URL or sitemap. If missing, ask for the docs home page.
- User question sources: GitHub issues and discussions, support inbox export, community threads. If none are supplied, use public GitHub issues and community threads you can open, with URLs. If the product has no public questions (a pre-launch product), say so at the top and run the whole skill on a real comparable tool as a labelled stand-in; never describe the stand-in's gaps as the product's gaps.
- Competitor docs for comparison. If missing, pick two from the brief.

## Steps
1. Build the docs map: open the docs home and navigation, list all top-level sections, and note the last-updated date and version where shown.
2. Collect at least 30 real questions: open the most recent issues and discussions, community threads and search the product name plus 'how do I', 'error', 'does it support'. Prefer discussions and questions over bug reports. Reading through the GitHub API or `gh` counts as opening, if you read each body. Record each as: id (Q1...), question, URL, date, resolved yes or no.
3. Tag each question with a docs status: answered well, answered but hard to find, outdated, missing, or product limitation. Open the docs page you believe answers it and confirm. If you only searched the page text, write 'keyword match' in the evidence column and do not tag it answered well.
4. Cluster questions into themes (install, config, errors, migration from other tools, CI, security) and count them per theme. Show the counts.
5. Open the docs of 2 comparable tools and list 5 page types they have that we lack, such as an error reference, a migration guide or recipes.
6. Rank the gaps by score = questions x severity / effort, with the arithmetic visible. Count only questions tagged missing, outdated or hard to find; list product limitations separately as needing a product decision. Severity: 3 blocks first success, 2 blocks a common task, 1 annoyance. Effort: 1 to 3. Name the doc type for each: reference, how-to, concept or troubleshooting.
7. Write briefs for the top 5 gaps: audience, the questions it must answer (quoted ids), outline and owner role.

## Output
Write `docs-and-onboarding/docs-gap-finder-<date>.md` with sections: Docs map, Question log (30 or more rows with URLs), Theme counts, Gap ranking, Competitor page types (URLs), Top 5 briefs.

## Done when
- [ ] The question log has at least 30 rows, each with a URL that was opened.
- [ ] Each question has a docs status tag.
- [ ] Theme counts are given as numbers.
- [ ] Gaps are ranked with visible scoring and a doc type.
- [ ] The top 5 gaps have briefs that point back to question ids.

## Do not
- Do not invent user questions or paraphrase them into something not asked.
- Do not include private tickets without permission; remove personal data.
- Do not recommend writing docs for known product limitations without noting that they need a product decision.
- Do not judge docs without opening the page.
