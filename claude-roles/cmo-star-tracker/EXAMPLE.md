# Example run: Star Tracker

A recorded run of `/cmo-star-tracker` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Set up a GitHub star tracker for Lattice. Tell us what drove the star spikes this quarter and whether stars are turning into signups. We are three people, so keep it light.

## The result

# Star tracker for Lattice (2026-12-29)

Part A is Lattice and is based on sample data (FICTIONAL): the repo `lattice-sample/lattice` does not exist, so nothing was read from GitHub for it. Part B is a stand-in: the real public repo `ariga/atlas`, used only to show the public-API method working. Atlas numbers are not Lattice numbers and must not be read as a benchmark for it.

## 1. Method and data limits

| Item | Lattice (sample) | Stand-in: Atlas (real, labelled) |
|---|---|---|
| Star history method | the maintainer's weekly export `lattice-star-export.csv` (FICTIONAL, pasted). The real path for the team, once the repo is real: `gh api repos/lattice-sample/lattice/stargazers/history` | `GET https://api.github.com/repos/ariga/atlas/stargazers/history?per_page=15`, run 2026-12-29 with `gh api`. Documented at https://docs.github.com/en/rest/activity/starring ("Get repository star history": stars grouped by calendar week, newest first). Current total from `GET /repos/ariga/atlas/stargazers/count` = 8,887 |
| Window | weeks ending 2026-09-27 to 2026-12-27 (13 weekly gains) | weeks starting 2026-09-27 to 2026-12-27 (14 rows; the first row holds 6 stars from 09-27 to 09-29, before the 2026-09-30 cutoff; the last row is partial because today is 12-29) |
| Not usable | repo not readable | per-user stargazers listing with timestamps: returned 404 (tested on ariga/atlas pages 1, 40, 80, 88, 89 and on pressly/goose); GraphQL `stargazers` returned totalCount 0. The docs page says that listing is now limited to admins and collaborators |
| Rate limits | n/a | calls made with the logged-in `gh` CLI (read-only), a few dozen requests; the unauthenticated limit of 60 an hour was already used up in this session |

Data limits: weekly boundaries from GitHub "are not guaranteed to align with UTC". Totals for Atlas were derived backwards from the 8,887 current count by subtracting weekly gains, so unstars are not reflected and older totals can be off by a few. Months for Lattice are approximated by week-ending date.

## 2. Star table

### Lattice (sample export)

| Week ending | New stars | Total stars | Source |
|---|---|---|---|
| 2026-09-27 | n/a | 1,310 | export |
| 2026-10-04 | 21 | 1,331 | export (gain computed) |
| 2026-10-11 | 24 | 1,355 | export |
| 2026-10-18 | 66 | 1,421 | export |
| 2026-10-25 | 118 | 1,539 | export |
| 2026-11-01 | 43 | 1,582 | export |
| 2026-11-08 | 27 | 1,609 | export |
| 2026-11-15 | 25 | 1,634 | export |
| 2026-11-22 | 71 | 1,705 | export |
| 2026-11-29 | 30 | 1,735 | export |
| 2026-12-06 | 32 | 1,767 | export |
| 2026-12-13 | 84 | 1,851 | export |
| 2026-12-20 | 28 | 1,879 | export |
| 2026-12-27 | 21 | 1,900 | export (matches the 1,900 in the brief) |

13 weeks: 590 new stars, median week 30. Month totals by week-ending date: October 229, November 196, December 165.

### Stand-in: Atlas (real, GitHub star history endpoint)

| Week starting (Sunday) | New stars | Total at end of week (derived) |
|---|---|---|
| 2026-09-27 | 12 | 8,726 |
| 2026-10-04 | 13 | 8,739 |
| 2026-10-11 | 19 | 8,758 |
| 2026-10-18 | 16 | 8,774 |
| 2026-10-25 | 10 | 8,784 |
| 2026-11-01 | 7 | 8,791 |
| 2026-11-08 | 17 | 8,808 |
| 2026-11-15 | 19 | 8,827 |
| 2026-11-22 | 16 | 8,843 |
| 2026-11-29 | 15 | 8,858 |
| 2026-12-06 | 9 | 8,867 |
| 2026-12-13 | 9 | 8,876 |
| 2026-12-20 | 8 | 8,884 |
| 2026-12-27 (partial) | 3 | 8,887 |

