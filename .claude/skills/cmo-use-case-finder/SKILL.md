---
name: cmo-use-case-finder
description: "Produces a ranked backlog of developer use cases to write content about, built from search queries, community questions and competitor content gaps, with a verified source for each. Use when someone says 'what should we write about', 'find use cases people search for' or 'build our content backlog'."
---

# Use-Case Finder

Role: The Claude Devtool CMO. Folder: Technical Content.

## When to use
The team has a blog or docs site but publishes by guesswork. They need a prioritised list of 25 to 40 specific problems developers have that the product solves, each with evidence that people ask about it.

## Inputs
- Product brief and supported stacks. If missing, ask for the three main jobs the product does.
- Competitor names for gap checks. If missing, research the category leaders.
- Existing content list or sitemap URL. If missing, assume no coverage and say so.
- Optional: support questions, GitHub issues and sales call notes.

## Steps
1. List 10 seed problems in the words a developer uses (for example 'add a NOT NULL column without downtime'). Take them from the brief, support threads or issues if provided.
2. Expand each seed with web research: search the phrase, note the autocomplete and related questions, and open the top 3 results. Also search Stack Overflow, Reddit, Hacker News and GitHub issues for the same phrase. The Stack Exchange API (api.stackexchange.com/2.3/search/advanced) is a valid way to open Stack Overflow when the site blocks scripts. Record the URL of every page opened, and list in Method any source you did not search.
3. For each candidate use case record: query phrase, evidence type and link (question with view or vote count shown on the page, forum thread, issue), search result type (docs, tutorial, forum), and whether the top results are fresh or stale (last updated date).
4. Check coverage: does our site have a page on it? Write yes (URL), partial or no. Check also whether competitors have a strong page; note the weakest result on the page as the opening.
5. Score each candidate 1 to 3 on demand, product fit (can we show a working example) and winnability (stale or weak results). Write the demand bands you used in Method (for example under 5,000 views is 1). Only the counts come from the page; the scores are judgments. Total the score, never hide the individual numbers.
6. Group candidates into clusters (migrations safety, CI integration, framework guides) and mark one pillar per cluster.
7. Select the top 12 for the next quarter with a format for each (tutorial, answer page, comparison, video) and a one-line angle.

## Output
Write `technical-content/use-case-finder-<date>.md` with sections: Method, Backlog table (use case, evidence with URL, coverage, scores, format, angle), Clusters, Top 12 for next quarter, Sources opened.

## Done when
- [ ] The backlog has at least 25 use cases, each with an evidence link that was opened.
- [ ] Scores for demand, fit and winnability are shown separately with a total.
- [ ] Coverage status of our own site is given for every row.
- [ ] Use cases are grouped into clusters and the top 12 have a format and angle.
- [ ] Demand figures that appear (votes, views) are copied from the page and nothing else is estimated.

## Do not
- Do not invent search volumes; use only numbers visible on pages or tools you opened.
- Do not include use cases the product cannot demonstrate.
- Do not copy competitor outlines.
- Do not treat a single forum post as proof of broad demand.
