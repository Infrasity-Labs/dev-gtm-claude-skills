# Example run: Lessons Doc

A recorded run of `/launch-lessons-doc` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Run the launch retro for Lattice 1.0. Write up the lessons learned and what we do differently next time. Team of three, nobody has time for a meeting this week.

## The result

# Lattice 1.0 launch retrospective (blameless; based on sample data, FICTIONAL)

File: recap/lessons-doc-2026-12-29.md. Evidence comes from the sample CSV, the feedback log and the sibling report and spike analysis. Dates are the sample dates (2027). The retro is qualitative where noted: no team notes or chat export existed, and no team member was interviewed.

## One-page summary
- What happened: 938 signups, 119 activated and 4 paying teams in the 7 days, against a baseline that predicts 297.5 signups (extra 640.5). Peak day was 545 signups, 12.82x baseline. Back to normal by day 4 (2027-03-13).
- Biggest wins: Show HN (330 signups) and Product Hunt (230) carried the launch day; the site converted about 5.4 percent of launch-day visits, close to the 5.8 percent baseline.
- Biggest gaps: no targets, no UTM tracking (27.2 percent of window signups unattributed), 31 people hit the 25 minute quickstart, and 10 threads and one creator went unanswered.
- Decisions to change: gate the launch date on the quickstart fix, tag every link, write targets before launch, and assign a reply rota.
- Still unknown: whether launch signups retain, whether channel activation rates truly differ (intervals overlap), what each channel was worth in revenue (4 teams), and cost (hours and spend not recorded).

## Timeline
| When | Entry | Tag | Source |
|---|---|---|---|
| About 2027-01-27 (six weeks before) | Launch date and channel list chosen | recalled | user statement and `product-brief.md` ("in six weeks"); no document of the decision |
| 2027-03-08, 03-09 | Baseline days: 44 and 41 signups | observed | CSV rows |
| 2027-03-10 | Product Hunt, Show HN, Twitter thread, LinkedIn post, direct email; 545 signups, 10,150 visits | observed | CSV rows |
| 2027-03-10 | Show HN on the front page for about 5 hours | reported | CSV notes column (no screenshot or URL) |
| 2027-03-11 | 163 signups; 2 paying teams recorded | observed | CSV rows |
| 2027-03-12 | Newsletter mention by a creator; 60 signups | reported | CSV notes column (no URL) |
| 2027-03-10 to 03-14 | 5 issue themes tallied by hand (31, 14, 9, 6, 4 people) | reported | `launch-feedback-log.md` |
| Launch week | Gophers Slack and Discord posts | recalled | user plan; no data recorded |
| Incidents | None recorded; none can be ruled out | not known | no notes |

## Plan versus actual by channel
No numeric targets existed ("target not set"), so the gap is actual versus the baseline of 42.5 signups per day over 2 days.

| Channel | Planned | Actual (7 days) | Gap | Cause |
|---|---|---|---|---|
| Product Hunt | listing on launch day | 230 signups, 27 activated, 5.90% visit to signup | no target, gap not measurable; highest launch conversion | no target written; conversion likely helped by a matching landing page (not verified) |
| Show HN | post on launch day | 330 signups, 39 activated, 4.65% visit to signup; day 2 fell to 70 signups (3.68%) | no target; largest volume, lowest conversion of the big channels | broad technical audience, quickstart friction (31 reports); partly assumption |
| Twitter thread | one thread | 49 signups from 900 visits, 6 activated | no target | small reach; no data on impressions was collected |
| LinkedIn founder post | one post | 12 signups from 310 visits (3.87%), 1 activated | no target; weakest channel by volume and rate | channel chosen for reach, not buyer audience; hypothesis, not tested |
| Direct (design partners email) | emails | 87 signups, 13 activated (14.9%), 1 paying | no target; best activation rate | warm audience; small sample |
| Creator newsletter | pitch | one mention noted 2027-03-12, 60 signups that day (1.41x) | no URL, no tracking | no tagged link, so effect cannot be separated from day 3 of decay |
| Gophers Slack and Discord | posts | no data | not measurable | no tracking; no decision recorded on whether it was done |

## Decisions review
| Decision | Known at the time | Judgement |
|---|---|---|
| Launch date set six weeks ahead | Quickstart took 25 minutes to a first run (brief); 11 design partners | Reasonable date, but it did not gate on the known quickstart problem. Next time the fix is a launch criterion. |
| Two big channels on the same day | Both audiences overlap with developers | Good for a single peak (12.82x), but it prevented separating the channels' effects. Acceptable given a three person team. |
| No UTM links | Unknown whether anyone thought about it | Poor: cheap to do, and 27.2 percent of window signups are now unattributed. |
| No written targets | Founder-led team, first launch tracked | Poor: no pass or fail verdict is possible. |
| Pricing page unchanged | Pilot at 600 USD for 3 months | Neutral; 4 people asked what the pilot includes, so a one line fix would have been cheap. |
| LinkedIn founder post | Founder has a network | Defensible for reach; the result (12 signups) suggests low audience fit. |

