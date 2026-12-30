# Example run: Launch Plan

A recorded run of `/gtm-launch-plan` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We ship Lattice 1.0 in six weeks with the new shadow run feature. There are three of us and no marketing person. Plan the launch. We have maybe 15 hours a week between us for this.

## The result

# Launch plan: Lattice 1.0 (shadow run)

Date written: 2026-12-29. Launch day assumed: Tuesday 2027-02-09 (six weeks from today; the brief says "in six weeks" with no calendar date, so confirm). Product facts are FICTIONAL sample data (Lattice does not exist). Platform rules come from pages opened during this run.

## 1. Launch story

Backend teams at companies with 20 to 300 engineers are afraid to run schema migrations on production because they cannot see lock risk or duration beforehand. Lattice 1.0 adds **shadow run**: the migration runs in a shadow copy first, shows lock risk and estimated duration, and only then applies with automatic rollback if checks fail. Why now: 1.0 is the first release the team will call stable, and it ties the whole plan, check, apply flow together.

**Headline (one only): "Lattice 1.0: run your migration in a shadow copy first, see the lock risk, then apply with automatic rollback."**
Secondary (not in the headline): SQLite beta, Lattice Cloud approvals.

**Proof available today (sample data):** 11 design partners; 6 paying teams; 1,900 GitHub stars; in the lead export, 8 of 15 signups ran a real migration. Proof still to collect before launch: shadow run results from at least 3 design partners, with their written permission to be named. Until then we do not quote anyone.

**Honest weakness to fix first:** the quickstart takes 25 minutes to a first successful run. A launch that sends traffic into a 25 minute quickstart wastes the traffic.

## 2. Goals (14 days after launch)

| Goal | Baseline (sample) | Target | Note |
|---|---|---|---|
| Quickstart time to first success | 25 minutes | 10 minutes or less | Hard gate for launch day |
| Signups | 310 per month, so about 145 per 14 days on average | 300 in 14 days | Stretch, set by us, not a forecast |
| Activated (ran a real migration) | 42 per month (about 13.5 percent of signups) | 60 in 14 days | Stretch, same rate would give about 40 |
| GitHub stars | 1,900 total; daily gain rate unknown | 2,300 | Baseline weekly gain NOT KNOWN, so this is a guess; read GitHub star history before committing |
| Booked calls with platform leads | Unknown (not in the brief) | 8 | Guess; log the real baseline in week 6 |
| Newsletter open rate | Newsletter size unknown | Set after list size is known | No baseline |

## 3. Assets, owners, due dates

Team: Founder A (product and story), Founder B (engineering and docs), Founder C (go to market and email). Role names are placeholders for the three people.

| Asset | Owner | Due |
|---|---|---|
| Terminal recording of shadow run, under 90 seconds | Founder B | 2027-01-26 |
| Quickstart rewrite and a timed dry run by someone new | Founder B | 2027-01-26 |
| Changelog and release notes for 1.0 | Founder B | 2027-02-02 |
| README update with shadow run section | Founder B | 2027-02-02 |
| Launch blog post (headline plus how shadow run works) | Founder A | 2027-02-02 |
| Comparison page (Flyway, Liquibase, Atlas, Alembic; facts re-checked from their sites that week) | Founder C | 2027-01-29 |
| FAQ (licence, security, data safety, pricing) | Founder A | 2027-02-02 |
| Email set (teaser, announcement, two variants, two follow-ups) | Founder C | teaser 2027-02-02, rest 2027-02-05 |
| Show HN first-comment scaffold, rewritten by the founder in their own words | Founder A | 2027-02-05 |
| Social posts (3) | Founder C | 2027-02-05 |
| Design partner quotes with written approval | Founder A | 2027-01-29 |
| Support rota for first 48 hours | Founder C | 2027-02-05 |
| Product Hunt go or no-go re-check (listing only if go) | Founder C | 2027-02-23 (day 14) |

## 4. Channel sequence

