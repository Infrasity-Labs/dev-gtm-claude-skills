# Example run: Content Report

A recorded run of `/content-content-report` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Put together the content report for this month. I want to show the board what the blog delivers. Funnel numbers are in the product brief; page data is in the Search Console export.

## The result

# Content report (based on sample data, FICTIONAL Lattice), run 2026-12-29

## Summary
Lattice's sample month shows 5,200 docs visits, 310 signups, 42 activated and 6 paying teams. That is a 5.96% visit-to-signup rate, 13.55% of signups activated and 14.29% of activated teams paying. Content attribution is only available for a 10-row sample, so no content revenue is claimed. Page data covers two 90-day windows, not months: three posts lost 36 to 60 percent of clicks (`/blog/migration-rollback-guide`, `/blog/flyway-vs-liquibase`, `/blog/postgres-zero-downtime-migrations`) while average position fell on all three. No trend by month exists because no previous month was supplied.

## 1. Metric definitions and sources
| Metric | Definition | Source file |
|---|---|---|
| Visit | Docs-site visit as stated in the brief ("docs visits"); no finer definition supplied, assumption: one counted session | `product-brief.md` |
| Signup | A new account created; one row per signup in the export | `product-brief.md` (310), `analytics-export.csv` (10 rows) |
| Activated | Signup row with `activated = yes`; the exact in-product event is not defined in the data (assumption, needs owner confirmation) | `product-brief.md` (42), `analytics-export.csv` |
| Paid | Paying team (brief) or row with `paid = yes` (export) | `product-brief.md` (6), `analytics-export.csv` |
| Clicks, impressions, position | Search Console style per 90-day window; CTR = clicks / impressions | `search-console-export.csv` |

## 2. Funnel (arithmetic shown)
| Step | Calculation | Ratio |
|---|---|---|
| Visits to signups | 310 / 5,200 | 5.96% |
| Signups to activated | 42 / 310 | 13.55% |
| Activated to paid | 6 / 42 | 14.29% |
| Visits to paid (end to end) | 6 / 5,200 | 0.115% |
| Signups to paid | 6 / 310 | 1.94% |

Small counts: 6 paying teams is below the 30-event threshold, so the 14.29% activated-to-paid ratio is noise-level (one more or fewer team moves it by about 2.4 points).

## 3. Month-over-month trend
Not available. No previous-month numbers were supplied, so this report shows the current month only and states that no trend exists. Do not infer direction from the single month.

## 4. Page table (90-day windows, NOT months)
Clicks windows: previous 90 days vs last 90 days. FT / LT = signups in the 10-row export where the page was first / last touch.
| Page | Clicks prev 90d | Clicks last 90d | Change (90-day window) | Impressions last 90d | CTR last 90d | Avg position prev to last | FT / LT |
|---|---|---|---|---|---|---|---|
| `/blog/postgres-zero-downtime-migrations` | 640 | 410 | -230 (-35.9%) | 17900 | 2.29% | 4.1 to 6.8 | 3 / 0 |
| `/blog/alembic-autogenerate-pitfalls` | 380 | 390 | +10 (+2.6%) | 9300 | 4.19% | 5.2 to 5.0 | 1 / 0 |
| `/blog/flyway-vs-liquibase` | 520 | 260 | -260 (-50.0%) | 13100 | 1.98% | 3.9 to 7.4 | 2 / 0 |
| `/blog/mysql-online-schema-change` | 210 | 205 | -5 (-2.4%) | 6500 | 3.15% | 6.3 to 6.2 | 1 / 0 |
| `/blog/lattice-quickstart` | 150 | 170 | +20 (+13.3%) | 2100 | 8.10% | 2.1 to 1.9 | 0 / 2 |
| `/blog/migration-rollback-guide` | 300 | 120 | -180 (-60.0%) | 7000 | 1.71% | 5.5 to 11.2 | 1 / 0 |
| `/blog/sqlite-migrations-go` | 90 | 95 | +5 (+5.6%) | 3300 | 2.88% | 8.0 to 7.8 | 0 / 0 |

Top 3 gainers by click change (90-day window): `/blog/lattice-quickstart` +20 (+13.3%), `/blog/alembic-autogenerate-pitfalls` +10 (+2.6%), `/blog/sqlite-migrations-go` +5 (+5.6%). All three are under 30 clicks of change, so treat them as noise, not growth.
Top 3 losers: `/blog/flyway-vs-liquibase` -260 (-50.0%), `/blog/postgres-zero-downtime-migrations` -230 (-35.9%), `/blog/migration-rollback-guide` -180 (-60.0%). These are large enough in absolute clicks to be real movement in the data, though the cause is not shown.

## 5. Posts published this month
Not supplied. No publish dates were given, so I cannot say which posts were new or what each did. The sample brief says only that the blog has 14 posts; the search export lists 7 pages.

## 6. Findings
- Fact: the three biggest click losers also lost position (3.9 to 7.4, 4.1 to 6.8, 5.5 to 11.2) while impressions fell far less (flyway 14,000 to 13,100; postgres 18,200 to 17,900), per the export.
- Fact: the only 2 paid signups in the export both began on `/blog/flyway-vs-liquibase`; the export has 10 rows against 310 headline signups, so this is a sample, not the population.
- Hypothesis: the position loss is from competing newer pages or stale content; not tested.
- Hypothesis: `/blog/lattice-quickstart` converts well per click (2 signups on 170 clicks) because it matches branded intent; 2 signups is too few to confirm.
- Fact: funnel losses are largest between visit and signup (94.04% do not sign up) and between signup and activation (86.45% do not activate).

## 7. Next actions
| # | Action | Owner role | Metric to check next month |
|---|---|---|---|
| 1 | Refresh the three decaying posts (see refresh queue) | Content engineer | Clicks and average position of those 3 pages in Search Console |
| 2 | Add a source field to the signup form and UTM links from posts | Growth or web engineer | Share of signups with a known source (target: stated by team) |
| 3 | Confirm definitions of visit and activated with product | Founder or product lead | Written definitions in this report next month |
| 4 | Supply publish dates for new posts and last month's numbers | Head of marketing | Month-over-month table filled |

## 8. Data limits
- Attribution export: 10 rows, 2026-10-03 to 2026-11-22, vs 310 signups headline. Revenue per post is not computed.
- No prior month, no publish dates, no definition of visit or activation event.
- Search data is two 90-day windows, so comparisons are not calendar months.
- No benchmarks or industry averages are used.
