---
name: content-decay-finder
description: "Finds posts losing clicks, rankings or relevance by comparing two periods of Search Console data and diagnosing the likely cause. Use when asked \"which posts are declining\", \"find content decay\" or \"what traffic did we lose\"."
---

# Decay Finder

Role: The Claude Content Engineer. Folder: Refresh.

## When to use
A blog has older posts and traffic is slipping. The team needs to know which pages lost the most, by how much, and why, so refresh effort goes where it pays back.

## Inputs
- A Search Console or analytics export comparing two periods. If missing, ask for a page-level export for the last 90 days and the 90 before.
- Post publish and update dates. If missing, open each live page to find them. If a page cannot be opened (private site), write "date not verified" and do not guess.
- Known site changes: redesign, migration, algorithm update dates, if the user can say.

## Steps
1. Load the data and compute per page: absolute and percentage change in clicks, impressions and average position. Show the arithmetic table.
2. Mark decay when clicks fall by 20 percent or more and the loss is at least 50 clicks in the period; call these thresholds guidance and say if you changed them.
3. Separate cause types. Call a metric stable when it moved less than 10 percent (position: less than 1 place). Position drop with stable impressions: competitor or freshness problem. Impressions drop with stable position: demand fell or SERP features changed. CTR drop with stable position: title or SERP feature issue. If both position and impressions moved, label it mixed and say which moved more.
4. Search the main query of each of the top 5 decayers (all of them if fewer) and open at least 2 result pages per query. Record each URL, its publish or update date from the page, and the format (guide, comparison, docs). Result order from a search tool is not a rank check: say so, and never state your own current rank except from the export.
5. Open each decaying page if it is live and check: age, outdated versions, broken links, thin sections, cannibalisation with another post. For a supplied page that has no live URL, check only what a provided file shows (for example `draft-post.md`) and write "page not opened" for the rest.
6. Estimate lost clicks as the sum of drops, not as revenue. Use only given numbers.
7. Rank decayers by lost clicks and recoverability, and hand the list to the refresh plan.

## Output
Write `refresh/decay-finder-<date>.md` with the comparison table, cause classification, SERP evidence with URLs, a ranked decay list with the likely cause and a recommended action (refresh, rewrite, merge, leave), and caveats on data quality.

## Done when
- [ ] The comparison table shows the numbers from the provided data for every page, with visible calculations.
- [ ] Each decaying page has a cause class with evidence.
- [ ] At least the top 3 decayers have SERP URLs that were opened.
- [ ] Actions are given as refresh, rewrite, merge or leave, with a reason.
- [ ] The report states the thresholds and data period used.

## Do not
- Do not call seasonal or small changes decay.
- Do not invent data for missing periods.
- Do not assume an algorithm update caused it without evidence.
- Do not recommend a rewrite where a title fix suffices.
