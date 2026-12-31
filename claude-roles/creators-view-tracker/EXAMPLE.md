# Example run: View Tracker

A recorded run of `/creators-view-tracker` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Update the campaign dashboard: how are the sponsored videos doing against the creators' normal views?

## The result

# View tracker, 2026-12-28

Part A uses real public YouTube pages as stand-ins (these videos are not sponsored placements). Part B is FICTIONAL sample data.

## A. Tracker table (real stand-in pages, observed 2026-12-28)
| Creator (channel) | Format | URL | Published | Baseline median | Day 1 | Day 7 | Day 14 | Day 30 | Day 90 |
|---|---|---|---|---|---|---|---|---|---|
| LearnITGuide Tutorials | long video, 7:56 | https://www.youtube.com/watch?v=sR2inxAhJhY | 2026-07-23 | 381 (median of 15 latest uploads in the public feed, see note) | not observed | not observed | not observed | not observed | not observed |
| Devoxx | conference talk, 51:53 | https://www.youtube.com/watch?v=Ro-zZPkizas | 2025-10-08 | baseline not available: channel feed id not found and the channel page needs a login/consent, so no uploads list could be read | not observed | not observed | not observed | not observed | not observed |

Off-checkpoint observations (not backfilled into any column):
| Video | Public views | Date observed | Age in days | Likes | Comments |
|---|---|---|---|---|---|
| sR2inxAhJhY | 1.3K (rounded by the page) | 2026-12-28 | 158 | not observed | not observed |
| Ro-zZPkizas | 830 | 2026-12-28 | 446 | not observed | not observed |

Ages are 158 and 446 days, both beyond the day 90 checkpoint by more than 2 days, so no checkpoint column is filled.

Baseline note for LearnITGuide: the feed lists 15 uploads (2026-11-08 to 2026-12-28) with views 91, 180, 207, 208, 222, 303, 352, 381, 433, 446, 450, 618, 663, 722, 1,269. Median 381. Weaknesses: shorts and long videos appear mixed and cannot be separated from the feed, and these videos are 0 to 50 days old while the tracked video is 158 days old. Low confidence.

## B. Ratios to baseline (guidance thresholds: below 0.7 under-performing, 0.7 to 1.3 on par, above 1.3 above par)
- sR2inxAhJhY: 1,300 / 381 = 3.41, indicative only (off-checkpoint, age 158 days vs younger baseline videos). Reads as above par, but not a like-for-like comparison.
- Ro-zZPkizas: ratio not computed, baseline not available.

## C. Creator-supplied metrics (self-reported)
None supplied for the real stand-ins. Sample only (FICTIONAL, self-reported): @dbweekly_dev claims a 44 percent open rate on 18,000 subscribers, about 7,920 opens (estimate from self-reported rate). Not verified by a screenshot.

## D. Comment themes
Top 20 comments: not observed. The read tool returned views, description and transcript only. No themes are logged rather than invented.

## E. Practice block: FICTIONAL sample placements (no URLs exist)
| Creator | Format | Published | Baseline median (sample last 10) | Day 30 views | Ratio | Status |
|---|---|---|---|---|---|---|
| @pipelinepete | dedicated video | 2026-11-08 | 9,500 | 13,500 | 1.42 | above par |
| @gophercode | integration 60s | 2026-11-20 | 3,500 | 4,100 | 1.17 | on par |
| @dbweekly_dev | newsletter | 2026-11-14 | not applicable (not a view metric) | 18,000 sent, 260 link clicks | not computed | n/a |

URL: none, fictional. Medians: sorted sample values 7,8,8,9,9,10,11,12,14,31 (k) give 9.5k; 2,2,3,3,3,4,4,4,5,6 (k) give 3.5k. The 30 day figures are given by the sample, observation date and age are not recorded in the source. Shorts were not compared with long videos.

## F. Link to signup credit (sample numbers)
From the campaign table: @pipelinepete 410 link clicks, 38 UTM signups, 6 code signups; @dbweekly_dev 260 clicks, 31 signups; @gophercode 70 clicks, 4 signups. Trace results in the signup credit file for the campaign.

## G. Narrative and next checks
Sample: @pipelinepete is above par; a likely reason is a tutorial topic that matches searches, but that is a guess (not verified). @gophercode is on par. The newsletter has no view baseline. Real stand-ins: LearnITGuide looks above its recent baseline but the comparison is biased by age; Devoxx has no baseline.
Next checks: @pipelinepete day 90 on 2027-02-06; @dbweekly_dev day 90 on 2027-02-12; @gophercode day 90 on 2027-02-18; sR2inxAhJhY monthly re-read on 2027-01-28; Ro-zZPkizas on 2027-01-28 after getting a baseline.
