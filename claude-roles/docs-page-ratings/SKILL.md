---
name: docs-page-ratings
description: "Analyses thumbs-up and thumbs-down page ratings to rank pages by reader pain and recommend fixes. Use when asked 'analyse page feedback', 'which pages are rated badly' or 'what do the docs ratings say'."
---

# Page Ratings

Role: The Claude Docs Lead. Folder: Feedback.

## When to use
The docs have a feedback widget (thumbs, stars, was this helpful). The owner wants a ranking that accounts for volume, not only the lowest score.

## Inputs
- Ratings export with page, date, rating and comment. If missing, ask for the widget export or analytics events.
- Page views for each page, to compute rating coverage. If missing, report counts only and note the coverage is unknown.
- Release dates, to separate ratings before and after a change.

## Steps
1. Load the data and count ratings per page, positive and negative. Note total views if given and compute response rate per page.
2. Mark pages with fewer than 5 ratings as low sample and list them separately; never rank them by percentage. If every page is low sample, still show all pages in one table sorted by negative count (ties broken by views) with a sample flag, say that the shares are not comparable, and rank by count only.
3. Rank pages by negative ratings count, then by negative share. Note pages with high views and low response rate, since silence may hide pain.
4. Read every comment on the top 10 pages (or all rated pages if fewer than 10) and tag its cause: wrong, missing, unclear, hard to find, outdated version, product bug.
5. Check whether each top page matches an earlier finding (tickets, search logs, drop-off); a page appearing in two signals gets priority.
6. Write a concrete fix per page with the line or section to change and effort S, M or L.
7. Check trends: for pages changed during the period, compare ratings before and after, and label the evidence weak if samples are small.

## Output
Write `feedback/page-ratings-<date>.md` with: data summary; ranking table (page, ratings, negative, share, coverage, cause tags); low-sample list; fix table; trend notes; caveats.

## Done when
- [ ] The ranking includes counts, shares and sample flags that match the input.
- [ ] Pages under 5 ratings are flagged and separated, and are not compared by percentage.
- [ ] Every top-10 page has a cause tag derived from comments and a fix.
- [ ] Caveats on bias and coverage are stated.

## Do not
- Do not compare percentages across pages with tiny samples.
- Do not treat missing ratings as positive.
- Do not quote commenters by name.
