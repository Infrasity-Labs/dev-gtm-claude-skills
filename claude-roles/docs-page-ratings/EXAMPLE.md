# Example run: Page Ratings

A recorded run of `/docs-page-ratings` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Which pages are rated badly and why? Ratings are in data/page-feedback.csv, page views in data/docs-analytics.csv, other signals in data/.

## The result

# Page ratings analysis, 2026-12-30

Lattice and all its data (ratings, views, tickets, searches) are made up sample data. Nothing here describes a real product.

## 1. Data summary
- Ratings: `data/page-feedback.csv`, 12 ratings (10 down, 2 up), dated 2026-11-02 to 2026-11-22, on 9 pages. All 10 downvotes have comments; of the 2 upvotes, 1 has a comment.
- Views: `data/docs-analytics.csv`, 17 pages, 11,940 views total. The 9 rated pages account for 7,617 views. The export does not state its date range.
- Overall response rate: 12 / 11,940 = 0.10%.
- **Every rated page has fewer than 5 ratings (max 4), so every page is low sample.** Per the skill, the table below is sorted by negative count (ties by views), shares are shown only for reference and are **not comparable**; the ranking is by count only.
- 8 of 17 pages have no ratings at all: unrated is not positive (see section 3).
- Other signals used: `data/support-tickets.csv` (18 tickets), `data/docs-search-queries.csv`, `signals/github-issues.csv`, `signals/docs-changes-shipped.csv`.

## 2. Ranking (count only, all pages low sample)
| # | Page | Ratings | Negative | Share down (not comparable) | Views | Coverage (ratings/views) | Sample | Cause tags |
|---|---|---|---|---|---|---|---|---|
| 1 | /docs/quickstart | 4 | 3 | 75% | 3,100 | 0.13% | low | wrong (x2), hard to find / unclear (x1) |
| 2 | /docs/install | 1 | 1 | 100% | 2,400 | 0.04% | low | missing |
| 3 | /docs/reference/config | 1 | 1 | 100% | 640 | 0.16% | low | missing |
| 4 | /docs/rollback | 1 | 1 | 100% | 402 | 0.25% | low | product bug |
| 5 | /docs/mysql | 1 | 1 | 100% | 210 | 0.48% | low | outdated version |
| 6 | /docs/lock-risk | 1 | 1 | 100% | 205 | 0.49% | low | missing |
| 7 | /docs/cloud/approvals | 1 | 1 | 100% | 180 | 0.56% | low | missing |
| 8 | /docs/sqlite | 1 | 1 | 100% | 150 | 0.67% | low | unclear |
| 9 | /docs/concepts/shadow-copy | 1 | 0 | 0% | 330 | 0.30% | low | none (positive) |

