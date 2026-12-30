# Example run: Activity Mix

A recorded run of `/reddit-activity-mix` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We have been active on Reddit for about three weeks. Is our account too promotional? Check our 9 to 1 ratio and tell us what to fix before the Lattice 1.0 launch.

## The result

# Activity mix audit, 2026-12-29

Based on sample data (FICTIONAL log: sample-reddit-log.csv, 6 rows, 2026-11-03 to 2026-11-24). No live profile was opened. Sample is TOO SMALL: 6 items, under 20, so every figure is a prompt for review, not a measurement.

## Data source
Pasted log, columns: date, subreddit, type, url_placeholder, upvotes, comments, clicks_utm, signups, notes. URLs are placeholders (thread-a to thread-f), so items are traceable to their log row only.

## Classification of every item (log row = row number in the CSV, 1 is the first data row)
| Row | Date | Subreddit | Type | Class | Reason |
|---|---|---|---|---|---|
| 1 | 2026-11-03 | r/sample_postgres | reply | Product mention with disclosure | notes: "disclosed founder" |
| 2 | 2026-11-05 | r/sample_devops | reply | UNCLASSIFIED | log does not say whether the product was named; 0 signups, 4 clicks suggests a link was present but this is a guess |
| 3 | 2026-11-10 | r/sample_golang | post | Own content post | notes: "build log" |
| 4 | 2026-11-12 | r/sample_backend | reply | Removed; promotional (disclosure unknown) | notes: "removed by mod rule 4 self-promo" |
| 5 | 2026-11-17 | r/sample_postgres | post | Own content post | notes: "data post" |
| 6 | 2026-11-24 | r/sample_devops | reply | UNCLASSIFIED | no notes; 11 clicks and 1 signup, same guess as row 2 |

## Category counts
| Category | Count |
|---|---|
| Helpful non-product | 0 confirmed |
| Product mention with disclosure | 1 (row 1) |
| Product mention without disclosure | 0 confirmed; row 4 disclosure status unknown |
| Own content post | 2 (rows 3, 5) |
| Off-topic or social | 0 |
| Removed or deleted | 1 (row 4) |
| Unclassified | 2 (rows 2, 6) |

## Promotional share per subreddit (own content plus product mentions, divided by all items)
Limit used: 1 promotional per 9 non-promotional, which is a 10 percent share. ASSUMPTION: the Rules Digest was not available, so the real strictest sub limit is unknown. Real subs studied elsewhere are stricter, for example r/devops (promotion only in the weekly thread) and r/mysql (no self promotion).
| Subreddit | Items | Promotional (min) | Promotional (max, unclassified counted as promotional) | Share range | Over 10 percent? |
|---|---|---|---|---|---|
| r/sample_postgres | 2 (rows 1, 5) | 2 | 2 | 100% | yes |
| r/sample_devops | 2 (rows 2, 6) | 0 | 2 | 0% to 100% | unknown |
| r/sample_golang | 1 (row 3) | 1 | 1 | 100% | yes |
| r/sample_backend | 1 (row 4) | 1 | 1 | 100% | yes, and removed |
| All | 6 | 4 | 6 | 67% to 100% | yes |

## Distribution checks
- More than half in one sub: no (postgres 2 of 6, devops 2 of 6).
- Comments within the first hour of a post, short one-liners, one link domain: not verifiable from this log (no timestamps, no text, no URLs). State as not checked.

## Flags with row references
1. Row 4 (r/sample_backend, 2026-11-12): removed under a self-promotion rule; the disclosure status is unknown and must be checked individually from the removal message.
2. Rows 2 and 6 (r/sample_devops): unclassified; if either names the product without disclosure, it is an undisclosed mention and must get an edit line.
3. Row 1 is disclosed, no flag.

## Quality signals (sample data)
- Replies: scores 14, 5, 2, 9 (rows 1, 2, 4, 6), average 7.5; comments 3, 1, 0, 2.
- Posts: scores 212 and 88, comments 41 and 17, 380 and 140 UTM clicks, 19 and 6 signups. Posts convert far better, which is exactly why the ratio is at risk: 25 of the 28 total signups came from 2 own-content posts.
- One removal and no mod messages recorded.

## Verdict: PAUSE promotional activity
Reason: at least 67 percent of items are promotional against a 10 percent working limit, and a mod removed one for self-promotion.

## 14 day correction plan
- Target mix for the next 14 days: 9 or more helpful non-product comments for each promotional item; aim for 12 helpful comments and 0 promotional items.
- Rest r/sample_backend (removal) and r/sample_golang (already a post) until the mix recovers.
- Stop: own-content posts for 14 days; any reply that names the product without a disclosure line.
- Fix: open rows 2, 4 and 6 and add a disclosure line by edit where the product is named (editing a disclosure in is honest). Do not delete rows or comments to improve the ratio, and do not add filler comments.
- Replace the placeholder column in the log with a category column so the next audit can classify without guessing.
- Re-run the audit with live profile URLs and at least 20 items.

## Sources
sample-reddit-log.csv (FICTIONAL). No external pages opened.
