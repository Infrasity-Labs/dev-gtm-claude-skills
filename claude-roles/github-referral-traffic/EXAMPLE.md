# Example run: Referral Traffic

A recorded run of `/github-referral-traffic` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We just wrapped a six-week stretch of posts for Lattice. Where does our repo traffic come from, and which channel is worth more effort? Give me a referral report.

## The result

# Referral traffic report: Lattice (based on sample data)

Date: 2026-12-29. All Lattice numbers come from `sample-metrics.csv`, which is FICTIONAL. Repo github.com/lattice-sample/lattice does not exist, so nothing was pulled from the live Traffic API (not executed).

## What GitHub's traffic data can and cannot tell us (sources opened)
- https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/viewing-traffic-to-a-repository : anyone with push access can see traffic: full clones (not fetches), visitors from the past 14 days, referring sites and popular content. Referring sites exclude search engines and GitHub itself. Clones and visitor counts update hourly; referrers and popular content update daily. Times are UTC.
- https://docs.github.com/en/rest/metrics/traffic : "top referral sources" and "top referral paths" return the top 10 over the last 14 days; views and clones give daily or weekly breakdowns for 14 days. The fine-grained token needs "Administration" repository permission (read).
- Mismatch flagged: the sample lists `google` as top referrer in 4 of 6 weeks. The docs say search engines are excluded from referring sites, so a real export would not show google there. Treat the google rows as "organic or unclassified, source label unverified" until checked against a real export.

## Referrer table (weekly top referrer only; per-referrer rows beyond the top one: not provided)
| Week start | Top referrer | Referrer visits | Unique visitors (all sources) | Total views | Referrer share of views | Attributed signups (all sources) |
|---|---|---|---|---|---|---|
| 2026-10-26 | google | 380 | 640 | 2100 | 18.1% | 22 |
| 2026-11-02 | news.ycombinator.com | 510 | 702 | 2350 | 21.7% | 31 |
| 2026-11-09 | google | 360 | 660 | 2200 | 16.4% | 25 |
| 2026-11-16 | reddit.com | 420 | 760 | 2600 | 16.2% | 34 |
| 2026-11-23 | google | 390 | 700 | 2400 | 16.3% | 28 |
| 2026-11-30 | google | 400 | 715 | 2450 | 16.3% | 30 |

Unique visitors per referrer: not provided (the file has one visits column for the referrer and uniques only for all sources). Formula: share = referrer visits / total views x 100.

Totals over the 6 weeks: views 14,100; unique visitors (weekly sum, not de-duplicated across weeks) 4,177; signups 170; top-referrer visits 2,460.

## Channel ranking
Volume across the six weeks, top-referrer rows only: google 1,530 visits (4 weeks), news.ycombinator.com 510 (1 week), reddit.com 420 (1 week). Volume per week where it was top: HN 510, Reddit 420, google 360-400. HN and Reddit weeks beat every google week.

Quality: per-channel signups were not provided, so channel quality is INCOMPLETE. Only a week-level proxy exists: signups per 100 unique visitors = signups / unique visitors x 100.
- google weeks (4): (22+25+28+30) / (640+660+700+715) = 105 / 2715 = 3.87
- HN week: 31 / 702 = 4.42
- Reddit week: 34 / 760 = 4.47
This is correlation at week level (signups come from all sources that week). It does not show that HN or Reddit visitors convert better. High-quality but low-volume channel: cannot be determined from this data.

## Campaign matches
No campaign calendar was provided (asked: none supplied). Matches therefore rely only on what the data names:
- Week of 2026-11-02: HN is the top referrer at 510 visits, the highest in the file, and stars rose by 32 that week, the largest weekly gain (1,790 to 1,822, based on sample data). Post or Show HN that caused it: no match found (no calendar, no link).
- Week of 2026-11-16: Reddit is the top referrer at 420 visits; signups peak at 34 and unique visitors peak at 760. Specific thread: no match found.
- No match found for any google week.

## Top content
Not provided. The sample has no popular-content paths. To answer "what did people view after arriving", export `GET /repos/{owner}/{repo}/traffic/popular/paths` (top 10, 14 days) and record README, docs, examples and release paths with views and uniques.

## Experiments (hypothesis and metric)
1. Hypothesis: the HN and Reddit weeks lifted signups per 100 unique visitors (4.42 and 4.47 vs 3.87 for google weeks). Test: add UTM parameters to the link in the next HN or Reddit post and compare signups per 100 visits per channel. Metric: UTM-attributed signups / referrer visits x 100.
2. Hypothesis: the 1.0 launch in six weeks (from the brief) will repeat the HN lift (510 visits) if announced with the shadow run demo. Metric: referrer visits and stars added that week vs the 4-week average of 22.5 stars (see star tracker).
3. Hypothesis: the README is the main landing page and a quickstart link in its first screen raises clones per 100 unique visitors above the current 13.6 (97/715 in the latest week). Metric: unique cloners / unique visitors x 100, weekly.

## Export routine
GitHub keeps only 14 days, so export at least weekly. Script outline (not executed, no live repo): a weekly cron calls `GET /repos/{owner}/{repo}/traffic/popular/referrers`, `/traffic/popular/paths`, `/traffic/views` and `/traffic/clones`, appends the JSON with the fetch date to `metrics/traffic-raw/`. Read the token from an environment variable `GH_TRAFFIC_TOKEN` (fine-grained, Administration read); never write it into the script or repo.

## Not done
Live API pull; per-channel attribution; popular paths; campaign calendar. All are listed above as "not provided" or "not executed".
