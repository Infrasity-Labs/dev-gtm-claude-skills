# Example run: Persona Notes

A recorded run of `/devrel-persona-notes` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We keep writing for 'developers'. From what we know, who are we really talking to? Give me working personas I can aim content and talks at.

## The result

# Persona notes: Lattice (working notes, based on sample data, all fictional)

Date: 2026-12-29. Tags: E(ref) = evidence from a sample file, A = assumption. Refs: INT-1 Priya, INT-2 Marcus, INT-3 Dana (interview-notes.md); BRIEF (product-brief.md); DC (community-export.md). Three personas, one per interview role. No persona was added for a role without evidence (for example a VP engineering has no interview, so none is written).

## Persona 1: Hands-on backend engineer (evidence: INT-1)

- Seniority: backend engineer. E(INT-1)
- Company size band: about 60 people, fintech. E(INT-1)
- Stack: Postgres, migrations run from CI with Flyway. E(INT-1)
- Reports to: not stated in the inputs. A: a team lead.
- Role in a deal: user and influencer; can install open source tools without asking, but paying needs the platform lead. E(INT-1)
- Job to be done: "When I run a schema change on a large production table, I want to know how long it will take and what it will lock, so I can avoid an outage." E(INT-1: an ALTER TABLE held an exclusive lock for 11 minutes on a 400 GB table and the payments API timed out; "I never know how long a migration will take until it is already running.")
- Trigger: a production incident caused by a migration. E(INT-1)
- Current workaround: reads SQL in pull requests; tried a staging copy but staging is 5 percent of production size so timings were useless. E(INT-1)
- Top 3 pains: (1) cannot estimate migration duration beforehand E(INT-1); (2) nobody can tell which statements lock E(INT-1); (3) staging data is too small to trust timings E(INT-1).
- Must see to try: A: a result in about 30 minutes or less and no sales call (the 30 minute figure is Marcus's, see persona 2; whether Priya shares it is not tested). The open source licence matters because she can install without approval. E(INT-1, BRIEF)
- Objections and trust signals: A: will want to see lock risk shown on a table of realistic size; will trust a result from a copy of production over a claim.
- Where they learn: unverified for this persona; see the channel check below.
- Message and content fit: headline "See the lock before you run the migration"; format a tutorial on a first safe Postgres run plus a short demo; channel: GitHub and Discord (named in DC; fit is A).

## Persona 2: Platform lead (evidence: INT-2)

- Seniority: platform lead. E(INT-2)
- Company size band: about 140 people, logistics. E(INT-2)
- Stack: MySQL and Postgres, owns the deploy pipeline for 9 teams. E(INT-2)
- Reports to: not stated. A: head of engineering or VP engineering (BRIEF names these as decision makers, so the link is A).
- Role in a deal: buyer or co-buyer (BRIEF: decision maker is head of platform or VP engineering). E(BRIEF)
- Job to be done: "When teams change schemas on tier-one services, I want an approval step and an audit trail, so I stop getting paged and can show who changed what." E(INT-2: gets paged; spreadsheet and Slack channel today)
- Trigger: being paged when a team's migration goes wrong. E(INT-2)
- Current workaround: a spreadsheet and a Slack channel for approvals; "write a down migration and hope", with down migrations rarely tested. E(INT-2)
- Top 3 pains: (1) no approval step or audit trail E(INT-2); (2) rollback is untested down migrations E(INT-2); (3) tools whose setup takes more than a day E(INT-2).
- Must see to try: a result in under 30 minutes: "If it takes me more than 30 minutes to see a result I move on." E(INT-2). Cloud pilot terms (3 months, flat price) are in BRIEF; whether they appeal is A.
- Objections and trust signals: setup effort E(INT-2); A: wants references from similar sized teams (not tested).
- Where they learn: not stated in the inputs. A: peers and vendor-neutral communities. To verify.
- Message and content fit: headline "Approvals and an audit trail for schema changes, without a spreadsheet"; format a comparison or checklist plus a pilot page; channel: not verified, a talk at a platform engineering event is a candidate (see event shortlist skill).

## Persona 3: ORM-bound app developer (evidence: INT-3)

- Seniority: staff engineer. E(INT-3)
- Company size band: about 25 people, SaaS startup. E(INT-3)
- Stack: Postgres, some SQLite in tests, Python with Alembic. E(INT-3)
- Reports to: not stated. A: a CTO or founder.
- Role in a deal: user and influencer. A (small company; no buyer evidence).
- Job to be done: "When I change the schema in a Python app, I want migrations I do not have to hand edit, so I can trust what runs in production." E(INT-3: autogenerate misses things, hand edits most revisions)
- Trigger: autogenerated revisions missing changes. E(INT-3)
- Current workaround: hand edits revisions. E(INT-3)
- Top 3 pains: (1) autogenerate misses things E(INT-3); (2) could not tell whether Lattice replaces the ORM tool or sits beside it E(INT-3); (3) lost 15 minutes at the config path in quickstart step 3 E(INT-3).
- Must see to try: a single binary (liked) E(INT-3); a quickstart that works. E(INT-3)
- Objections and trust signals: unclear relationship to the ORM tool E(INT-3). Would speak at a local meetup about "boring migrations" if helped with slides E(INT-3), a sign of an advocate, though not a buyer.
- Where they learn: a local meetup E(INT-3); other channels not stated.
- Message and content fit: headline "Lattice next to Alembic, not instead of it"; format a comparison and a walkthrough; channel: a local Python meetup E(INT-3), GitHub Discussions (below).

## Channel check (step 5, real pages opened)

- The inputs name Discord, GitHub issues, a conference, and a local Python meetup. Everything else is to verify.
- Alembic documents GitHub Discussions as the place for user issues and discussion of bugs and features: https://alembic.sqlalchemy.org/en/latest/front.html (opened). This supports GitHub Discussions as a channel where persona 3 might ask questions; that persona 3 actually uses it is A.
- PostgreSQL lists mailing lists, local user groups, Planet PostgreSQL blogs and events as its community channels: https://www.postgresql.org/community/ (opened). These are candidate channels for personas 1 and 2; usage by our personas is A.

## Comparison table

| | Hands-on backend engineer | Platform lead | ORM-bound app developer |
|---|---|---|---|
| Job | Know duration and locks before running E(INT-1) | Approvals and audit trail across teams E(INT-2) | Trustworthy migrations without hand edits E(INT-3) |
| Trigger | Production incident E(INT-1) | Gets paged E(INT-2) | Autogenerate misses changes E(INT-3) |
| Objection | A: wants proof on realistic table size | Setup over a day E(INT-2) | Replace or sit beside the ORM tool E(INT-3) |
| Content fit | First safe run tutorial, shadow run demo | Pilot page, approvals checklist | Alongside-Alembic comparison |

## Validation list (cheapest ways to test the assumptions)

1. Add two survey questions (role, where you learn about tools) to the next survey and compare answers with the A tags on channels.
2. Run 3 more interviews: 1 VP engineering or head of platform (to test the buyer link in persona 2), 1 Alembic or Django user, 1 engineer who has never heard of Lattice. Use the interview guide skill.
3. Check the CRM or signup list for role and company size fields and count how many signups map to each persona; if the fields are missing, add one optional field to signup.
