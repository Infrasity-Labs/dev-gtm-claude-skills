# Example run: Top Pages

A recorded run of `/content-top-pages` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Which pages are our best? Top performing posts, and where should we double down? Classify each page.

## The result

# Top pages report (based on sample data, FICTIONAL Lattice), run 2026-12-29

Sources: `search-console-export.csv` (page, clicks, impressions, position; two 90-day windows) and `analytics-export.csv` (10 signups, 2026-10-03 to 2026-11-22). Computed with a Python script; arithmetic is reproducible from the two files.

## 1. Method and definitions
- Window used for clicks, impressions, CTR and position: the last 90 days (`*_last_90d`).
- CTR = clicks / impressions.
- Signups credited = distinct signups where the page is the first or last touch. First-touch alone is shown beside it.
- Signup rate per 100 clicks = signups credited / last-90d clicks x 100. Note: the signup export is a 10-row sample covering about 7 weeks, so the rate is a relative score between pages, not a real conversion rate.
- Thresholds from the data (7 joined pages): median last-90d clicks = 205; median signup rate per 100 clicks = 0.73. "High" = at or above the median (ties count as high); a page with 0 signups is never "high rate".
- Classes: star = high clicks and high rate; leak = high clicks and low rate; hidden gem = low clicks and high rate; low value = low on both. (The "high impressions with a good position" gem rule was checked: median impressions are 7,000 and no low-click page meets it except those already gems.)

## 2. Join check
- In both sources (7): all 7 search pages appear in the search export; 6 have at least one credited signup; `/blog/sqlite-migrations-go` has search data and 0 signup rows (the export covers all signups in the sample, so 0 is a real count in this sample, not missing data).
- In the signup export only: `/docs/quickstart` (FT 1, LT 6), `/pricing` (LT 2), `/` (FT 1). These have no search data: "not classified: no search data".

## 3. Joined table and class
| Page | Clicks | Impressions | CTR | Avg position | Signups credited (FT or LT) | First-touch only | Signups per 100 clicks | Class |
|---|---|---|---|---|---|---|---|---|
| `/blog/postgres-zero-downtime-migrations` | 410 | 17900 | 2.29% | 6.8 | 3 | 3 | 0.73 | star |
| `/blog/alembic-autogenerate-pitfalls` | 390 | 9300 | 4.19% | 5.0 | 1 | 1 | 0.26 | leak |
| `/blog/flyway-vs-liquibase` | 260 | 13100 | 1.98% | 7.4 | 2 | 2 | 0.77 | star |
| `/blog/mysql-online-schema-change` | 205 | 6500 | 3.15% | 6.2 | 1 | 1 | 0.49 | leak |
| `/blog/lattice-quickstart` | 170 | 2100 | 8.10% | 1.9 | 2 | 0 | 1.18 | hidden gem |
| `/blog/migration-rollback-guide` | 120 | 7000 | 1.71% | 11.2 | 1 | 1 | 0.83 | hidden gem |
| `/blog/sqlite-migrations-go` | 95 | 3300 | 2.88% | 7.8 | 0 | 0 | 0.00 | low value |

Ranked by clicks; the action list below is ordered by expected impact instead of pageviews.

## 4. Live-page observations
Lattice URLs are on `lattice-sample.example`, a fictional domain, so for each leak and hidden gem I wrote "not opened: fictional site" and opened a real public comparator on the same topic. Comparators are labelled as such; they are not Lattice pages, and what they show is a reference for what a reader expects, not evidence about the Lattice pages.
| Class | Page | Live status | Local file used | Comparator opened | What the comparator shows |
|---|---|---|---|---|---|
| leak | `/blog/alembic-autogenerate-pitfalls` | not opened: fictional site | none | https://alembic.sqlalchemy.org/en/latest/autogenerate.html (comparator, Alembic docs) | States autogenerate "is not intended to be perfect" and lists what it cannot detect, which is the intent behind the query; a Lattice post on the same query likely needs an in-article next step, hypothesis only |
| leak | `/blog/mysql-online-schema-change` | not opened: fictional site | none | https://dev.mysql.com/doc/refman/8.4/en/innodb-online-ddl-operations.html (comparator, MySQL 8.4 manual: Online DDL Operations) | Reference page for which operations run online; readers with this query want an operation table, so the post's missing next step to Lattice is unverified |
| hidden gem | `/blog/migration-rollback-guide` | not opened: fictional site | none | https://documentation.red-gate.com/fd/migrations-271585107.html (comparator, Flyway docs) | Documents undo migrations as the "opposite of regular versioned migrations", run with an undo command; competitors answer the rollback query with a named feature |
| hidden gem | `/blog/lattice-quickstart` | not opened: fictional site | none | https://alembic.sqlalchemy.org/en/latest/tutorial.html (comparator, Alembic tutorial; page title confirmed, content not summarised) | Not used for claims beyond existence of a competitor tutorial |

I make no claim about the Lattice pages' CTA, load speed or docs links because none was opened.

## 5. Actions (ordered by expected impact)
1. `/blog/postgres-zero-downtime-migrations` (star, 410 clicks, 3 signups): refresh it first; clicks fell from 640 and position from 4.1 to 6.8. Add a link to the quickstart and fix the stale claims in the local draft (see refresh queue).
2. `/blog/flyway-vs-liquibase` (star, 260 clicks, 2 signups, both paid): restore its position (3.9 to 7.4) with an update and add a CTA to the Lattice quickstart. Do not call it proven: n=2.
3. `/blog/alembic-autogenerate-pitfalls` (leak, 390 clicks, 1 signup): add an in-article CTA that shows how Lattice avoids the pitfall listed, plus a quickstart link.
4. `/blog/migration-rollback-guide` (hidden gem, 120 clicks, position 11.2): expand and improve the title to recover the position drop from 5.5; 1 signup only so do not invest heavily before a second conversion.
5. `/blog/lattice-quickstart` (hidden gem, 170 clicks, 2 signups, position 1.9): leave the content; check the install-to-first-run time (the brief says 25 minutes) since it is the closing page.
6. `/blog/mysql-online-schema-change` (leak, 205 clicks, 1 signup): add a CTA and a link to the quickstart; low priority, stable clicks.
7. `/blog/sqlite-migrations-go` (low value, 95 clicks, 0 signups): leave; the brief lists SQLite as beta. Do not delete without checking inbound links.

## 6. Sample-size warnings
- Every page has fewer than 10 signups (max 3) so every class is provisional.
- `/blog/migration-rollback-guide`, `/blog/mysql-online-schema-change` and `/blog/alembic-autogenerate-pitfalls`: exactly 1 signup; none is a star, and the gem and leak labels rest on one conversion.
- `/blog/sqlite-migrations-go` has 95 last-90d clicks, under the 100-click threshold; its low-value class is provisional.
- Signup rate is built from a sample of 10 signups against 310 headline signups, so rates are relative only.
