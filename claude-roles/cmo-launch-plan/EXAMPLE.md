# Example run: Launch Plan

A recorded run of `/cmo-launch-plan` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Lattice 1.0 ships in six weeks and it has a new feature called shadow run. There are three of us and nobody does marketing full time. Plan the launch: what do we do each week, what happens on launch day, and what do we do afterwards? Keep it realistic.

## The result

# Lattice 1.0 launch plan (shadow run)

Written 2026-12-29. Launch day L = Tuesday 2027-02-09 (six weeks from today, weekday checked). All Lattice numbers are FICTIONAL sample data (`product-brief.md`, `monthly-funnel.csv`). Nothing about Lattice was run or fetched: the repo and site do not exist.

Team assumption (default, not given): 3 people, 10 marketing hours per week. Owners: Person A (founder, marketing lead), Person B (founder, engineering, demo and install), Person C (engineer, docs and community). Replace with real names.

## Goal and metrics

One goal: raise monthly activated teams (a user's first successful `lattice apply`) in the 30 days after launch.

| Metric | Baseline (source) | Target (assumption, not a promise) |
|---|---|---|
| Goal: activated teams per month | 41 (monthly-funnel.csv, 2026-12) | 60 in the month after launch. Set by the team after week 1 baseline check |
| Docs visits per month | 5,100 (monthly-funnel.csv, 2026-12) | 9,000 |
| Signups per month | 300 (monthly-funnel.csv, 2026-12) | 500 |
| GitHub stars | 1,900 (product brief, sample) | 2,400 |
| Paying teams (watched, not the goal) | 6 (monthly-funnel.csv, 2026-12) | to measure at 30 days |

Note: the brief's sample numbers (5,200 / 310 / 42 / 6) equal the 2026-11 row. This plan uses the later 2026-12 row. Time to first successful run is 25 minutes per user reports (brief); target under 10 minutes is an assumption to test in weeks 6 to 5.

## Story

- Headline: "Lattice 1.0: run your Postgres or MySQL migration in a shadow copy first, see the lock risk, then apply with automatic rollback."
- Problem: ALTER TABLE statements can lock hot tables, and teams find out in production (design partner notes record two such incidents at one partner; that partner has not agreed to be named).
- Proof: shadow run demo on a real table, a lock risk report, and quotes only from partners who agree in writing (see week 6 task 5).
- Call to action: install the open source binary and run `lattice plan` on your own migration. No signup needed for the CLI (sample signup notes say the CLI works without an account but docs do not say so; fix the docs wording first).
- Assets: (1) 60 second demo, (2) blog post "What shadow run does and does not do", (3) docs page for shadow run.

## Channels with rule URLs

Three channels. Rules pages were opened on 2026-12-29.

1. Show HN. Why: the audience is backend engineers and the product can be tried by running a binary. Rules: https://news.ycombinator.com/showhn.html and https://news.ycombinator.com/newsguidelines.html and tips at https://news.ycombinator.com/item?id=22336638. Facts used: Show HN needs something people can try, signup barriers reduce feedback, landing pages are off topic, "New features and upgrades ... generally aren't substantive enough to be Show HNs. A major overhaul is probably ok" (so frame 1.0 as the tool plus shadow run, not as a version bump), friends must not be asked to upvote or comment, and the guidelines say not to put generated text in posts. Risk: HN may judge 1.0 as an upgrade. Fallback: a regular submission of the blog post.
2. Product Hunt. Why: reaches early adopters in one day and a first launch for a new product page. Rules (Help Center Launch Guide): https://help.producthunt.com/en/articles/17734306-1-how-product-hunt-works , https://help.producthunt.com/en/articles/17734355-3-set-your-goals-and-pick-your-launch-date , https://help.producthunt.com/en/articles/17734384-5-how-to-promote-your-launch-and-what-to-avoid . Facts used: launches go live at 12:01 AM Pacific Time and run all day, schedule from tomorrow up to 30 days ahead (earliest scheduling for 2027-02-09 is 2027-01-10), personal accounts only, never ask for upvotes, no extra accounts. The www.producthunt.com pages returned 403 (Cloudflare) so only Help Center pages were read.
3. Postgres Weekly newsletter. Why: Lattice supports PostgreSQL and the audience is Postgres users. Rule page: https://postgresweekly.com/issues/629 says "Got a link for us? Reply and tell us. We can't include everything but we'll look at anything you send." No guarantee of inclusion; one honest tip email, no paid placement.

Considered and dropped: Reddit (r/PostgreSQL rules fetch returned 403, rules not verified, so not used until a person reads the rules by hand). Own blog, docs and design partner posts are assets, not channels.

## 6 week calendar

L = 2027-02-09. Hours are marketing hours. Weekly cap 10. "Eng" lines are product work the launch depends on, tracked outside the 10 hours (confirm Person B has this time, otherwise cut shadow run scope).

| Week | Task | Owner | Hours | Due (relative) | Date |
|---|---|---|---|---|---|
| 6 | Lock launch date and the one goal with the team | A | 1 | L-40 | 2026-12-31 |
| 6 | Pull baselines into one sheet (funnel CSV, stars, newsletter size) | C | 1 | L-38 | 2027-01-02 |
| 6 | Write the story one-pager (headline, problem, proof, CTA) | A | 2 | L-38 | 2027-01-02 |
| 6 | Send each of the 11 design partners a written permission request (name, quote, logo asked separately) | A | 2 | L-36 | 2027-01-04 |
| 6 | Quickstart rewrite brief: target under 10 minutes (prebuilt binary, shadow DB created by tool, fewer config options) | B | 2 | L-36 | 2027-01-04 |
| 5 | Eng: implement quickstart changes (not counted in 10 h) | B | eng | L-28 | 2027-01-12 |
| 5 | Demo script, 60 seconds, result visible in first 5 seconds | B | 2 | L-30 | 2027-01-10 |
| 5 | Blog post draft: what shadow run does and does not do | A | 4 | L-28 | 2027-01-12 |
| 5 | Docs page draft for shadow run | C | 3 | L-28 | 2027-01-12 |
| 4 | Record and edit the demo | B | 3 | L-24 | 2027-01-16 |
| 4 | Add permitted quotes to blog post, drop any partner that has not agreed in writing | A | 2 | L-22 | 2027-01-18 |
| 4 | Early access: give design partners the 1.0 release candidate | B | 2 | L-22 | 2027-01-18 |
| 4 | Draft the newsletter tip email for Postgres Weekly | A | 1 | L-22 | 2027-01-18 |
| 4 | Create personal Product Hunt accounts for A, B, C and start commenting on others' launches | C | 1 | L-22 | 2027-01-18 |
| 3 | Clean machine install test on Linux and macOS, no-signup try path documented | B | 3 | L-18 | 2027-01-22 |
| 3 | Product Hunt kit: listing copy, gallery images, maker comment (see cmo-product-hunt-kit) | A | 4 | L-16 | 2027-01-24 |
| 3 | Community presence: 2 helpful PH comments and 2 HN comments per week, from real accounts | C | 2 | L-16 | 2027-01-24 |
| 3 | Teaser social post draft | C | 1 | L-16 | 2027-01-24 |
| 2 | Schedule the Product Hunt launch for 2027-02-09 (inside the 30 day window) | A | 0.5 | L-14 | 2027-01-26 |
| 2 | Show HN scaffold from cmo-show-hn-draft; Person A rewrites it by hand | A | 2 | L-11 | 2027-01-29 |
| 2 | Reply sheet: 10 HN questions and 8 PH replies with facts and URLs | C | 2 | L-11 | 2027-01-29 |
| 2 | Docs freeze | C | 1 | L-11 | 2027-01-29 |
| 2 | Full rehearsal of the run-of-show | A, B, C | 3 | L-8 | 2027-02-01 |
| 1 | Tell newsletter subscribers and community the date | A | 1 | L-6 | 2027-02-03 |
| 1 | Final heads-up to design partners and early access users | B | 1 | L-6 | 2027-02-03 |
| 1 | Tag 1.0, repeat the clean machine install from the released artefact | B | 2 | L-4 | 2027-02-05 |
| 1 | Final checks: links, pricing page matches, status page, site capacity | C | 2 | L-3 | 2027-02-06 |
| 1 | Go or no go meeting | A, B, C | 3 | L-1 | 2027-02-08 |
| 1 | Send the Postgres Weekly tip | A | 0.5 | L-1 | 2027-02-08 |
| Launch week | Launch day (see run-of-show). One-off capacity of about 12 hours across the team; confirm, or drop Product Hunt and keep Show HN | A, B, C | 12 | L | 2027-02-09 |
| Launch week | Answer every remaining comment, thank supporters, log bugs | A, B, C | 6 | L+4 | 2027-02-13 |
| +1 | Fix top 3 reported problems, publish short "what we heard" post | B | 4 | L+10 | 2027-02-19 |
| +1 | Follow up with people who engaged, ask for honest reviews | A | 2 | L+10 | 2027-02-19 |
| +1 | 7 day review (metrics) | A | 2 | L+7 | 2027-02-16 |
| +2 | Docs fixes from questions asked | C | 3 | L+14 | 2027-02-23 |

Weekly marketing hours: week 6 = 8, week 5 = 9, week 4 = 9, week 3 = 10, week 2 = 8.5, week 1 = 9.5 (rehearsal and go or no go counted as 1 hour per person). Launch week is the one declared exception.

## Run-of-show (launch day, times in Pacific Time)

Assumption: the team can be online from 09:00 PT. Confirm the team's real time zone.

| Time | Action | Who |
|---|---|---|
| 00:01 PT | Product Hunt launch goes live automatically; the maker comment is posted with it | system |
| 00:30 PT | Quick check: launch page up, links work | C |
| 09:00 PT (hour 0) | Submit the Show HN link, then add the first comment as a regular comment | A |
| 09:05 PT | A watches HN comments, B watches Product Hunt, C watches issues and support | A, B, C |
| 09:30 PT | Send the personal heads-up message to real users asking them to try it and give honest feedback (no upvote requests) | A |
| 11:00 PT (hour 2) | Status check: any install failures, HN position, PH comments unanswered | all |
| 15:00 PT (hour 6) | Status check: bugs reported, answer backlog, pricing questions | all |
| 21:00 PT (hour 12) | Status check: wrap up, hand overnight PH replies to whoever is awake | all |

Response rules: reply to every substantive comment, thank people for criticism, answer with facts and links, never argue, say "I do not know" when true, no asking friends to upvote or comment.

## Risks

| Risk | Response | Owner |
|---|---|---|
| Install fails for a user | Pin a known-good install path, post the fix in the thread within the hour | B |
| Negative thread on HN | Reply once with facts, acknowledge what is true, do not argue | A |
| Bug found in shadow run | Fix or document within 24 hours, say so in the thread | B |
| Site or docs go down | Status check at 2, 6, 12 hours, static fallback page | C |
| Rule change or removal of a post | Re-read rules on L-3, contact the platform by the routes in their help pages | A |
| Show HN judged as a version bump | Submit the blog post as a regular link instead | A |

## Go/no-go checklist (2027-02-08)

- [ ] Install works from a clean machine from the released artefact
- [ ] Quickstart reaches a first run in the target time, or the target is revised in writing
- [ ] Shadow run docs page is live and matches the release
- [ ] Pricing page matches the brief (40 USD per seat per month, 3 month pilot 600 USD)
- [ ] Only partners with written permission are named
- [ ] PH launch is scheduled for 2027-02-09 and all makers have personal accounts
- [ ] Show HN text was rewritten by hand by Person A
- [ ] Three people confirmed available on launch day
- [ ] Status page or incident plan exists

## Review plan

| When | Date | What to check |
|---|---|---|
| 24 hours | 2027-02-10 | Signups, installs, activated teams, bugs reported, unanswered comments |
| 7 days | 2027-02-16 | Docs visits, signups, activated teams versus the 41 baseline, stars versus 1,900 |
| 30 days | 2027-03-11 | Activated teams for the month versus 41, paying teams versus 6, time to first run |

Retrospective questions: Which channel produced activated teams, not only visits? Where did first run fail? Which question did we not answer well? What did the team skip? What would we cut next time?
