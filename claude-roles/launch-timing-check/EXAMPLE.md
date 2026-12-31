# Example run: Timing Check

A recorded run of `/launch-timing-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We plan to post our Lattice Show HN around mid February 2027 (Lattice 1.0 is about six weeks away). Run a timing check: when should we post, is anything going to collide, and are we go or hold? We are in India but the team will work US hours that day.

## The result

# HN timing check for the Lattice Show HN (hacker-news/timing-check-2026-12-29.md)

Run: 2026-12-28 20:21 UTC (2026-12-29 01:51 IST). Product FICTIONAL (Lattice sample). Target: mid February 2027, six weeks out, so this run is a snapshot for planning, not a forecast. Verdict today: HOLD (nothing can be launched yet; see section 6). Re-run the day before and one hour before posting.

## 1. Observations (what was seen, when, URL)
| Page | URL | Fetched (UTC / IST) | What was seen |
|---|---|---|---|
| Front page | https://news.ycombinator.com/ | 2026-12-28 20:21:08 / 2026-12-29 01:51 | 30 items. 1 Show HN on the front page, at rank 18, 38 points, 5 hours old, 6 comments. Top ranks were non-product stories (a 3D web demo, a package-registry security breach, OpenSSH 10.7 release). No database or migration tool story on the front page. |
| Show page | https://news.ycombinator.com/show | 2026-12-28 20:21:10 / 2026-12-29 01:51 | 30 items; 6 have 50 or more points; the highest has 498. Rank 1 was the same 38-point post as above. Posts that cleared the threshold sit next to ones with 4 to 9 points that are 5 to 9 hours old. |
| Newest Show HN | https://news.ycombinator.com/shownew | 2026-12-28 20:21:11 / 2026-12-29 01:51 | 30 items spanning about 4 hours (newest 0 minutes, oldest 4 hours old); nearly all had 1 to 4 points and 0 comments. |
| New page (all) | https://news.ycombinator.com/newest | 2026-12-28 20:22:23 / 2026-12-29 01:52 | 30 items spanning about 26 minutes; 6 of the 30 were Show HN (20 percent). |

An earlier read of the same pages at roughly 19:50 to 20:00 UTC gave the same picture. Caveat: this is Monday afternoon in the US during Christmas to New Year week, so volume is probably unrepresentative of mid February (inference, not measured).

## 2. Evidence from analyses (opened 2026-12-28)
| Source | Date | Sample | Finding | Strength |
|---|---|---|---|---|
| https://syften.com/blog/best-time-to-post-on-hacker-news/ (vendor of an HN monitoring product) | published 2026-10-23, updated 2026-12-28 | 216,816 submissions, 2026-03-04 to 2026-10-08, metric: average replies | Best hour overall 15:00-16:00 UTC; best day Sunday. For Show HN, best hour 00:00-01:00 UTC (4.27 replies) with afternoon UTC hours close (16:00-17:00: 3.82); Show HN average replies by day: Thu 3.41, Sun 3.40, Mon 3.26, Fri 2.84, Sat 2.86, Wed 2.69, Tue 2.66. The author says the gap is under half a reply and that 62.3 percent of Show HN got no replies | weak: replies, not rank, and small effect sizes |
| https://codetrendy.com/blog/show-hn-data-study (listing site) | published 2026-10-31 | 46,138 Show HN posts, Oct 2025 to Sep 2026, metric: share reaching 100 points | 15:00-18:00 UTC reached 100 points 2.2 percent of the time vs 0.8 percent for 06:00-09:00 UTC; by UTC weekday Sun 2.0, Mon 1.9, Sat 1.8, Tue 1.6, Thu 1.6, Fri 1.5, Wed 1.4 percent; median score 2; 62 percent had no comments. The author calls the weekday gap "a hint" (about 100 posts for the extremes) | weak to moderate: large sample, but correlation, and the author says so |
| https://chanind.github.io/2019/05/07/best-time-to-submit-to-hacker-news.html (personal blog) | 2019-05-07 | all HN stories 2018 to 2019 (not Show HN), metric: share with 50+ points | Sunday 06:00 UTC about 2.5 times as likely to reach 50 points as Wednesday 09:00 UTC; says it contradicts an older article and that low-activity slots get less traffic | weak and old |

Do they agree? Partly. Two 2026 studies point at 15:00 to 18:00 UTC; two of the three favour Sunday and one shows Thursday as good for Show HN; the Show HN best hour for replies (00:00 UTC) differs from the best hour for score. The effect is small compared with the median outcome (2 points). Evidence is weak and not causal; Hacker News also says rank uses "other factors" beyond points and time (https://news.ycombinator.com/newsfaq.html, opened this run).

## 3. Calendar conflicts for the candidate days
Candidate weekdays in mid February 2027: Tue 16, Wed 17, Thu 18 (Mon 15 is a US holiday).
- Sun 14 Feb: Super Bowl LXI and Valentine's Day (https://www.timeanddate.com/holidays/us/2027 and https://en.wikipedia.org/wiki/Super_Bowl_LXI, opened).
- Mon 15 Feb: Presidents' Day, a US federal holiday (same timeanddate page). Tue 16 is the first workday after a long US weekend.
- Lunar New Year Sat 6 Feb (earlier; no direct conflict). Ramadan expected to begin about Mon 8 Feb (tentative on the same page).
- Daylight saving in the US starts Sun 14 Mar, so 15:00 UTC is 10:00 Eastern and 07:00 Pacific in February (calculated; 20:30 IST).
- FOSDEM is 30 and 31 January 2027 in Brussels (https://fosdem.org/2027/), two weeks before; not a conflict.
- The HN banner (read on the pages above) says applications for the YC Spring 2027 batch close February 22, so founder traffic may be higher around then (inference).
- Not verified: public holidays in individual European countries for 16 to 18 Feb; vendor conferences and big vendor announcements for that week; whether a competing database tool launches that week (it can only be checked on the day).

## 4. Recent comparable posts (20 rows; Show HN dev-tool posts, outcomes as of 2026-12-28 so recent ones are still moving)
| # | Item | Posted (UTC) | Day | Points / comments | Note |
|---|---|---|---|---|---|
| 1 | https://news.ycombinator.com/item?id=51022963 | 2026-12-23 13:43 | Wed | 338 / 109 | LLM runtime |
| 2 | https://news.ycombinator.com/item?id=51051890 | 2026-12-25 17:48 | Fri | 98 / 16 | model tooling, Christmas Day |
| 3 | https://news.ycombinator.com/item?id=51090456 | 2026-12-28 17:00 | Mon | 5 / 1 | Go linter, comparative title |
| 4 | https://news.ycombinator.com/item?id=51080730 | 2026-12-28 02:18 | Mon | 6 / 2 | signage binary |
| 5 | https://news.ycombinator.com/item?id=51088681 | 2026-12-28 15:03 | Mon | 4 / 0 | DNS resolver |
| 6 | https://news.ycombinator.com/item?id=51083774 | 2026-12-28 08:18 | Mon | 6 / 0 | compiler patch |
| 7 | https://news.ycombinator.com/item?id=51067065 | 2026-12-26 21:42 | Sat | 5 / 0 | Kafka CLI |
| 8 | https://news.ycombinator.com/item?id=51007829 | 2026-12-22 15:12 | Tue | 5 / 0 | CLI test tool |
| 9 | https://news.ycombinator.com/item?id=50990897 | 2026-12-21 14:15 | Mon | 2 / 0 | webhook audit CLI |
| 10 | https://news.ycombinator.com/item?id=50905194 | 2026-12-15 14:18 | Tue | 5 / 2 | terminal Git client |
| 11 | https://news.ycombinator.com/item?id=51046113 | 2026-12-25 04:24 | Fri | 3 / 5 | database client |
| 12 | https://news.ycombinator.com/item?id=51007512 | 2026-12-22 14:51 | Tue | 2 / 0 | agent memory CLI |
| 13 | https://news.ycombinator.com/item?id=50836493 | 2026-12-10 11:03 | Thu | 2 / 0 | migrations, Python (Flyway-inspired) |
| 14 | https://news.ycombinator.com/item?id=50678252 | 2026-11-28 14:50 | Sat | 2 / 0 | Postgres migration lock analyser |
| 15 | https://news.ycombinator.com/item?id=50063600 | 2026-10-12 21:55 | Mon | 9 / 0 | ClickHouse migrations |
| 16 | https://news.ycombinator.com/item?id=49447202 | 2026-08-26 11:35 | Wed | 6 / 5 | migrations, Python |
| 17 | https://news.ycombinator.com/item?id=46477561 | 2026-01-03 15:12 | Sat | 4 / 2 | migrations, Alembic alternative |
| 18 | https://news.ycombinator.com/item?id=48527301 | 2026-06-14 14:02 | Sun | 3 / 0 | Postgres declarative migrations |
| 19 | https://news.ycombinator.com/item?id=42524493 | 2024-12-27 18:11 | Fri | 47 / 16 | ClickHouse migrations (older) |
| 20 | https://news.ycombinator.com/item?id=44143663 | 2025-05-31 11:59 | Sat | 8 / 0 | Postgres lock analyser (older) |

What this table says: 20 rows, hand-picked from search results, not a random sample, mostly posted over a holiday fortnight. Only 2 of 20 passed 50 points and only 3 passed 10; migration-tool posts (rows 13 to 20) scored 2 to 47 points, mostly under 10. This agrees with the 2-point median in the CodeTrendy study. Two high scorers are not a trend. No conclusion about posting hour can be drawn from it.

## 5. Recommendation
- Window: Thursday 18 February 2027, 15:00 to 16:00 UTC (10:00 to 11:00 Eastern, 07:00 to 08:00 Pacific, 20:30 to 21:30 IST).
- Reason: that hour band is the best or near-best in two 2026 studies (15:00-16:00 UTC best overall in one; 15:00-18:00 UTC best for 100-point share in the other), Thursday is the best weekday for Show HN replies in one study and tied with Sunday, it avoids the Presidents' Day long weekend and Super Bowl on the 14th and 15th, and the team can be at US-hours desks. Effect sizes are small; the choice rests mostly on staffing.
- Risk: weak evidence; a major news day can swamp any slot; the HN banner suggests YC deadline traffic the next week (inference); six hours of the maker's time is needed (availability unknown); IST team members will be working 20:30 to 02:30 local.
- Fallback: Wednesday 17 February, 15:00 to 16:00 UTC. A second fallback if the team prefers a quiet slot: Sunday 21 February, 15:00 UTC, only if the maker is at a desk (evidence for Sunday is mixed).
- Product Hunt: do not run it the same day as the default assumption; three people cannot staff both. Put it on another day (opinion, no evidence found).
- No vote swaps, no multiple accounts, no reposting tricks, no asking anyone to upvote.

## 6. Go or hold checklist (status today)
| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Install command works on a clean machine now | not run | fictional product; repo does not exist |
| 2 | Demo or repo link is up and usable without signup | not run | repo URL is a sample |
| 3 | The site and repo handle load (README, docs, install host) | not run | no load test |
| 4 | Maker is free for six hours after posting | unknown | availability not supplied; ask the founder |
| 5 | Draft checked against the rules | met on paper, with open flags | `launch-show-hn-draft` output lists R1-R10; two founder and engineer placeholders remain |
| 6 | No conflicting launch set | not met | default assumption was Product Hunt the same day; move it |
| 7 | 1.0 and the shadow run feature released and downloadable | not met | six weeks away (sample) |
| 8 | An engineer is on call for architecture questions | unknown | ask |
| 9 | Briefing from `launch-comment-prep` printed or open | met | file exists |

Decision today: HOLD, as expected six weeks out. Do not post before items 1, 2, 4, 6 and 7 are met.

## 7. One-hour re-check (run at 14:00 UTC on the day)
Open https://news.ycombinator.com/ , /shownew and /show again and record the time. Hold or move to the fallback if any of these is true: a database or migration tool is ranked in the top 10 of the front page; a major outage or breach story is absorbing the front page; HN is slow or erroring; the install command fails on a clean machine; the maker is not free for six hours. Otherwise go, post from the maker's personal account, and stay in the thread.