## Team input
Not collected: no interview was possible. Questions to send to each role (founder-CEO, engineer, docs and community owner), answered in writing within 3 days: (1) What surprised you? (2) What took longer than expected? (3) What would you cut? (4) What would you repeat? (5) What do you need before next time? The doc will be updated with the answers, attributed by role only. No quotes are included, because none exist.

## What worked and what did not
Worked:
1. The launch day peak was large and clean. Evidence: 545 signups on 2027-03-10, 12.82x baseline.
2. Show HN delivered the most volume. Evidence: 330 signups, 35.2 percent of the week, 39 activated.
3. Product Hunt converted best among launch channels. Evidence: 5.90 percent visit to signup, 230 signups, 27 activated, 1 paying team.
4. The site held up at 13.9x launch-day visits. Evidence: launch-day visit to signup 5.37 percent vs 5.82 percent baseline; no incidents recorded.
5. Warm direct traffic activated best. Evidence: 13 of 87 (14.9 percent), and 1 paying team.
6. Daily numbers and notes were logged. Evidence: 14 rows, no missing values, which made this retro possible.
Did not work (cause, by asking why):
1. No targets. Evidence: no verdict could be given in the report. Why: no launch brief step required them. Cause: the plan template did not include targets.
2. Attribution is weak. Evidence: 232 of 853 window signups (27.2 percent) unattributed. Why: no UTM links. Why: no checklist item for link tagging. Cause: missing step in the run sheet.
3. Onboarding friction. Evidence: 31 people reported the 25 minute quickstart; launch channels activated at 11.7 to 11.8 percent vs 14.1 percent baseline (not established statistically). Why: quickstart was known to be slow. Cause: the launch date was not gated on it.
4. LinkedIn underperformed. Evidence: 12 signups from 310 visits (3.87 percent), 1 activated. Cause (hypothesis): channels were chosen without a fit check against the buyer (head of platform).
5. The spike did not leave a higher floor. Evidence: 03-13 at 47 signups (1.11x) and 03-14 at 38 (0.89x). Cause: no follow-up content or email was scheduled for days 3 to 7.
6. Threads went unanswered. Evidence: 7 Show HN comments and 3 GitHub issues open, 1 creator unthanked. Cause: no reply rota for the days after launch.
7. Cost and effort are unknown. Evidence: no hours or spend recorded. Cause: no time tracking set up.

## Playbook changes with owners and dates
Owners are roles; the team named none.
| Change | Owner (role) | Due |
|---|---|---|
| Add a launch gate: quickstart reaches a first run in under 10 minutes on a clean machine (test with 3 users) | Engineer | 2027-04-09 |
| Write floor, plan and stretch targets for signups, activated and paying into the brief template | Founder-CEO | 2027-03-19 |
| Tag every outbound link with UTM source and medium; add to the run sheet checklist | Docs and community owner | 2027-03-19 |
| Create a reply rota: every comment and issue answered within 24 hours for 5 days after launch | Docs and community owner | 2027-03-26 |
| Schedule days 3 to 7 content and one email to non-activated signups before launch | Founder-CEO | 2027-03-26 |
| Record hours and spend in a one tab sheet during the next launch | Founder-CEO | 2027-03-19 |
| Send the five retro questions and merge answers into this doc | Founder-CEO | 2027-03-17 |

Assets to reuse: the Show HN post, the landing page variant used on Product Hunt, the daily CSV format. Assets to retire: the LinkedIn founder post format as a primary channel (test once more with a buyer-targeted angle before dropping). Updated risks: slow onboarding, no attribution, no cover for replies, a single week of data.

## Open unknowns
| Unknown | Measure that will show it | When |
|---|---|---|
| Do launch signups retain? | 30 day activation and return rate by signup cohort | 2027-04-14 |
| Do channel activation rates really differ? | Per source rates over a second launch or four more weeks, with intervals | 2027-04-14 |
| What did the creator newsletter mention deliver? | Tagged link in the next mention | next mention |
| Value per channel in revenue | Paying teams by source over 30 days (4 teams so far) | 2027-04-14 |
| Cost of the launch | Hours and spend sheet | next launch |
