# Example run: Docs Report

A recorded run of `/docs-docs-report` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the monthly docs report for leadership. Show whether the docs help activation and support, and be honest about what we can prove.

## The result

# Docs report: one sample month (FICTIONAL data, not a real company)

Date: 2026-12-29. All numbers come from the sample files named under Data sources; none is a real measurement.

## Executive summary
Lattice docs, one sample month (FICTIONAL data). 5,200 docs visits led to 310 signups, 42 activated teams and 6 paying teams. The steepest drop is signup to activation: 13.55% of signups activated, while 5.96% of visits became signups. Search shows the clearest docs gap: 330 of 1,674 searches (19.71%) returned zero results, and 8 of 14 support tickets point at docs problems. The quickstart, the most visited page with 3,100 views, has 3 negative ratings out of 4 and still shows a flag from an older version. Users report about 25 minutes to a first successful run; that figure is reported, not measured. No previous month and no list of shipped docs changes were provided, so month-on-month change and docs impact cannot be stated. Next month: fix the quickstart, publish 5 missing pages, and define and track activation.

## Funnel (one period; previous period not provided)
| Step | Count | Conversion from previous step | Arithmetic |
|------|-------|-------------------------------|------------|
| Docs visits | 5,200 | not applicable | |
| Signups | 310 | 5.96% | 310 / 5,200 = 0.0596 |
| Activated | 42 | 13.55% | 42 / 310 = 0.1355 |
| Paying teams | 6 | 14.29% | 6 / 42 = 0.1429 |

Overall: 6 / 5,200 = 0.12% of visits became paying; 6 / 310 = 1.94% of signups paid.
Change versus the previous month: not available (no previous period was provided). The definition of "activated" is not in the sample files.
Weakest step: signup to activated (13.55%), then activated to paying (14.29%).

## Docs metrics
- Top pages by views (30 days): /docs/quickstart 3,100; /docs/install 2,400; /docs/init 1,650; /docs/write-migration 1,180; /docs/run 760.
- Search: 1,674 searches, 330 with zero results: 330 / 1,674 = 19.71%. Largest zero-result queries: github actions 77, docker image 73, dry run 61, audit log export 47, flyway migrate 39, error E1042 33.
- Ratings: 10 ratings, 8 down and 2 up. /docs/quickstart has 4 ratings, 3 down. Every page has fewer than 5 ratings (small samples).
- Support tickets: 14 in the 30-day sample; 8 of 14 (tickets 1, 2, 3, 7, 8, 11, 12, 14) mention a docs page, a wrong quickstart, a missing page or unclear wording.
- Time to first success: about 25 minutes, as reported by users in the product brief (reported, not measured). One rating comment says 30 minutes.

## Docs changes shipped
Unknown. No list of shipped changes or dates was provided, so no before and after comparison was made.

## Insights
1. Claim: The activation step is the weakest point of the funnel. Evidence: 42 of 310 signups activated (13.55%), the lowest conversion in the table. Confidence: medium (one period, unknown activation definition).
2. Claim: Docs gaps are visible in search and tickets. Evidence: 330 of 1,674 searches returned zero results (19.71%), and the top zero-result topics (CI, Docker, error code, dry run, audit log export, baselining) have no page. 8 of 14 tickets point at docs. Confidence: high for the numbers, medium for how much of this affects activation.
3. Claim: The quickstart is wrong for the current release and slows first success. Evidence: quickstart-current.md step 2 uses an old flag and file name while its own note gives the real ones; 3 of its 4 ratings are negative; tickets 1, 7 and 11 describe the same failures; users report about 25 minutes. Confidence: high that it is wrong, low on how many activations it costs.

## Limits
- Correlation only. Nothing here shows that docs caused a signup, activation or payment, and the sample files contain no attribution data (no link between a docs session and a signup).
- One month, no trend, no seasonality check.
- Small samples: 10 ratings, 14 tickets, 6 paying teams. One more paying team would move the activated-to-paying figure noticeably.
- The ratings window (19 days) is shorter than the 30-day analytics window.
- All data is fictional sample data.
- No metric went down in this report because there is no previous period to compare with.

## Next month plan (goals, not forecasts)
The weakest step is signup to activation, so the actions target first-run success.
1. Fix the quickstart (flag, file name, connection step, Apple silicon). Metric: time to first success. Goal: measure it with at least 5 timed runs and track the median.
2. Publish the 5 missing pages (GitHub Actions, Docker, errors, deprecations, baselining). Metric: zero-result search rate. Goal: below the 19.71% baseline.
3. Define "activated" and record the docs page a signup came from. Metric: share of signups with a known docs path. Goal: start tracking.

## Data sources
product-brief.md (funnel, 25-minute report); docs-analytics.csv; docs-search-queries.csv; page-feedback.csv; support-tickets.md; quickstart-current.md. All FICTIONAL.