1. **Design partners and customers first** (week 3, private beta of shadow run): 11 design partners plus the 6 paying teams. Ask for feedback and a quote. Sample note: Northwind Freight has a security note pending and Kite Mobility usage is dropping; handle those two personally, not by mass email.
2. **Email** (teaser week 1, announcement on launch day 9am Pacific; see gtm-launch-email).
3. **Show HN** on launch day. Rules page opened: https://news.ycombinator.com/showhn.html says Show HN is for something people can try, wants it easy to try "ideally without barriers such as signups or emails", says "Please don't ask friends to upvote or comment", and says "New features and upgrades ('Foo 1.3.1 is out') generally aren't substantive enough to be Show HNs. A major overhaul is probably ok." A 1.0 with a new shadow run feature is arguably a major step, but this is a judgement call, so the post must lead with the tool and the shadow run idea, not "1.0 is out". General rules: https://news.ycombinator.com/newsguidelines.html ("Don't solicit upvotes, comments, or submissions"; "please don't put generated text in HN posts", so the founder writes the post themself).
4. **Product Hunt**: not in launch week. Product Hunt's own guide (opened through the Wayback Machine copy because the live site returned a 403 bot check) says no paying anyone to send traffic and that products are removed for it: https://web.archive.org/web/20261009193634/https://www.producthunt.com/launch/how-product-hunt-works ; listing fields and first comment guidance: https://web.archive.org/web/20261020131559/https://www.producthunt.com/launch/preparing-for-launch . With 15 hours a week, one extra channel cuts quality on the others. Revisit at day 14 using gtm-product-hunt-kit.
5. **Communities**: the brief says there is no Reddit presence. We do not post to Reddit in launch week; a founder with no history posting a launch there would break most subreddit rules (not verified for any specific subreddit; read each rules page first). Skip until the founder has weeks of real participation.
6. **Follow-ups**: day 3 and day 7 emails, a short "what we learned" post at day 10.

Hours check: 15 hours a week total. Weeks 6 to 4 plan about 12 hours of build and 3 of outreach; launch week plans the full 15 plus an agreed extra push from all three founders for day one only.

## 5. Six-week calendar

| Week | Dates | Focus | Hours |
|---|---|---|---|
| 6 | 12-29 to 01-04 | Write story, confirm date, read star history and email list size for baselines, recruit 3 design partners for shadow run proof | 15 |
| 5 | 01-05 to 01-11 | Build shadow run demo recording script, start quickstart rewrite | 15 |
| 4 | 01-12 to 01-18 | Comparison page draft, collect partner feedback, FAQ draft | 15 |
| 3 | 01-19 to 01-25 | Private beta of 1.0 release candidate to design partners; fix top 3 issues | 15 |
| 2 | 01-26 to 02-01 | Dry run of the quickstart with someone who has never used Lattice, timed; recording finished | 15 |
| 1 | 02-02 to 02-08 | Teaser email, schedule posts, final checks (links, install command, site load check), support rota | 15 |
| Launch week | 02-09 to 02-15 | Launch, respond, publish follow-ups | 15 plus day-one push |
| Post 2 to 14 | 02-10 to 02-23 | Daily metrics, day 3 and day 7 emails, day 14 review | about 8 per week |

## 6. Launch day schedule (Tuesday 2027-02-09, Pacific time)

- 06:00 final check: install command works on a clean machine, docs links, site loads
- 07:00 tag release, publish changelog and blog post
- 08:00 post Show HN (founder, own words); Founder A stays on the thread
- 09:00 send announcement email to the list
- 09:30 post to our own social accounts, disclose we are the makers
- 10:00 to 12:00 answer every HN comment and email reply; log bugs
- 12:00 first metrics snapshot
- 13:00 message design partners with the link, asking only for honest feedback
- 15:00 second snapshot; fix any docs gap found in comments
- 17:00 triage issues; decide hotfix or not
- 19:00 last pass on comments; Founder C takes overnight alerts

## 7. Readiness checklist

- [ ] Quickstart timed by a new user at 10 minutes or less (currently 25 minutes; gate for launch)
- [ ] Site load check with a simple load test at 10 times normal daily traffic (normal is roughly 170 visits a day from 5,200 per month)
- [ ] Install command tested on clean Linux and macOS
- [ ] Issue template and labels ready; support rota for 48 hours
- [ ] Design partner quotes approved in writing
- [ ] Unsubscribe link and postal address in every email

## 8. Measurement sheet (log daily for 14 days)

| Metric | Source |
|---|---|
| Docs visits, quickstart page visits | site analytics |
| Signups, activated users | product database |
| GitHub stars, issues opened, clones | GitHub insights |
| Show HN points and comments | HN thread |
| Email delivered, clicks, replies | email tool |
| Booked calls | calendar |

Day 14 review questions: Did quickstart time hold? Which channel gave activated users, not just visits? What did critics ask most (turn into FAQ)? Which design partners will become references? Do we try Product Hunt?

## 9. Risks and fallbacks

- **Post gets no traction:** do not repost or solicit votes. Reply to the few comments, improve the docs, email the list, try a different angle in a week as a normal blog post.
- **Bug found live:** pin an issue, post the workaround in the HN thread and email, ship a patch the same day if small, say plainly what happened.
- **Negative thread:** thank, answer the technical point with facts, admit gaps. Atlas describes itself on its own site as planning and testing changes and flagging "data loss, locks, and breaking changes" (https://atlasgo.io/), so a "why not Atlas" question is certain; the FAQ needs an honest answer built from re-reading the Atlas docs.
- **Date slips:** the story and assets do not mention a date until the quickstart gate passes.

Not verified in this plan: any Reddit subreddit rule, any statistic about best launch days, any competitor feature beyond the one quoted Atlas line.