Comment tagging (all 12 comments read; the one empty comment is an upvote):
- quickstart: "step 2 flag does not exist" = wrong; "lattice.toml never created, it made a yaml" = wrong; "took 30 minutes, got lost at connection string" = unclear / hard to find (connection string guidance); one up, no comment.
- install: "no arm64 mac instructions" = missing.
- config: "timeout not documented" = missing.
- rollback: "left an index behind" = product bug (the doc does not cause it; GitHub #441 says a fix shipped in #505, so the page may need a note rather than a rewrite).
- mysql: "is 8.0 supported? this says 5.7" = outdated version.
- lock-risk: "what number is too high?" = missing (thresholds).
- approvals: "how are approvers notified" = missing.
- sqlite: "what does beta mean for production?" = unclear.
- shadow-copy: "great diagram" (up).

Silence that may hide pain (high views, low or no response):
- /docs/install: 2,400 views, 1 rating (0.04%), lowest coverage of any rated page.
- /docs/init: 1,650 views, 0 ratings; exit rate 31%.
- /docs/write-migration: 1,180 views, 0 ratings; exit rate 44%.
- /docs/run: 760 views, 0 ratings.
- /docs/faq (260), /docs/changelog (210, exit 71%), /docs/reference/exit-codes (120, exit 70%): 0 ratings, high exits. Exit-codes has tickets about E1042 (#5, #17) and a search for "error E1042" with 33 zero-result searches, so it is probably painful despite no ratings.
Missing ratings are not counted as positive anywhere.

## 3. Low-sample list
All 9 rated pages are low sample (<5 ratings). Counts: quickstart 4, and 1 each for install, config, rollback, mysql, lock-risk, approvals, sqlite, shadow-copy. Percentages are not used to compare them. Pages with no ratings: init, write-migration, run, audit-log, changelog, migrating, faq, exit-codes.

## 4. Cross-signal check and fixes
Pages in two or more signals get priority (P1).

| Page | Also seen in | Priority | Fix (line / section) | Effort |
|---|---|---|---|---|
| /docs/quickstart | tickets #1, #7 (flag, toml vs yaml); GitHub #402, #409; ties to #11 via install | P1 | Step 2: remove or correct the `--driver` flag so it matches the CLI that exists in 0.9.x; make the config file name (`lattice.yaml` vs `lattice.toml`) match what `init` writes; add a connection-string example before the first command that needs it. | S |
| /docs/install | tickets #8, #11; GitHub #430, #444; search "arm64 mac" 28 zero results, "docker image" 73 zero results | P1 | Add an Apple silicon (arm64) section with the correct binary name and download link; add a Docker note or link. | S (arm64), M (docker page) |
| /docs/reference/config | ticket #4; GitHub #421; search "timeout" 31 searches, 5 clicks | P1 | Add `apply.timeout` entry: default, unit, example. | S |
| /docs/rollback | ticket #10; GitHub #441 (closed, fixed in #505) | P1 | Add a note on the partial-index behaviour and the version that fixes it; check the page still matches the fixed behaviour. | S |
| /docs/mysql | tickets #3, #18; GitHub #417; search "mysql 8 support" 97 searches, 12 clicks | P1 | Replace "5.7" statements with the supported versions including 8.0 (confirm with an engineer), and mention RDS. | S |
| /docs/lock-risk | search "lock risk" 121 searches, 30 clicks; shipped change on 2026-10-05 said "thresholds not added" | P1 | Add a table of risk levels with concrete thresholds and what to do at each; this was the stated gap in the 10-05 rewrite. | M |
| /docs/cloud/approvals | ticket #13; GitHub #447; searches "approver notification" 9 zero results | P1 | Add a "Notifications" section: channels, who is notified, when. | S |
| /docs/sqlite | ticket #14 | P1 (2 signals) | State plainly what beta means (supported for production or not, known limits). | S |
| /docs/concepts/shadow-copy | none negative | none | Keep; no change needed from ratings. | none |

## 5. Trend notes
- Changes shipped (`signals/docs-changes-shipped.csv`): approvals (2026-09-20), shadow-copy and lock-risk (both 2026-10-05).
- All ratings are dated 2026-11-02 or later, so there are **no ratings before these changes** and no before/after comparison is possible. Evidence is none, not just weak.
- After the change: shadow-copy has 1 up; lock-risk 1 down (the thresholds gap persisted, matching the change note); approvals 1 down (notification gap). Single ratings are anecdotes.

## 6. Caveats
- Tiny sample: 12 ratings in total, 0.10% of views. No page reaches 5 ratings, so shares are not comparable and the ranking is count-based only.
- Self-selection bias: people mostly rate when frustrated (10 of 12 are down), so the down share overstates average pain.
- Coverage: 8 of 17 pages have no ratings; some are high-traffic (init, write-migration, run).
- The analytics export has no stated date range, so views and ratings may not cover the same period.
- Ratings export has no user identifier; one reader could be rated twice. Comments are not quoted by name or attributed.
- Rollback comment is a product behaviour, not purely a docs issue.
