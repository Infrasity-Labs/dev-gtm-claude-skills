# Example run: Star Tracker

A recorded run of `/github-star-tracker` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Track our stars for Lattice. Why did stars jump, are they real, and how do we compare with similar projects? Star growth report please.

## The result

# Star tracker: Lattice (based on sample data) with a real public stand-in test

Date: 2026-12-29. Lattice numbers are from `sample-metrics.csv` (FICTIONAL; repo github.com/lattice-sample/lattice does not exist, so no live API call was possible for it). Real-world numbers are marked with the URL fetched on 2026-12-29.

## Data table (source: sample-metrics.csv, sample)
| Week start | Stars | Delta (stars added) | % change | Forks | Fork delta | 4-wk moving avg of prior deltas |
|---|---|---|---|---|---|---|
| 2026-10-26 | 1790 | n/a | n/a | 121 | n/a | not enough weeks |
| 2026-11-02 | 1822 | 32 | 1.79% | 124 | 3 | not enough weeks |
| 2026-11-09 | 1840 | 18 | 0.99% | 126 | 2 | not enough weeks |
| 2026-11-16 | 1861 | 21 | 1.14% | 128 | 2 | not enough weeks |
| 2026-11-23 | 1880 | 19 | 1.02% | 131 | 3 | not enough weeks |
| 2026-11-30 | 1900 | 20 | 1.06% | 133 | 2 | 22.50 |

## Formulas
- Delta = stars this week minus stars last week (stars are cumulative; the current partial week is not used).
- % change = delta / last week's stars x 100. Example: 32 / 1790 = 1.79%.
- Moving average = mean of the previous four weekly deltas, excluding the current week. For 2026-11-30: (32+18+21+19)/4 = 22.5. Earlier weeks have fewer than four prior deltas.
- Spike = delta greater than 2 x moving average. Threshold for 2026-11-30: 45.

## Spike annotations
- 2026-11-30: delta 20 vs threshold 45. No spike.
- 2026-11-02 had the largest delta (32, 1.79%) but cannot be tested (no four prior deltas). The same week's top referrer was news.ycombinator.com with 510 visits, the highest in the file (sample). The HN post or thread itself: cause unknown, no link supplied or found.
- Conclusion on the sample: no spike by the rule; the only candidate cause is HN traffic in the week of 2026-11-02, labelled correlation.

## Quality check
- Lattice: not executed. The repo is fictional. Also, GitHub restricted the List stargazers endpoint and the /stargazers page to repo admins and collaborators in July 2026 (https://docs.github.com/en/rest/activity/starring ; https://github.blog/changelog/2026-06-30-upcoming-access-restrictions-to-public-api-endpoints-and-ui-views/). A real run needs an admin token supplied at runtime and a sample of 30 to 50 recent stargazers.
- Stand-in test of the unauthenticated path on golang-migrate/migrate (a real repo, NOT Lattice): `GET https://api.github.com/repos/golang-migrate/migrate/stargazers?per_page=100&page=192` returned HTTP 401 "Requires authentication" on 2026-12-29. Sample size: 0. Caveat: third-party repo, so no bot-share can be reported; the skill's "not executed" path applies. No individuals were looked at.

## Comparison (counts fetched 2026-12-29; weekly adds from the public star history endpoint)
Weekly stars added for the 8 complete weeks starting Sunday 2026-11-01 to 2026-12-20, from `GET https://api.github.com/repos/{owner}/{repo}/stargazers/history?per_page=9` (current partial week dropped).
| Repo | Stars now (page) | Adds in 8 weeks | Mean adds/week | Mean as % of stars | Latest release (releases.atom) | Releases in feed window |
|---|---|---|---|---|---|---|
| golang-migrate/migrate | 19,189 (https://github.com/golang-migrate/migrate) | 230 | 28.75 | 0.15% | v4.20.1, 2026-09-09 | slow: v4.19.1 2025-11-29, v4.20.0 2026-09-09 |
| ariga/atlas | 8,887 (https://github.com/ariga/atlas) | 100 | 12.50 | 0.14% | v1.4.0, 2026-11-17 | v1.3.0 2026-08-02, v1.2.3 2026-06-22 |
| flyway/flyway | 10,266 (https://github.com/flyway/flyway) | 100 | 12.50 | 0.12% | 13.15.0, 2026-12-16 | 13.12.1 11-05, 13.12.2 11-12, 13.13.0 11-19, 13.14.0 12-10, 13.15.0 12-16 |
| liquibase/liquibase | 5,668 (https://github.com/liquibase/liquibase) | 44 | 5.50 | 0.10% | v5.0.5, 2026-12-09 (plus nightly builds) | v5.0.4 2026-08-20, v5.0.3 2026-05-15 |

Release feeds: https://github.com/{owner}/{repo}/releases.atom for each repo.
- Lattice (sample): mean adds 22 per week over 5 weeks, which is 1.16% of 1,900 stars per week. That is a higher rate than every comparable here, but the Lattice data is fictional, so treat it as an illustration of how to read the table, not a finding.
- Real spike found on the stand-in: golang-migrate/migrate, week of 2026-11-29, 58 stars added vs prior-4-week mean 25.75 (threshold 51.5): flagged. Cause unknown: the releases feed shows no release near that date (latest 2026-09-09); no social post was searched or found.

## Conversion context (sample, 5 weeks 2026-11-02 to 2026-11-30)
- Stars added 110 (1900 - 1790); sum of clones 2,355; sum of unique cloners 475; signups attributed 148.
- Signups per star added = 148 / 110 = 1.35 (different populations; scale only). Signups per 100 clones = 148 / 2355 x 100 = 6.28. Signups per 100 unique cloners = 148 / 475 x 100 = 31.2.

## Actions and next measurement
1. Log every launch, post and release with its date so that spikes can be attributed; today all causes are "cause unknown".
2. Run the quality check on the real repo with an admin token and report only aggregates (sample 30 to 50 recent stargazers).
3. Re-run this sheet weekly, using the public star history endpoint for comparables. Next measurement: 2026-12-07 (Monday after the last data week).
Not extrapolated: no forecast is given beyond the data.
