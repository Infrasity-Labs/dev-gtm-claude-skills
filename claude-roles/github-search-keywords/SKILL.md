---
name: github-search-keywords
description: "Builds a keyword map for GitHub search and web search: the terms developers type, where they appear and how repos rank. Use for \"what keywords should our repo target\", \"GitHub search ranking\" or \"find the search terms for our category\"."
---

# Search Keywords

Role: The Claude GitHub Marketer. Folder: Discovery.

## When to use
The repo does not show up when people search the problem. The skill finds the real vocabulary, checks where the repo ranks today, and maps terms to specific repo fields.

## Inputs
- Product brief and category.
- Repo URL and competitor names (researched fresh).
- Optional: site search terms or Search Console queries. If not provided, mark "not provided".

## Steps
1. Brainstorm 30 candidate terms in four buckets: problem phrases ("zero downtime schema change"), category names, competitor and alternative terms ("flyway alternative"), and error messages or tasks.
2. Check each term in web search autosuggest (for example the Google suggest endpoint `https://suggestqueries.google.com/complete/search?client=firefox&q=<term>`) and "people also ask" if you can open it; record what appears with the URL used. Record "not available" for any source you cannot open. Add real phrases you saw.
3. Search GitHub repositories for each top term (`https://github.com/search?type=repositories&q=<term>`, pages 1 to 3, 10 results per page). Record the position of the repo (or "not in the first 30 results") and the top 3 repos with URLs. If the repo is not public or does not exist, write "not applicable, repo not live" and run the same searches for one real comparable repo to show where a repo with those fields ranks.
4. Check what GitHub search matches on by reading the official search docs (name, description, topics, README) and record the URL.
5. Score each term by relevance (1 to 3), observed competition (1 to 3) and current rank. Keep the top 15.
6. Map each kept term to a placement: repo name, About text, topics, README H1 or first paragraph, docs headings, example repo names.
7. Write the changes needed to place the top 5 terms and the date to re-run rank checks.

## Output
Write `discovery/search-keywords-<date>.md`: Term table (term, source, relevance, competition, repo rank, placement), Top 15, Placement edits, Recheck plan, Sources.

## Done when
- [ ] At least 30 candidate terms were considered and 15 kept with scores.
- [ ] Rank positions come from searches actually run with URLs.
- [ ] Each kept term has a placement in a named repo field.
- [ ] The GitHub search docs page is cited.

## Do not
- Do not report search volume numbers without a tool that gave them.
- Do not keyword stuff the README.
- Do not use competitor trademarks in a misleading way.
