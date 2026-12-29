---
name: github-repo-seo
description: "Optimises a repo for Google and AI answers: page structure, crawlable docs, social preview and a checklist of what the repo page exposes. Use for \"SEO for our repo\", \"will AI find our repo\" or \"make our repo citable\"."
---

# Repo SEO

Role: The Claude GitHub Marketer. Folder: Discovery.

## When to use
Developers and AI assistants reach repos through web search and cited answers. A repo page ranks on its README, headings, links in, and a docs site. This skill audits and fixes those signals.

## Inputs
- Repo URL and docs site URL.
- Target queries from `github-search-keywords` if available; else take 5 from the category.
- Ability to edit README and repo settings, or output as proposed edits.

## Steps
1. Search the web for each target query and record whether the repo or docs rank, with positions and URLs. If your search tool returns a synthesized answer instead of a ranked list, record the sources it cited in order and label them "cited order, not a true rank". Also ask an AI search product you can access the same question and note whether the repo is cited (record "not available" if you cannot). A repo that is not live cannot rank: write "not ranking, repo not live".
2. Open the repo page and audit it (if it cannot be opened, audit the supplied README, label each fact "based on supplied data" and mark live-page checks "not verified"): H1 equals product name and category phrase, first paragraph answers "what is it and who is it for", headings reflect user questions, alt text on images, absolute links to docs.
3. Check the social preview image setting, About description, topics and website field. Check that `llms.txt` or a clear `docs/` structure exists if relevant; read how the convention is described before recommending it.
4. Check inbound signals: links from docs, blog, package registry page and awesome lists. Record counts you saw, never estimates.
5. Check licence, SECURITY.md, CITATION.cff and releases presence as trust signals.
6. Write the fix list ordered by impact and effort, with the exact text changes (H1, intro paragraph, FAQ block with 5 questions written from real issues).
7. Set a measure: re-run the queries in 4 weeks and compare.

## Output
Write `discovery/repo-seo-<date>.md`: Query rank table, Audit checklist with pass or fail, Prioritised fixes with exact text, FAQ block, Remeasure plan, Sources.

## Done when
- [ ] Rank observations exist for each target query with URLs, or "not ranking".
- [ ] The checklist covers README, About, topics, social preview and inbound links.
- [ ] Fixes include exact replacement text.
- [ ] A remeasure date and method are given.

## Do not
- Do not promise rankings.
- Do not use hidden text or link schemes.
- Do not claim an AI product cites the repo unless you saw it.
