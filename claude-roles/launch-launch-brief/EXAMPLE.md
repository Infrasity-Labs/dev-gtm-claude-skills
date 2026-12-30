# Example run: Launch Brief

A recorded run of `/launch-launch-brief` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are launching Lattice 1.0 in about six weeks and have no written plan. Write the launch brief so the three of us are aligned. I have no paid budget and no agency. The date is not set yet.

## The result

# Lattice 1.0 launch brief (launch-plan/launch-brief-2026-12-29.md)

Product facts are based on sample data (fictional product, labelled in `product-brief.md`). Dates are relative to L, the launch day, which is not set yet (pick it with launch-date-picker).

## Source facts
- Lattice is an open-source Go CLI (single binary) that plans a database migration, runs it in a shadow copy, shows lock risk and estimated duration, and applies it with automatic rollback if checks fail. PostgreSQL and MySQL supported, SQLite in beta. (sample)
- Lattice 1.0 ships in about six weeks with a new "shadow run" feature. (sample)
- Team: 3 people, founder-led sales, seed stage, 11 design partners, 1,900 GitHub stars. Discord: 140 members, 22 posted in the last 30 days. (sample files)
- Quickstart takes 25 minutes to reach a first successful run today. (sample)
- Supporters on file: Dana Okoye (design partner, 4,000 X followers), Priya Raman (contributor, Gophers Slack), Marcus Lind (design partner, no social media), Tomasz Wrobel (newsletter writer, no relationship), Ayesha Khan (founder's former colleague, large LinkedIn following). (sample)
- Hacker News: a Show HN must be something people can try, and "New features and upgrades ('Foo 1.3.1 is out') generally aren't substantive enough to be Show HNs. A major overhaul is probably ok." Source: https://news.ycombinator.com/showhn.html (opened).
- Assumptions (not stated by the user): zero paid spend, no agency, no legal review, no embargo partners. Company X follower count, newsletter size and company LinkedIn size: not provided.

## The news (one sentence)
Lattice 1.0 now rehearses every database migration in a shadow copy, so backend engineers can see lock risk and duration before they apply it.

Also shipping (not the headline): the rest of the 1.0 release notes, which the user has not supplied. Ask for them before the freeze.

## Audience
- Primary: a backend engineer at a company with 20 to 300 engineers.
- Secondary: the head of platform at the same kind of company (the buyer for Lattice Cloud).

## Single goal
Primary goal: new visitors run the quickstart and reach a first successful run. Observable action: a first successful run event. Not "awareness", not stars.

## Channel plan
| Channel | in / light / out | Reason | Owner | Due |
|---|---|---|---|---|
| Hacker News (Show HN) | in | Backend engineers read it; Lattice is a single binary people can try, which fits Show HN rules; 1.0 with shadow run must be framed as a major overhaul, not a version bump (rules URL above) | Launch lead (founder) | L-0 |
| Website, docs and GitHub README | in | Every channel lands here; the 25-minute quickstart is the biggest drag on the goal | Engineering lead | L-7 freeze, live L-0 |
| Developer communities (Discord, Gophers Slack) | in | 140 Discord members and Priya Raman is active in Gophers Slack; honest, disclosed posts in places we already belong | Third teammate | L-1 |
| X | in | Dana Okoye (4,000 followers) uses Lattice weekly and asked for shadow run; company X audience size not provided | Launch lead | L-0 |
| Product Hunt | light | No Product Hunt history on the team and no audience built there; a small listing only if the team has capacity after the HN thread is staffed | Third teammate | L-0 |
| LinkedIn | light | Founder post plus a request to Ayesha Khan to share; weak fit for backend engineers | Launch lead | L-0 |
| Creators | light | One honest email to Tomasz Wrobel with a free-to-try ask; no relationship yet | Launch lead | L-3 |
| Reddit | out | No Reddit presence and no account history; rules not yet read; revisit after launch | n/a | n/a |
| Press | out | No PR agency or story beyond the product; a 3-person team cannot staff it on launch day | n/a | n/a |

Four channels are "in", which is the maximum for a team of under five.

## Asset list (owner, due)
| Asset | Owner | Due |
|---|---|---|
| Quickstart fix: cut the 25-minute path, test on a clean machine | Engineering lead | L-14 |
| 1.0 release notes and shadow run docs page | Engineering lead | L-7 (freeze) |
| README and website hero copy | Launch lead | L-7 (freeze) |
| Show HN title and first comment (draft) | Launch lead | L-7 (freeze) |
| Shadow run demo (short screen recording) | Engineering lead | L-7 (freeze) |
| Message to the 11 design partners (ask to try and give honest feedback, never to upvote) | Launch lead | L-3 |
| Discord and Gophers Slack announcement | Third teammate | L-1 |
| X thread and Dana Okoye outreach | Launch lead | L-0 |
| Email to Tomasz Wrobel | Launch lead | L-3 |

## Freeze date
L-7. After it, copy and docs changes need the launch lead's approval.

## Success definition
Headline metric: number of new users who reach a first successful run during launch week. Target: to be set with launch-launch-targets (no baseline for this metric was supplied).

## Open questions
1. Launch date: pick with launch-date-picker. Owner: Launch lead, by the end of next week.
2. Full 1.0 release notes beyond shadow run, so "also shipping" can be filled. Owner: Engineering lead, before L-14.
3. Does a first-successful-run event exist in analytics today? Owner: Engineering lead, before L-14.
4. Who is the named owner for each role above (names not given)? Owner: founders, this week.
5. Any pricing change for Lattice Cloud at 1.0? Owner: Launch lead, before L-14.

Read-back check: a new teammate can say what ships (shadow run in 1.0), for whom (backend engineers at 20 to 300 engineer companies) and what success is (new users reaching a first successful run) without asking anything.
