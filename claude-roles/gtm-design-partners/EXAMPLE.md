# Example run: Design Partners

A recorded run of `/gtm-design-partners` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Maya here, founder of Lattice. Lattice 1.0 ships in about six weeks. We have 11 design partners already but it has been ad hoc, no terms, no cadence. I want to set up a proper design partner program and recruit the next cohort of 5 to 8 teams. Find the right teams from the leads and community people we have, and write the whole program.

## The result

# Design partner program: Lattice, next cohort (file: first-customers/design-partners-2026-12-29.md)

Based on sample data (FICTIONAL: Lattice, every company and person). No outside-world claims are made, so there are no URLs.

Assumptions stated: (1) The 11 existing design partners are not named in any input. They keep their current terms and are not scored here. This program recruits a new cohort of 6 and the same cadence is offered to the old 11 as an opt-in. (2) The founder can give direct Slack or Discord access and a price lock (skill default). (3) The fee uses the existing pilot price in the brief, 600 USD flat for 3 months, not a new price.

## 1. What we need to learn in 90 days (2027-01-18 to 2027-04-18)
1. Does shadow run replace manual SQL review for risky migrations, or does it only add a step?
2. What blocks a first production run (security review, staging access, an unsupported database, the 25 minute quickstart)?
3. What will a team pay for, and who signs (seat price of 40 USD, a flat pilot, or approvals and audit log as the paid part)?

## 2. Selection criteria (all five must be true to be shortlisted)
1. Fits the ICP: 20 to 300 engineers, PostgreSQL or MySQL.
2. Has a live problem now: a recent migration incident, an active tool evaluation, or a stated pain in writing.
3. A named owner who will talk weekly for 30 minutes.
4. Will run it on real work (a real migration in staging within 30 days, production by day 60).
5. Agrees up front to a written reference if the goals are met, and to share the usage data they approve.

Reject criteria (any one disqualifies):
1. A friend or ex-colleague doing a favor, not a live problem.
2. Unsupported database (for example Oracle) or SQLite for production use.
3. Below 20 engineers or above 300 (ICP is not served yet).
4. No named person, only an anonymous form or a star.
5. Will not allow any usage data or reference, or wants custom features as the price of joining.

## 3. Scored shortlist
Scoring: 0 to 2 on five items. A = ICP fit, B = live problem evidence, C = named person who will talk, D = has run the tool on real work, E = budget or decision signal (2 = head of platform or VP engaged, 1 = read pricing, 0 = none). Max 10. Evidence is quoted from the sample files.

| Rank | Candidate | Source | A | B | C | D | E | Score | Evidence (sample) |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Granite Health Tech | Inbound email | 2 | 2 | 2 | 0 | 2 | 8 | 260 engineers, PostgreSQL. Email reports two migration-related outages this year. Contact P. Haddad, head of platform. Has not run the tool, security review needed. |
| 2 | Quill Analytics | Lead export | 2 | 1 | 1 | 2 | 1 | 7 | 210 engineers, PostgreSQL. Ran a real migration, invited 5 teammates, read pricing. Outcome "stalled", reason unknown. No named person in the export. |
| 3 | Dovetail Ledger | GitHub issue 214 | 2 | 2 | 2 | 1 | 0 | 7 | 55 engineers, PostgreSQL. Filed an issue about lock time estimates on partitioned tables, answered two maintainer replies. R. Chen named. D=1 is an inference (the issue implies a trial) to confirm. No budget owner. |
| 4 | Orchard Commerce | Discord help | 2 | 1 | 2 | 1 | 0 | 6 | 120 engineers, PostgreSQL. 3 rollback questions in 2 weeks, says a plan was run against staging (self-reported). T. Alvarez named. |
| 5 | Tern Logistics | Meetup Q&A | 2 | 1 | 2 | 0 | 0 | 5 | 180 engineers, PostgreSQL. Asked how Lattice fits CI. J. Okafor, SRE lead. Not installed yet. |
| 6 | Fernhill Retail | Lead export | 2 | 0 | 1 | 2 | 0 | 5 | 300 engineers (top of ICP), MySQL. Ran a real migration, 1 teammate, did not read pricing. No pain evidence. |
| 7 | Marlin Pay | Lead export | 2 | 0 | 1 | 0 | 1 | 4 | 60 engineers, PostgreSQL. 1 teammate, read pricing, not activated. Reserve. |
| 8 | Basalt Media | Docs form | 2 | 1 | 0 | 0 | 0 | 3 | 40 engineers, MySQL. "evaluating against Flyway for Q1". Anonymous. Reserve if a contact appears. |
| 9 | Harbor Insurance | Lead export | 2 | 0 | 0 | 0 | 0 | 2 | 250 engineers, PostgreSQL. Signed up 2026-11-14, nothing else. Not the same company as customer Harbor Digital. |
| 10 | Sable Retail | Account list | 2 | 0 | 0 | 0 | 0 | 2 | 150 engineers, PostgreSQL. Fits on paper. No contact. |
| 11 | Meridian Care | Star + newsletter | 2 | 0 | 0 | 0 | 0 | 2 | 95 engineers, PostgreSQL. Starred and subscribed only. |