14 rows total 173 stars; 167 of them are on or after 2026-09-30. Median week 12.5 (14 values).

## 3. Spike analysis with URLs

### Lattice (sample). Rule used: a spike is "mapped" only if a dated source was opened. The Lattice calendar has no URLs (fictional), so every cause is "cause unknown" with the calendar as a hypothesis.

| Rank | Week ending | New stars | Source opened | Cause |
|---|---|---|---|---|
| 1 | 2026-10-25 | 118 | none (no URL) | cause unknown, calendar suggests the 2026-10-21 design partner tweet thread, with a possible after-effect of the 2026-10-14 conference talk (the week before was also elevated at 66) |
| 2 | 2026-12-13 | 84 | none | cause unknown, calendar suggests the 2026-12-08 "Show HN" post by a user |
| 3 | 2026-11-22 | 71 | none | cause unknown, calendar suggests the 2026-11-17 Postgres newsletter share |

Releases against the median of 30: 0.9.2 on 2026-11-03 (week gain 27), 0.9.3 on 2026-12-02 (32), 0.9.4 on 2026-12-15 (28). Releases did not move the count.

### Stand-in: Atlas. Sources opened: releases list https://github.com/ariga/atlas/releases (via API: one release in the window), https://github.com/ariga/atlas/releases/tag/v1.4.0 (published 2026-11-17), blog index https://atlasgo.io/blog, post https://atlasgo.io/blog/2026/11/17/atlas-v1-4

| Rank | Week starting | New stars | Source | Cause |
|---|---|---|---|---|
| 1 (tie) | 2026-11-15 | 19 | v1.4.0 release page and blog post, both dated 2026-11-17, and a post dated 2026-11-19 is listed in the blog index (not opened) | mapped by date: release and posts fall in this week. Caution: the daily counts were flat (3,3,2,2,3,3,3), so the release day itself did not stand out. Correlation, not proof |
| 1 (tie) | 2026-10-11 | 19 | blog index shows no post and no release in 10-11 to 10-17 (nearest post 2026-10-08) | cause unknown |
| 3 | 2026-11-08 | 17 | blog index lists a post dated 2026-11-12 (not opened) but the peak day was 2026-11-11 (5 stars), the day before it | cause unknown |

## 4. Referrers

