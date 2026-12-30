# Example run: Page Ratings

A recorded run of `/docs-page-ratings` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Which of our docs pages are rated worst, and what do the ratings tell us to fix?

## The result

# Page ratings analysis, Lattice docs (FICTIONAL sample data)

Date: 2026-12-29. Data: 10 ratings (8 down, 2 up) on 7 pages, dated 2026-11-02 to 2026-11-20 (19 days; the analytics export says 30 days, so the windows do not match exactly). Views are from the 30-day analytics sample.

## 1. Data summary
- Total ratings: 10. Negative: 8 (80%). Positive: 2.
- Views of the 7 rated pages: 3,100 + 2,400 + 402 + 640 + 205 + 180 + 330 = 7,257. Overall response rate: 10 / 7,257 = 0.14%.
- Every page has fewer than 5 ratings (the largest is /docs/quickstart with 4). So every share below is a low-sample number and is shown for transparency, not used to compare pages.

## 2. Ranking (by negative count; ties broken by page views; all rows low sample)
| Rank | Page | Ratings | Negative | Share negative | Views | Coverage (ratings / views) | Sample flag | Cause tags |
|------|------|---------|----------|----------------|-------|----------------------------|-------------|------------|
| 1 | /docs/quickstart | 4 | 3 | 75% | 3,100 | 0.13% | low sample | outdated version, wrong, hard to follow (connection string) |
| 2 | /docs/install | 1 | 1 | 100% | 2,400 | 0.04% | low sample | missing |
| 3 | /docs/reference/config | 1 | 1 | 100% | 640 | 0.16% | low sample | missing |
| 4 | /docs/rollback | 1 | 1 | 100% | 402 | 0.25% | low sample | product bug, outdated version |
| 5 | /docs/lock-risk | 1 | 1 | 100% | 205 | 0.49% | low sample | unclear (missing threshold) |
| 6 | /docs/cloud/approvals | 1 | 1 | 100% | 180 | 0.56% | low sample | missing |
| 7 | /docs/concepts/shadow-copy | 1 | 0 | 0% | 330 | 0.30% | low sample | none (praise for the diagram) |

Only 7 pages have ratings, so the "top 10" is these 7. Reading the shares: 100% on one rating means one person clicked down, nothing more.

## 3. Low-sample list
All 7 pages above. No page reaches 5 ratings, so no percentage comparison between pages is made. The one defensible statement is a count: /docs/quickstart has 3 negative ratings, more than any other page.

## 4. Silence that may hide pain
High views and no or very few ratings:
| Page | Views | Ratings | Exit rate (analytics) |
|------|-------|---------|-----------------------|
| /docs/install | 2,400 | 1 | 12% |
| /docs/init | 1,650 | 0 | 31% |
| /docs/write-migration | 1,180 | 0 | 44% |
| /docs/run | 760 | 0 | 29% |

Missing ratings are not treated as positive. /docs/write-migration has a 44% exit rate and 310 seconds average time on page with no ratings: a candidate to check by other means.

## 5. Causes from comments and a fix per page
Each comment was tagged by reading it. Comment text is quoted without names (the export has none).
| Page | Comments | Cause tag | Fix (section) | Effort |
|------|----------|-----------|---------------|--------|
| /docs/quickstart | "step 2 flag does not exist"; "lattice.toml never created, it made a yaml"; "took 30 minutes, got lost at connection string" | outdated version (flag and file name differ from 0.9.x behaviour), unclear connection step | Step 2: use `--db` and `lattice.yaml`; step 3: give the exact connection command in place of "see the configuration page" | M |
| /docs/install | "no arm64 mac instructions" | missing | add an Apple silicon section | S |
| /docs/reference/config | "timeout not documented" | missing | document `apply.timeout`, default and unit | S |
| /docs/rollback | "left an index behind" | product bug, fixed in 1.0.0-rc1 (#505) | add a version note: fixed in 1.0.0-rc1 | S |
| /docs/lock-risk | "what number is too high?" | missing guidance | add how to read the lock risk figure and what to do above a threshold the product owner defines | M |
| /docs/cloud/approvals | "how are approvers notified" | missing | document the notification mechanism once the owner confirms it | S |

## 6. Cross-signal check
A page appearing in two signals gets priority:
- /docs/quickstart: ratings plus tickets 1, 7, 11, 12 (flag, file name, Apple silicon, connection string) plus 38% exit rate. Priority 1.
- /docs/install: rating plus ticket 11 (Apple silicon wrong binary). Priority 2.
- /docs/reference/config: rating plus ticket 4 plus search "timeout" (31 searches, 5 clicks). Priority 3.
- /docs/rollback: rating plus ticket 10. Priority 4.
- /docs/lock-risk: rating plus 41% exit rate and search "lock risk" (121 searches, 30 clicks).
- /docs/cloud/approvals: rating plus ticket 13 plus 52% exit rate.
All six negative-rated pages appear in at least two signals.

## 7. Trend notes
Not assessable. No release or edit dates were provided, so there is no before-and-after window. With 10 ratings in total, any trend would be weak evidence anyway.

## 8. Caveats
- Sample is tiny: 10 ratings over 7,257 views. Ratings come from people motivated to click, usually the unhappy ones, so the 80% negative share is not the share of all readers.
- Response rate is 0.14% overall, so most readers are silent.
- Ratings do not say which version of the product the reader used; two comments (quickstart flag and file) are consistent with a version mismatch.
- The ratings window (19 days) is shorter than the analytics window (30 days), so coverage figures are approximate.