Excluded with reason (not on the shortlist): Copperline Bank (Oracle, unsupported), Zenith Telecom (900 engineers, above ICP), Plover Cloud (friend of the founder, reject 1), Wren Systems (14 engineers, SQLite hobby use). Also excluded: Tallow Games, Oakridge Logistics, Solo Dev Studio, Ash Valley Co-op (lost in the lead export for size, database or budget), and Northwind, Birchfield, Kite, Pinecrest, Lumen (already customers).

Recruit first wave of 6: ranks 1 to 6. Reserves: ranks 7 and 8. Ranks 9 to 11 get a one-line nurture email, not a call. Hold the pitch for ranks 1, 3, 4 and 5 until the contact confirms the live problem on a 15 minute call (evidence for B and D marked "inference" or "self-reported" must be confirmed).

## 4. The deal (one page)
Partner commits:
- A named owner on a 30 minute weekly call for 12 weeks.
- A real migration run in staging within 30 days and in production by day 60.
- Usage data they approve in writing (counts of runs and lock reports, no schema or production data).
- A written reference at day 90, if the agreed goals are met. They approve every word.

Lattice commits:
- First reply within one business day on the shared Slack or Discord channel.
- A written roadmap response to each logged request within 14 days: yes, no or later, with a reason. No promise of dates or features that are not committed.
- A 12 month price lock at 40 USD per seat per month on Lattice Cloud from the first paid month.
- A monthly summary of everything learned and decided.

Fee: 600 USD flat for the 3 month program (the existing pilot price). Paid partners show up, and the 600 USD is credited against the first paid month if they convert. The founder can waive it for one partner who is an open-source maintainer, in exchange for a public write-up. [Decision for Maya: the credit is a suggestion, not a sample fact.]

## 5. Outreach message (102 words, body only)
Subject: Lattice design partner program, 6 spots

Hi {first name},

I am Maya, founder of Lattice, the migration CLI that shows lock risk before a migration runs. You {reference: raised an outage / filed issue 214 / asked about CI}, so I thought of you.

I am opening a paid design partner program for 6 teams: a 30 minute weekly call for 12 weeks, a 12 month price lock, direct access to me and real influence on 1.0. We ask that you run it on real migrations, and that you give a reference only if it works.

Worth 15 minutes to see if it fits?

Maya Ortiz, founder, Lattice

## 6. Cadence
- Day 0 kickoff (45 minutes): goals, success metrics, data sharing note signed, owner and backup named.
- Weekly 30 minute check-in. Agenda: (1) What did you run this week? (2) What broke or was confusing? (3) What is missing? (4) One thing you will run before next week. 5 minutes of notes sent to the channel within one day.
- Monthly summary email to all partners: what we heard, what we decided, what ships.
- Day 45: production run checkpoint. Partners without a production run get a blocker call.
- Day 90 graduation review (60 minutes): compare against the three learning questions, review the goals, decide convert, extend 30 days or stop, and ask for the reference with the approval pack.
- Calendar: outreach 2027-01-04 to 01-08, calls 01-11 to 01-15, kickoffs from 2027-01-18, day 90 around 2027-04-18.

## 7. Feedback log template
| Date | Partner | Quote (verbatim) | Theme | Product impact | Decision | Owner | Reply sent |
|---|---|---|---|---|---|---|---|

Conflict rule: when two partners disagree, serve the ICP (a 20 to 300 engineer team on PostgreSQL or MySQL) and the pattern across at least 3 partners, not the loudest voice. One partner's request stays in the log as a data point. It reaches the roadmap only after it appears with 3 or more partners or blocks a production run.

## 8. Success metrics (by day 90 of the cohort, about 2027-04-18)
Of 6 recruited partners:
- At least 5 accept the deal by 2027-01-29.
- At least 4 reach a production run by day 60 and all 6 a staging run by day 30.
- At least 3 convert to paying Lattice Cloud by day 90.
- At least 3 give an approved written reference by day 100.
- At least 20 logged feedback items, with at least 3 themes backed by 3 or more partners.
These are targets set by the skill, not forecasts or sample data.

## Gaps
- Candidates in ranks 2 to 4 need a confirmation call because B, C or D evidence is inferred or self-reported.
- The names of the 11 existing partners were not supplied, so overlap with this shortlist is unchecked.
