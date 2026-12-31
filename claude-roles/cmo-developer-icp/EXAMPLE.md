# Example run: Developer ICP

A recorded run of `/cmo-developer-icp` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> I'm the founder of Lattice. Before we spend on the 1.0 launch, tell me who we are actually selling to. Define our ICP and who to target first.

## The result

# Developer ICP: Lattice (database migration CLI)
Date: 2026-12-29. Lattice and all its numbers are FICTIONAL sample data. No customer calls were available, so the ICP is a hypothesis and every claim not tied to the sample or an opened page is marked "unvalidated".

Job in one sentence: backend developers use Lattice to avoid a production lock or failed migration they could not rehearse. Manual alternative today: hand-written scripts or a plain migration tool with review by eye (unvalidated).

## ICP statement
Primary: backend teams of roughly 4 to 12 engineers inside companies of 20 to 300 engineers, on PostgreSQL or MySQL in a cloud, that have a platform or database owner and have been burned by a risky schema change (hypothesis). Evidence from sample data: of the 7 teams that signed up with 4 or more seats, 5 became paying (5 of 7); of the 5 teams with 1 to 3 seats, 1 paid (1 of 5). Secondary: platform leads at companies with a formal change-review step. Sample data is only 12 teams, so treat it as a lead, not a result.

## Roles table
| Role | Job title | What they care about | Tag |
|---|---|---|---|
| Daily user | Backend engineer | Fewer failed deploys, a first run in minutes (sample: 25 minutes today) | brief |
| Champion | Senior or staff engineer on a platform or database team | Lock risk visible before merge, rollback that works, adoption cost | job posts |
| Economic buyer | Head of platform or VP engineering (brief) | Audit trail, approvals, seat cost | brief |

Job posts opened: ID.me "Staff Software Engineer, PostgreSQL Specialist" lists Flyway and Liquibase and "developer guardrails" for safe schema changes (https://job-boards.greenhouse.io/idme/jobs/8039481003). This shows the champion title exists and owns migration tooling at one company; one post only.

## Triggers
1. Outage or long lock from a migration: hypothesis.
2. Team passes about 20 engineers and migrations need review: hypothesis (the 20 to 300 engineer range comes from the brief, not from customers).
3. Compliance audit asks who changed the schema: hypothesis (approvals and audit log exist in Cloud per brief).
4. Moving to a new Postgres major version or managed cloud: hypothesis; the ID.me post lists major-version upgrades as a responsibility.
5. AI-generated schema changes entering the pipeline: hypothesis; Liquibase and Atlas homepages both lead with "Human or AI" and "Agents propose" messaging (https://www.liquibase.com/, https://atlasgo.io/), so the market is already talking about it.

## Segment scorecard (1 to 5, 5 best)
| Segment | Pain | Reach | Pay | Speed to value | Total | Reason |
|---|---|---|---|---|---|---|
| A. Backend teams 4+ seats, 20-300 eng company, Postgres/MySQL | 4 | 4 | 4 | 3 | 15 | Sample: 5 of 7 paid. Reach via Postgres newsletters. Speed 3 because first run takes 25 minutes. |
| B. Small teams 1-3 seats | 2 | 4 | 1 | 4 | 11 | Sample: 1 of 5 paid; 40 USD per seat is little revenue. Easy to reach. |
| C. Regulated enterprise, many database types | 5 | 2 | 5 | 1 | 13 | Pain and budget high, but Liquibase and Flyway list 60+ and 70+ databases and Lattice has two plus SQLite beta; long cycles for a 3-person team. |

Primary: A. Secondary: C as a later enterprise path, only for Postgres/MySQL shops.

## Where they gather (all opened 2026-12-29)
Communities: https://platformengineering.org/ (platform engineers, matches the champion); https://www.pgconf.org/ (Postgres Conference 2027, April 21 to 23, San Jose, matches Postgres teams); https://news.ycombinator.com/ (developer discussion, general).
Newsletters and podcasts: https://www.postgresweekly.com/ (weekly Postgres newsletter since 2013); https://postgres.fm/ (weekly Postgres podcast); https://changelog.com/podcast (general developer podcast).
Search phrases to test (taken from the job post and competitor pages, not yet verified as high volume): "zero downtime schema migration postgres", "flyway vs liquibase vs atlas", "database change management CI/CD".
Tried but not opened: https://www.reddit.com/r/PostgreSQL/ and https://www.reddit.com/r/devops/ (bot challenge). https://changelog.com/gotime shows as inactive, https://dbweekly.com/ states it is no longer published; neither is listed.

## Disqualifiers
1. Teams that want a GUI only (Lattice is a CLI).
2. Oracle, SQL Server or other databases beyond PostgreSQL, MySQL and SQLite beta.
3. Solo developers on 1 to 3 seats with no review process (sample: 1 of 5 paid).
4. Teams that need SOC 2 or SSO now; the brief lists no such certification.
5. Schema managed only through an ORM with no SQL review (hypothesis).

## Validation questions
1. When did a migration last cause a lock or outage, and how long did it last?
2. Who approves a schema change today, and what do they look at?
3. Which tool runs migrations now, and what would make you switch?
4. What stopped you from reaching a first successful run (25 minutes in sample data)?
5. Who would sign for 40 USD per seat per month, and what proof do they need?

## Assumptions to test
Evidence-backed (sample only): seat count correlates with paying; activation days vary from 1 to 20. Everything else here is unvalidated: trigger events 1 to 5, the pain scores in the scorecard, that a platform title champions Lattice, and the search phrases.
