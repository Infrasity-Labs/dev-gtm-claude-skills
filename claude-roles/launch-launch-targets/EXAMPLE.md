# Example run: Launch Targets

A recorded run of `/launch-launch-targets` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Set realistic launch targets for Lattice 1.0. What numbers should we aim for? I don't want a made-up viral number.

## The result

# Lattice 1.0 launch targets (launch-plan/launch-targets-2026-12-29.md)

All Lattice numbers are based on sample data (fictional). Targets are planning aids, not predictions. Where a number is an assumption it says "assumption".

## Baseline table (arithmetic shown, from the supplied monthly funnel)
| Step | Arithmetic | Rate |
|---|---|---|
| Visit to signup | 310 / 5,200 | 5.96% |
| Signup to activated | 42 / 310 | 13.55% |
| Activated to paying team | 6 / 42 | 14.29% |
| Visit to activated (derived) | 42 / 5,200 | 0.81% |
| Visit to paying (derived) | 6 / 5,200 | 0.115% |

A normal week (monthly figure x 7 / 30): 5,200 x 7 / 30 = 1,213 visits, 310 x 7 / 30 = 72.3 signups, 42 x 7 / 30 = 9.8 activated, 6 x 7 / 30 = 1.4 paying teams. Signups per day: 310 / 30 = 10.3.

## Launch-week visits added by owned channels (assumptions, unanchored)
No past launch data exists, so the share of each audience that visits is an assumption, not a measurement.
| Channel (audience) | Floor | Plan | Stretch | Reach assumption |
|---|---|---|---|---|
| GitHub stars (1,900) | 57 | 152 | 285 | 3%, 8%, 15% of 1,900 |
| Discord (140; 22 active) | 11 | 22 | 70 | half of the 22 active, all 22, half of 140 |
| Design partners (11) | 5 | 8 | 11 | each partner visits at most once |
| Company X, LinkedIn, newsletter | unknown | unknown | unknown | learn, no target (audience not provided) |
| Hacker News, Product Hunt (earned, no owned audience) | learn | learn | learn | learn, no target |
| Total added | 73 | 182 | 366 | |

Floor means nothing goes viral and earned channels add zero.

## Scenario table (normal week as base at baseline rates, plus added visits at haircut rates)
Haircut assumption (unanchored, no data to anchor it): launch visitors are colder than steady docs traffic, so every conversion rate is cut by 50% in the floor and 30% in plan and stretch, for the added visits only.
| Metric (launch week, L-0 to L+6) | Floor | Plan | Stretch |
|---|---|---|---|
| Haircut on added visits | 50% | 30% | 30% |
| Rates used on added visits (visit to signup, signup to activated, activated to paying) | 2.98%, 6.77%, 7.14% | 4.17%, 9.48%, 10.0% | 4.17%, 9.48%, 10.0% |
| Total visits | 1,213 + 73 = 1,286 | 1,213 + 182 = 1,395 | 1,213 + 366 = 1,579 |
| Signups | 72.3 + 2.2 = 74.5 | 72.3 + 7.6 = 79.9 | 72.3 + 15.3 = 87.6 |
| Activated (first successful run) | 9.8 + 0.15 = 9.9 | 9.8 + 0.72 = 10.5 | 9.8 + 1.45 = 11.2 |
| Paying teams | 1.4 + 0.01 = 1.41 | 1.4 + 0.07 = 1.47 | 1.4 + 0.15 = 1.54 |

Plain reading: the owned audiences are small. Even the stretch scenario adds about 1.5 activated users to a normal week of about 10, which is less than normal week-to-week noise at these volumes. The week's outcome will be decided by earned channels, which we cannot target honestly.

## External anecdotes about earned channels (not promises, not used in the scenarios)
- A person who unexpectedly hit the Hacker News front page with a landing page reports "the total visitor count for the day was around 10,000"; another commenter in the same thread reports "a 2% sign-up rate" for a free service using GitHub login; another says "most people don't convert, especially if you shared a blog post related to your startup". Source (opened): https://news.ycombinator.com/item?id=44958020 . These are individual anecdotes about different products. Illustration only: if Lattice ever saw a 10,000-visit day and our haircut rates held, that is 10,000 x 4.17% = 417 signups and 417 x 9.48% = 39.5 activated. That is an arithmetic illustration of upside, not a scenario or a target.
- Product Hunt traffic anecdotes: none found in an opened page. Not verified.

## Headline target
Activated users (first successful run) in launch week, L-0 to L+6: plan 11 (10.5 modelled), floor 10, stretch 11. This is a planning number, not a prediction. A normal week is about 10, so a result near 10 means the launch did not move the owned audience; the real test is whether an earned channel produces a spike (see Plan changes).

## Supporting targets (two)
1. Signups in launch week: floor 75, plan 80, stretch 88.
2. Paying teams in launch week: counted, not forecast. The model gives about 1.4 to 1.5, a normal week; with counts this small treat any number as noise and track pilots booked instead.
Everything else (GitHub stars, Discord joins, company X, LinkedIn, creators, Hacker News, Product Hunt) is tracked but not targeted: no baseline or audience size was supplied.

## Guardrails (must not get worse)
- Time to first successful run: today 25 minutes (sample). Must not exceed 25 minutes on a clean machine during launch week; measured by a timed run by a teammate at L-1 and day 3.
- Support response time: baseline not provided; measure the median in the 4 weeks before launch, then must not exceed it.
- Docs error rate (reports of docs errors per 100 docs visits): baseline not provided; same approach.

## Measurement plan
| Metric | Source | Owner (role) | Checkpoint |
|---|---|---|---|
| Visits by channel | Web analytics with UTM links per channel | Third teammate | L-0 hour 4, hour 12, L+6 |
| Signups | Signup database | Engineering lead | L-0 hour 4, hour 12, L+6 |
| Activated (first successful run) | Product analytics event "first successful run" (assumption: it exists; confirm before L-14) | Engineering lead | L-0 hour 4, hour 12, L+6 |
| Paying teams / pilots booked | CRM or founder inbox | Launch lead | L+6 |
| Stars (tracked only) | GitHub repository page | Third teammate | L-0 hour 4, hour 12, L+6 |
| Time to first successful run | Timed clean-machine run | Engineering lead | L-1, L+3 |
| Support response time | Support inbox timestamps | Launch lead | L-0 hour 12, L+6 |

## Plan changes
- If launch-day signups at hour 6 are below the floor pace (74.5 per week, about 10.6 per day), the owned channels have not moved. Do not repeat the same link; re-post in Discord and Gophers Slack only with new material (a demo clip or a design partner's quote with permission).
- If an earned channel produces a spike (visits above 5 times a normal day: a normal day is 5,200 / 30 = 173 visits, so above 867), stop other posting and put the whole team on comments and quickstart support.
- If time to first successful run in a timed run exceeds 25 minutes, pause promotion until fixed, because the headline goal is blocked.

## Assumptions and sources
- Assumptions: activated means a first successful run; reach shares per channel; haircut 50% and 30%; the launch week is 7 days starting at L-0.
- Source opened: https://news.ycombinator.com/item?id=44958020 (anecdotes only). No Product Hunt benchmark opened.
