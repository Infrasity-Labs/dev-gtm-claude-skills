# Example run: Assisted Signups

A recorded run of `/content-assisted-signups` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Which of our blog posts are driving signups? Attribute signups to content: first-touch, last-touch and assisted, with activated and paid counts. We know the data is thin.

## The result

# Assisted signups report (based on sample data, FICTIONAL Lattice)

Source: `analytics-export.csv`. Date of run: 2026-12-29. Content rule: pages under `/blog/` are content; `/docs/`, `/pricing` and `/` are not (no rule was supplied, so this default is stated here).

## 1. Data quality (checked first)
- Rows: 10 signups (s001 to s010). The file also has one comment line (`# FICTIONAL ...`) that I skipped and one header row; no data rows were dropped.
- Date range: 2026-10-03 to 2026-11-22 (October 6 signups, November 4). That is about 7 weeks, not one month.
- Missing values: 0 in every column (signup_id, signup_date, first_touch_page, last_touch_page, pages_viewed_before_signup, activated, paid), counted by script.
- Mismatch with headline numbers: `product-brief.md` says 310 signups per month. This export has 10 rows, so it is a small sample or extract. Nothing here is scaled up.
- Two rows have a single page viewed (s003 `/docs/quickstart` first and last; s008 first touch `/`, last `/docs/quickstart`). s008 is inconsistent: two different pages but `pages_viewed_before_signup` = 1. I kept the row as is and did not count it as assisted (the rule needs 2 or more views); neither row involves a content page.
- Totals in the file (script): 5 activated (s001, s002, s005, s007, s009) and 2 paid (s002, s007) out of 10 signups.

## 2. Definitions and formulas
- First-touch (FT): signups where `first_touch_page` = page.
- Last-touch (LT): signups where `last_touch_page` = page.
- Assisted (AS): signups where the page is the first or last touch, the other touch is a different page, and `pages_viewed_before_signup` >= 2. Middle pages are invisible because the export holds only two touches.
- Activated and paid are counts of rows with `yes` in that column within each credit type. Credit types overlap, so columns must not be added across tables; a signup with two different content touches appears in both FT and LT.

## 3. Attribution tables, content pages only (raw counts)
### 3a. First-touch
| Page | FT signups | FT activated | FT paid |
|---|---|---|---|
| `/blog/alembic-autogenerate-pitfalls` | 1 | 0 | 0 |
| `/blog/flyway-vs-liquibase` | 2 | 2 | 2 |
| `/blog/lattice-quickstart` | 0 | 0 | 0 |
| `/blog/migration-rollback-guide` | 1 | 0 | 0 |
| `/blog/mysql-online-schema-change` | 1 | 1 | 0 |
| `/blog/postgres-zero-downtime-migrations` | 3 | 2 | 0 |
| `/blog/sqlite-migrations-go` | 0 | 0 | 0 |
| **Total (this table)** | 8 | 5 | 2 |

### 3b. Last-touch
| Page | LT signups | LT activated | LT paid |
|---|---|---|---|
| `/blog/alembic-autogenerate-pitfalls` | 0 | 0 | 0 |
| `/blog/flyway-vs-liquibase` | 0 | 0 | 0 |
| `/blog/lattice-quickstart` | 2 | 1 | 0 |
| `/blog/migration-rollback-guide` | 0 | 0 | 0 |
| `/blog/mysql-online-schema-change` | 0 | 0 | 0 |
| `/blog/postgres-zero-downtime-migrations` | 0 | 0 | 0 |
| `/blog/sqlite-migrations-go` | 0 | 0 | 0 |
| **Total (this table)** | 2 | 1 | 0 |

### 3c. Assisted
| Page | Assisted signups | Assisted activated | Assisted paid |
|---|---|---|---|
| `/blog/alembic-autogenerate-pitfalls` | 1 | 0 | 0 |
| `/blog/flyway-vs-liquibase` | 2 | 2 | 2 |
| `/blog/lattice-quickstart` | 2 | 1 | 0 |
| `/blog/migration-rollback-guide` | 1 | 0 | 0 |
| `/blog/mysql-online-schema-change` | 1 | 1 | 0 |
| `/blog/postgres-zero-downtime-migrations` | 3 | 2 | 0 |
| `/blog/sqlite-migrations-go` | 0 | 0 | 0 |
| **Total (this table)** | 10 | 6 | 2 |

Content pages together: FT 8 of 10 signups, LT 2 of 10 (computed above).

### 3d. Context only: non-content pages (not content credit)
| Page | FT | LT | FT or LT signups | activated | paid |
|---|---|---|---|---|---|
| `/` | 1 | 0 | 1 | 0 | 0 |
| `/docs/quickstart` | 1 | 6 | 6 | 2 | 1 |
| `/pricing` | 0 | 2 | 2 | 2 | 1 |
| **Total (this table)** | 2 | 8 | 9 | 4 | 2 |

`/docs/quickstart` closes 6 of 10 signups and `/pricing` 2 of 10, which is expected for late-journey pages.

## 4. Model comparison
- Discovery pages (strong in first-touch, weak in last-touch): `/blog/postgres-zero-downtime-migrations` (FT 3, LT 0, 2 activated, 0 paid), `/blog/flyway-vs-liquibase` (FT 2, LT 0, 2 activated, 2 paid), and a tie group of single-signup pages with FT 1 and LT 0: `/blog/alembic-autogenerate-pitfalls`, `/blog/migration-rollback-guide`, `/blog/mysql-online-schema-change`. The first two are the only ones with 2 or more first-touch signups; the third discovery slot cannot be filled with a meaningful page, so the data supports two named discovery pages and three single-signup candidates only.
- Closing pages (weak in first-touch, strong in last-touch): `/blog/lattice-quickstart` (FT 0, LT 2, 1 activated, 0 paid). It is the only content page with any last-touch credit, so the data supports one closing page, not three. Outside content, `/docs/quickstart` (LT 6) and `/pricing` (LT 2) close.
- The two paid signups: s002 (first touch `/blog/flyway-vs-liquibase`, last `/pricing`) and s007 (first `/blog/flyway-vs-liquibase`, last `/docs/quickstart`). Both started on the comparison post, so that page is the only content page with paid credit in this data. That is 2 conversions, not enough for a revenue figure.

## 5. Caveats (influence, not causation)
- Sample is 10 signups. One signup moves a page by 10 points of the share. Do not rank on 1-signup differences.
- Attribution shows a page was visited before signup, not that it caused it. The people who read a comparison post may already be evaluating tools and would have signed up without it.
- Cookie loss and multiple devices break touches; a person who read a post on a phone and signed up on a laptop may appear as a docs-only signup (s003, s008 may be this).
- The export has no middle touches and no self-reported "how did you hear about us" field, so organic and word-of-mouth discovery are not visible.
- Paid credit: 2 paid signups total. No revenue figure is computed (under about 30 conversions, and no price data is attributed per signup).
- Assisted overlaps FT and LT by construction. It is the same signups viewed through a stricter filter, not extra signups.

## 6. Track next
1. UTM discipline on every link from posts to the site, so first touch is not lost to direct traffic.
2. A required "source" field on the signup form.
3. An event for first docs view with the referring blog page, so middle pages become visible.
