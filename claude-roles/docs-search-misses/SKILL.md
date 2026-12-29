---
name: docs-search-misses
description: "Tracks docs search misses over time: zero-result and no-click queries, their trend, owners and the fixes that closed them. Use when asked 'track search misses', 'weekly zero result report' or 'did our docs search get better'."
---

# Search Misses

Role: The Claude Docs Lead. Folder: Docs Metrics.

## When to use
Search tuning or new pages were shipped and the owner wants to know if misses fell. This is the metric view, run on a schedule, separate from the one-off analysis of the logs.

## Inputs
- At least two periods of search data (as the current period). If only one exists, create the baseline and set the schedule.
- The previous miss list and what was changed. If none, treat this as the baseline.
- Provider and page list for mapping queries to pages.

## Steps
1. Define the metrics: miss rate (zero-result searches divided by total searches), no-click rate (searches with no click divided by total), and top 20 miss queries by volume.
2. Compute them for the current period, showing the arithmetic. Normalise query variants the same way each time (write the method: case, spaces, hyphens, punctuation, no stemming) so periods compare. If the export gives click counts and not per-search flags, say you assume at most one click per search, compute no-click searches as searches minus clicks (not below zero) and label the rate approximate. State whether bots or internal searches are filtered; if unknown, say so.
3. Compare with the previous period: queries newly missing, queries resolved, queries still missing. Show the change in rate and in counts. If there is no previous period, say so, label every current miss "baseline" and do not create one.
4. For each recurring miss, check if a fix shipped (page, synonym, title) and whether it landed in the index; mark whether it worked. In a baseline run, give each current miss its planned fix and the status "not shipped".
5. Classify new misses: content gap, wording gap, indexing problem, typo, out of scope. Assign an owner and the fix.
6. Set thresholds as guidance, such as a review when the miss rate rises by a third; the owner confirms them.
7. Update the tracking table row and write the next-week action list.

## Output
Write `docs-metrics/search-misses-<date>.md` with: metric definitions; current and previous table; resolved, new and recurring lists; fix verification; actions; tracking row for the next period.

## Done when
- [ ] Miss rate and no-click rate are computed with visible arithmetic.
- [ ] The comparison names resolved, new and recurring queries, or states that no previous period exists and labels the current misses as the baseline.
- [ ] Each recurring miss has a fix status; in a baseline run each current miss has a planned fix and the status "not shipped".
- [ ] The normalisation method is stated so periods are comparable.

## Do not
- Do not compare periods with different normalisation.
- Do not count bots or internal searches without noting it.
- Do not invent a previous period.
