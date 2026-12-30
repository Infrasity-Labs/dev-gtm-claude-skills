# Example run: Signup Spike

A recorded run of `/launch-signup-spike` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Why did signups spike after the Lattice 1.0 launch? Break down the launch signups and tell me whether the spike stuck.

## The result

# Lattice 1.0 signup spike analysis (based on sample data, FICTIONAL)

File: recap/signup-spike-2026-12-29.md. Source: `launch-week-signups.csv` (14 rows, 2027-03-08 to 2027-03-14), computed in Python. The data is daily, not hourly, so everything below is at day level.

## Timeline of events
| Date | Event (from the notes column and the rows) | Go-live time and time zone |
|---|---|---|
| 2027-03-08, 03-09 | Normal Monday and Tuesday, baseline days | n/a |
| 2027-03-10 (Wed) | Product Hunt launch, Show HN (front page for about 5 hours, reported in notes), Twitter launch thread, LinkedIn founder post, direct traffic | time and time zone not provided (only dates were logged) |
| 2027-03-11 (Thu) | Residual traffic from Product Hunt, Hacker News, Twitter, direct; no LinkedIn row | not applicable, no new event logged |
| 2027-03-12 (Fri) | Newsletter mention by a creator (notes); no URL provided | time and time zone not provided |
| 2027-03-13, 03-14 | Weekend days, no events logged | n/a |

## Spike table and decay
Baseline (2 pre-launch days, a weak baseline): (44 + 41) / 2 = 42.5 signups per day. Band for "back to normal": 0.75 x 42.5 = 31.9 to 1.25 x 42.5 = 53.1.

| Date | Signups | Multiple of baseline | Extra vs baseline | Within band? | Bar (1 # = 20 signups) |
|---|---|---|---|---|---|
| 03-08 | 44 | 1.04x | +1.5 | yes | ## |
| 03-09 | 41 | 0.96x | -1.5 | yes | ## |
| 03-10 | 545 | 12.82x | +502.5 | no | ########################### |
| 03-11 | 163 | 3.84x | +120.5 | no | ######## |
| 03-12 | 60 | 1.41x | +17.5 | no | ### |
| 03-13 | 47 | 1.11x | +4.5 | yes | ## |
| 03-14 | 38 | 0.89x | -4.5 | yes | ## |

- Peak: 2027-03-10, 545 / 42.5 = 12.82x baseline. Time to peak: the peak day is the launch day itself (hour of peak not available).
- Total extra signups over the 5 days from launch: 502.5 + 120.5 + 17.5 + 4.5 - 4.5 = 640.5 (equivalently 938 - 297.5 over the full 7 days, since the two pre-launch days net to zero: 1.5 - 1.5).
- Decay: day 2 held at 3.84x; day 3 at 1.41x (still above the 1.25x band); first day inside the band is 2027-03-13 (47 signups, 1.11x), 3 days after launch. 2027-03-14 (a Sunday) was 38, 0.89x, still in band. The spike did not leave a higher floor in this data: days 4 and 5 are at baseline, not above it. The data ends on 03-14, so a second-week trend cannot be assessed.

## Attribution table with unattributed share
Window: launch day to end of data (03-10 to 03-14), 853 signups. There is no UTM or referrer column; the `source` is a team-assigned label.

| Label | Signups in window | Share of 853 |
|---|---|---|
| hackernews | 330 | 38.7% |
| producthunt | 230 | 27.0% |
| twitter | 49 | 5.7% |
| linkedin | 12 | 1.4% |
| Named channels subtotal | 621 | 72.8% |
| direct (cannot be tied to a channel) | 87 | 10.2% |
| untagged organic (rows labelled baseline, 03-12 to 03-14) | 145 | 17.0% |
| Unattributed subtotal | 232 | 27.2% |

Check: 621 + 232 = 853. Extra signups are 640.5 of the 853. If the expected baseline signups for the window (42.5 x 5 = 212.5) sit in the unattributed rows, then at most 621 of the 640.5 extra (97.0 percent) come from named channels and 19.5 (3.0 percent) are unattributed; this rests on an assumption and the labels overlap (a Hacker News reader may be logged as direct), so treat the named-channel share as an upper bound. I did not assign the 232 unattributed signups to any channel.

## Activation by source
Baseline signup to activated: 12 / 85 = 14.1 percent (95 percent Wilson interval 8.3 to 23.1 percent, n = 85). Intervals computed in code.

| Source | Signups | Activated | Per 100 signups | 95% interval | Verdict vs baseline 14.1 |
|---|---|---|---|---|---|
| direct | 87 | 13 | 14.9 | 8.9 to 23.9 | in line |
| untagged organic (post-launch) | 145 | 21 | 14.5 | 9.7 to 21.1 | in line |
| twitter | 49 | 6 | 12.2 | 5.7 to 24.2 | not distinguishable (small sample) |
| hackernews | 330 | 39 | 11.8 | 8.8 to 15.7 | lower point estimate, interval overlaps baseline |
| producthunt | 230 | 27 | 11.7 | 8.2 to 16.5 | lower point estimate, interval overlaps baseline |
| linkedin | 12 | 1 | 8.3 | 1.5 to 35.4 | not interpretable, 12 signups (under 30) |

Rank by total activated: hackernews 39, producthunt 27, untagged organic 21, direct 13, twitter 6, linkedin 1. Rank by rate: direct, untagged organic, twitter, hackernews, producthunt, linkedin. The two big launch channels have a rate about 2.3 points under baseline, but with these samples that is not established. Paying teams total 4 (1 each from Product Hunt, Hacker News, direct, untagged organic), too few to rank anything.

## Anomaly checks
Record-level checks (duplicate emails, disposable domains, one IP range or country, signups with no page view before): not run, no signup records were provided. Aggregate checks that were run on the 14 rows:
- Duplicate date and source rows: 0.
- Rows where activated is above signups: 0. Rows where signups are above visits: 0.
- Visit to signup rate by row ranges 3.68 percent to 6.23 percent (mean 5.32, standard deviation 0.72). Rows more than 2 standard deviations from the mean: 1 (hackernews 2027-03-11, 3.68 percent, on the low side). No row has an unusually high rate, which a bot burst would more likely produce.
- Conclusion: nothing in the aggregate data points to fake traffic; this is not proof of the opposite, since the record-level checks were not possible. No personal data was used or is published here.

## After-effects
- Second week trend: not available, data ends 2027-03-14.
- Secondary bump: 2027-03-12 had 60 signups (1.41x), above 03-13 (47) and 03-14 (38), consistent with the creator newsletter mention noted that day, but the mention has no URL in the data, and the same day is also simply day 3 of decay. Not verified.
- Support or infrastructure impact at the peak: none provided. Feedback log (sample): 31 people reported the 25 minute quickstart, which relates to activation, not to load.

## Interpretations and data needed
1. Event-driven burst: two launch posts on one day (Product Hunt and Show HN) produced 560 of the 708 signups on the two launch days (190 + 40 + 260 + 70 = 560). Evidence: the 12.82x peak and fast decay to baseline within 3 days. Needs: hourly signups and referrer per hour to tie the shape to the HN front page hours.
2. Curiosity traffic with weaker intent: launch-channel signups activated at 11.7 to 11.8 percent against 14.1 percent baseline. Evidence is weak (intervals overlap). Needs: more weeks of activation data and a per-source baseline.
3. Partly bot or low quality traffic: not supported by the aggregate checks (no high-rate outlier), but not ruled out. Needs: signup records for duplicate, disposable domain and IP range checks.