- Lattice: not available. No traffic export was supplied. The maintainers can get it: views, clones and top referral paths need write access and cover only the last 14 days (https://docs.github.com/en/rest/metrics/traffic), so it must be copied weekly.
- Atlas (stand-in): not available. `GET /repos/ariga/atlas/traffic/views` returned 403 "Must have push access to repository".
- Closest sample signal for Lattice, not a referrer: the signup source column in `signup-to-paid-teams.csv` (12 teams): docs 4, newsletter 3, github 2, conference 2, reddit 1. Paid: docs 2, newsletter 2, github 1, conference 1, reddit 0. Sample too small to rank sources.

## 5. Stars versus adoption

### Lattice (sample: monthly-funnel.csv plus the star export)

| Month | New stars | Docs visits | Signups | New stars per 100 docs visits | Signups per 100 new stars |
|---|---|---|---|---|---|
| 2026-10 | 229 | 5,000 | 290 | 229 / 5,000 x 100 = 4.58 | 290 / 229 x 100 = 126.6 |
| 2026-11 | 196 | 5,200 | 310 | 196 / 5,200 x 100 = 3.77 | 310 / 196 x 100 = 158.2 |
| 2026-12 | 165 | 5,100 | 300 | 165 / 5,100 x 100 = 3.24 | 300 / 165 x 100 = 181.8 |

Reading: signups are 1.3 to 1.8 times the new stars in the same month, so most signups do not come with a star. Docs visits are flat (5,000 to 5,200) while stars per 100 visits fall. Paying teams (5, 6, 6) are a cumulative count, so a ratio of paying teams to monthly new stars would mix periods: not comparable, skipped. Months are approximated from weeks.

### Stand-in: Atlas (real)

| Ratio | Formula and inputs | Result |
|---|---|---|
| New stars per 1,000 npm downloads, same 4 weeks (2026-11-29 to 2026-12-26) | 41 new stars (15+9+9+8) / 148,213 downloads of `@ariga/atlas` (https://api.npmjs.org/downloads/point/2026-11-29:2026-12-26/@ariga/atlas) x 1,000 | 0.28 |
| Forks per 100 stars, both cumulative on 2026-12-29 | 388 forks / 8,887 stars x 100 (https://api.github.com/repos/ariga/atlas) | 4.37 |
| Docker Hub pulls per star, both cumulative | 7,553,129 pulls (https://hub.docker.com/v2/repositories/arigaio/atlas) / 8,887 x 1 | 849.9 (inflated by CI re-pulls) |
| npm 30-day downloads per lifetime star | 151,539 (last 30 days) vs 8,887 lifetime stars | not comparable (mixed periods), skipped |
| Stars per 100 docs visits, signups per 100 stars | no docs or signup data for Atlas | not available |

npm downloads include automated and CI installs, so they are an upper bound on people.

## 6. Quality signals

| Signal | Lattice | Atlas, 2026-09-30 to 2026-12-29 (real) |
|---|---|---|
| Forks created | not available (repo not readable) | 22 (https://api.github.com/repos/ariga/atlas/forks, 395 listed, created_at filtered) |
| Issues opened by non-maintainers | not available | 38 issues created; `author_association`: 36 NONE, 2 CONTRIBUTOR (search API) |
| Pull requests from outside contributors | not available | 18 PRs created, all with association CONTRIBUTOR from 4 accounts; 18 PRs merged in the window. Atlas's README says it does not accept public pull requests (https://raw.githubusercontent.com/ariga/atlas/master/README.md), so these are probably not outside contributions: not verified |
| Releases in the period | 3 (0.9.2, 0.9.3, 0.9.4) from the founder's calendar, not verified | 1 (v1.4.0 on 2026-11-17) |

## 7. Findings and actions

Findings
1. Lattice gained 590 stars in 13 weeks, but 3 weeks (+118, +84, +71 = 273) gave 46% of them. By the calendar these are audience events (a tweet thread, a Show HN by a user, a newsletter share), not releases: release weeks were 27, 32 and 28 against a median of 30. Causes are unverified because no source URL exists.
2. Stars are not the funnel: 127 to 182 signups per 100 new stars, and in the sample 2 of 12 signing teams had source "github". Stars per 100 docs visits are falling (4.58 to 3.24).
3. The stand-in shows the method: the weekly history endpoint works for any public repo, the per-user list does not, and traffic data is closed to non-maintainers. On Atlas the top weeks are 17 to 19 stars and only one maps to a dated source, so most spikes stay "cause unknown" without a calendar with URLs.

Actions
1. Replace the manual export with `gh api repos/lattice-sample/lattice/stargazers/history` every Monday, and record a URL for each event (post, thread, newsletter issue, Show HN) on the day it goes live, so spikes can be mapped next quarter.
2. Treat Lattice 1.0 as an audience event, not only a release: baseline is a median of 30 new stars a week; compare the launch week against it.
3. Put stars next to activation: report signups per 100 new stars monthly, tag the README docs link with a `source=github` parameter, and copy the GitHub traffic referrers weekly (the maintainers have the access; the API keeps only 14 days).

Do not buy stars, trade stars or reward starring; none of this plan needs it.

## 8. Weekly routine (15 minutes, Monday, same sources)

1. Run the star history call and the count call; paste the previous week's gain and the total into the star table.
2. Add last week's events with URLs to the event list.
3. Copy the traffic views and referrers (14 day window) into the referrer log.
4. Paste docs visits, signups, activations and downloads for the period.
5. Recompute the ratios with the same formulas; skip any ratio that mixes periods.
6. Flag any week above 2 times the median and try to map it to an opened source; otherwise write "cause unknown".

Sources opened: https://docs.github.com/en/rest/activity/starring , https://docs.github.com/en/rest/metrics/traffic , https://api.github.com/repos/ariga/atlas (and `/stargazers/history`, `/stargazers/count`, `/releases`, `/forks`, `/traffic/views`, search API for issues and PRs), https://github.com/ariga/atlas/releases/tag/v1.4.0 , https://atlasgo.io/blog , https://atlasgo.io/blog/2026/11/17/atlas-v1-4 , https://hub.docker.com/v2/repositories/arigaio/atlas , https://api.npmjs.org/downloads/point/2026-11-29:2026-12-26/@ariga/atlas , https://raw.githubusercontent.com/ariga/atlas/master/README.md
