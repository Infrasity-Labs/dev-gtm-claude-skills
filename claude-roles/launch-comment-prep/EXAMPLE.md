# Example run: Comment Prep

A recorded run of `/launch-comment-prep` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our Show HN for Lattice is scheduled around the 1.0 launch in about six weeks. Prep us for the HN comments: what will they ask, how do we answer, what numbers can we quote, and what do we say about Flyway, Liquibase, Atlas and Alembic?

## The result

# HN comment prep briefing for Lattice (hacker-news/comment-prep-2026-12-29.md)

Product data is FICTIONAL (Lattice sample) and labelled "sample" below. Hacker News threads and competitor pages were opened live on 2026-12-28. No commenter names are recorded; comments are paraphrased and referred to by thread and position. Scan order: section 4 answer cards, section 7 tone card.

## 1. Threads reviewed (URLs opened)
| # | URL | What it is | Posted | Top-level comments found | Taken |
|---|---|---|---|---|---|
| T1 | https://news.ycombinator.com/item?id=37752366 | pgroll launch: zero-downtime, reversible Postgres migrations (similar tool) | 2023-10-03 | 29 | all 29 (fewer than 30 exist) |
| T2 | https://news.ycombinator.com/item?id=30256256 | Atlas, "A Database Toolkit" (named competitor) | 2022-02-08 | 4 | all 4 |
| T3 | https://news.ycombinator.com/item?id=10145933 | Sqitch, database change management (similar tool) | 2015-08-31 | 10 | all 10 |
| T4 | https://news.ycombinator.com/item?id=12203959 | gh-ost, online schema migration for MySQL (similar category) | 2016-08-01 | 7 | all 7 |
| T5 | https://news.ycombinator.com/item?id=12804466 | Rambler Show HN: simple SQL schema migration tool (similar tool) | 2016-10-27 | 10 | all 10 |
| T6 | https://news.ycombinator.com/item?id=45602676 | Discussion: Liquibase still says "open source" after a licence switch (named competitor, extra, not a launch) | 2025-10-16 | 28 | all 28 |

Finding: migration-tool launches on HN draw small threads. Five launches gave 60 top-level comments, not 150, so the "first 30" rule was capped by what exists. Total counted: 88 top-level comments (60 from launches, 28 from the licence discussion). Nested replies were read for context but not counted. Older threads (2015 to 2023) show durable themes but not necessarily today's mood.

## 2. Theme counts (one tag per comment, my judgement)
| Theme | T1 | T2 | T3 | T4 | T5 | T6 | Total |
|---|---|---|---|---|---|---|---|
| Alternatives (vs named tools, "does it fit my current tool") | 9 | 1 | 5 | 2 | 6 | 6 | 29 |
| Licensing and business model | 1 | 0 | 0 | 0 | 0 | 21 | 22 |
| Architecture (how it works, edge cases, team workflow) | 8 | 0 | 3 | 2 | 0 | 0 | 13 |
| Usefulness (why, feature wishes, production readiness) | 4 | 1 | 2 | 0 | 2 | 0 | 9 |
| Criticism of the pitch (unclear, naming, format) | 5 | 2 | 0 | 2 | 0 | 0 | 9 |
| Other (praise, unrelated) | 2 | 0 | 0 | 1 | 2 | 1 | 6 |
| Performance | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Security | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Total | 29 | 4 | 10 | 7 | 10 | 28 | 88 |

Performance and security had zero top-level comments in these threads. Do not assume they will stay zero: a tool that runs a shadow copy invites "what does this cost and what data does it copy" questions, and Lattice has no benchmark. Section 6 says what not to cite.

Without T6 (launches only, 60 comments): alternatives 23, architecture 13, usefulness 9, criticism 9, licensing 1, other 5. The licence theme comes almost entirely from one thread about a licence change, so it is a conditional risk, not a baseline.

## 3. Ten most common questions (ranked by theme weight and repeat patterns)
1. How is this different from Flyway, Liquibase, Atlas, Alembic or my current tool? (alternatives, 29)
2. Is it really open source, what do I pay for, will the licence change? (licensing, 22)
3. How does it work underneath, and what are the edge cases? (architecture, 13)
4. Do I need to write undo scripts, and what does automatic rollback really do? (architecture and usefulness: the "value of undoable migrations" debate in T1, the down-section debate in T5)
5. Which databases and versions are supported? (T1 version floor, T4 managed-service limits, T1 SQLite ask, T5 multi-database)
6. Can it sit next to the tool or ORM I already use? (T1 asks about Alembic twice)
7. Is it ready for production, why should I trust it? (T1 trust and "ready for prod", T3 production deployment pain)
8. How does it behave with branches and several developers? (T3 merge conflicts in the plan file)
9. What format are migrations in, plain SQL or a custom format? (T1 JSON turn-off, T5 plain SQL praise)
10. I cannot tell what it does from the README, and the name is confusing. (T2 "what exactly does it do", name clash)

## 4. Ten answer cards
Format: Short answer (two sentences) / Support / Known weakness / If challenged. "Sample" means from `product-brief.md`.

**1. How is this different from Flyway, Liquibase, Atlas, Alembic?**
- Short: Flyway and Atlas list more supported databases than we do (their pages, section 5). Lattice's difference is that it plans a migration, runs it in a shadow copy, and shows lock risk and estimated duration before applying (sample).
- Support: sample; competitor facts in section 5 with URLs.
- Weakness: Atlas also advertises lock and data-loss flagging (section 5). Do not claim that nobody else warns about locks.
- If challenged: "Fair point. If you need Oracle or SQL Server today, use Flyway or Atlas. I would like you to try ours on a staging copy and tell us where the lock estimate is wrong." [Engineer: confirm how accurate the estimate is.]

**2. Is it really open source? What is paid?**
- Short: The core is Apache-2.0 (sample). Lattice Cloud, hosted dashboards, approvals and an audit log, is paid at 40 USD per seat per month, with a 3-month pilot at a flat 600 USD (sample).
- Support: section 5 (open-source and business model answer).
- Weakness: a hosted paid product next to an open core will draw "what stops you moving features to paid". [Founder: write the line you will hold.]
- If challenged: state the licence, link the LICENSE file, and do not promise anything the founder has not decided.

**3. How does it work, what are the edge cases?**
- Short: Lattice plans the migration, runs it in a shadow copy, reports lock risk and estimated duration, then applies it with automatic rollback if checks fail (sample). [Engineer: how the shadow copy is made, what it costs on a large table, which statements the lock model covers.]
- Support: sample only; no architecture document was supplied.
- Weakness: unknown, and that is the main hole in this briefing. Every architecture detail beyond the sample sentence is "ask the engineer".
- If challenged: "I do not know that yet, I will check and come back to this thread." Then actually come back.

**4. Do I need undo scripts? What does rollback do?**
- Short: Lattice applies a migration and rolls it back automatically if its checks fail (sample). Whether it also supports hand-written down migrations is [ask the engineer].
- Support: sample. In T5 commenters split between "most migrations do not need a down step" and "you do not want to improvise a revert during an outage"; both sides are reasonable.
- Weakness: automatic rollback of schema changes probably depends on the database. A commenter in T5 said that PostgreSQL, SQL Server and DB2 have transactional DDL while MySQL and Oracle commit implicitly; that is a forum comment, not a page I verified, so treat it as a prompt for the engineer, not a fact to cite. [Engineer: what does rollback do on MySQL?]
- If challenged: concede that rollback of data changes is different from rollback of schema changes; do not claim "safe".

**5. Which databases and versions?**
- Short: PostgreSQL and MySQL are supported and SQLite is in beta (sample). Minimum versions: [ask the engineer].
- Support: sample.
- Weakness: T1 shows that a version floor draws a question, and T4 shows managed services (for example hosted MySQL) draw "does it work there". [Engineer: managed-service support.]
- If challenged: list what is tested, not what should work.

**6. Can it work with my current tool or ORM?**
- Short: [Ask the engineer] whether Lattice can run alongside an existing migration tool or import its history. Say "not yet" if that is the answer.
- Support: none supplied; Alembic is a SQLAlchemy-bound tool (section 5), so Python shops will ask.
- Weakness: no migration path is documented in the brief.
- If challenged: offer the honest alternative: run it on a staging copy first.

**7. Is it production ready? Why trust it?**
- Short: There are 11 design partners (sample) and the core is open source so you can read it. I will not claim "production grade"; here is what has and has not been run. [Engineer: what is tested on real databases.]
- Support: sample. Do not cite stars as proof (section 6).
- Weakness: seed stage, 3 people; the shadow run feature is the headline of the 1.0 release and may not be proven at scale.
- If challenged: ask which failure mode worries them and answer that one.

**8. Branches and several developers?**
- Short: [Ask the engineer] how migration ordering works with parallel branches. Do not guess.
- Support: two of the ten T3 comments complained about merge conflicts in another tool's plan file, so expect this.
- Weakness: unknown.
- If challenged: "I do not know yet. I will test two parallel branches and post what happens."

**9. Plain SQL or a special format?**
- Short: [Ask the engineer] what migrations look like (the brief says users "write migration" but not in what format).
- Support: T5 shows a plain-SQL tool being praised; T1 shows a JSON format turning some people away.
- Weakness: unknown; a DSL will be criticised, plain SQL will draw "what about portability".
- If challenged: answer the narrow point, then say what you do not support.

**10. What is it, exactly? (and the name)**
- Short: Lattice is a command line tool that checks a database migration on a shadow copy before applying it. The one-sentence version should be the first line of the README and the first comment.
- Support: Show HN draft first comment.
- Weakness: the quickstart takes about 25 minutes to a first run (user reports, sample), so "try it and see" is expensive today.
- If challenged on naming: accept it; a naming complaint is not worth a long reply.

## 5. Open-source and business model answer, and competitor cards
**Open-source and business model answer (sample facts only).**
- Why the licence: [founder to state why Apache-2.0]. Do not guess a rationale.
- What is paid: Lattice Cloud (hosted dashboards, approvals, audit log) at 40 USD per seat per month; pilot of 3 months at a flat 600 USD.
- How sustained: seed stage, founder-led sales, 3 people, 11 design partners (all sample).
- Why this matters: T6 (28 comments, 21 about licensing) shows how HN reacts to a licence change. A commenter pattern: "source available" being called "open source" drew the most replies. The answer to "will you ever relicense" is a founder decision; only say what you will actually commit to.

**Competitor comparison cards (facts read on pages opened 2026-12-28)**
- Flyway. Source: https://documentation.red-gate.com/flyway (page last updated 26 June 2026). Facts: command line on Windows, macOS, Linux and docker; migrations in SQL or Java; commands include Migrate, Validate, Undo, Check and Snapshot; databases listed include Oracle, SQL Server, MySQL, PostgreSQL, MongoDB, Cassandra; has a Desktop GUI. Where Flyway wins: breadth of databases and Java migrations. Not verified: edition limits (which commands need a paid edition), what Check does. Do not say Flyway lacks a dry run.
- Liquibase. Source: https://www.liquibase.com/blog/liquibase-community-for-the-future-fsl (dated 30 September 2025). Facts: Community moves to the Functional Source License from version 5.0; free to use in production; third parties cannot commercialise it competitively; each release reverts to Apache 2.0 after two years; Liquibase's own FAQ says FSL is not an open source licence; contributors sign a CLA; an enterprise edition, Liquibase Secure, is commercial. Where Liquibase wins: it states millions of Community downloads (their own claim). Lattice contrast: Apache-2.0 core (sample). Say it once, without gloating.
- Atlas. Source: https://atlasgo.io/ (home page shows release v1.4, blog dated 2026-11-17). Facts: "Terraform for databases"; engineers and agents edit the schema as code, Atlas plans and tests every change and flags data loss, locks and breaking changes; declarative or versioned; the list of supported databases is long (PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, Snowflake, SQLite and more). Where Atlas wins: database breadth, schema-as-code workflow, CI integration. Overlap: it also flags locks. Not verified: whether it runs changes against a copy.
- Alembic. Source: https://alembic.sqlalchemy.org/en/latest/ (docs 1.20.1 shown; changelog lists 1.21.0). Facts: "a lightweight database migration tool for usage with the SQLAlchemy Database Toolkit for Python"; autogenerate, downgrade, branches and batch mode for SQLite are documented. Where Alembic wins: native fit for Python and SQLAlchemy projects, autogenerate. Lattice contrast: a single Go binary, no Python runtime (sample); whether Lattice can read an Alembic history is [ask the engineer].

## 6. Number sheet
Citable figures:
| Figure | Source | Date |
|---|---|---|
| Apache-2.0 core licence | sample brief | undated sample |
| PostgreSQL and MySQL supported, SQLite beta | sample brief | undated sample |
| Go single binary | sample brief | undated sample |
| 40 USD per seat per month (Lattice Cloud); 3-month pilot at flat 600 USD | sample brief | undated sample |
| 3 people, 11 design partners | sample brief | undated sample |
| About 25 minutes to a first successful run (user reports) | sample brief | undated sample |
| Liquibase 5.0 uses FSL, reverts to Apache 2.0 after two years | Liquibase blog URL in section 5 | 2025-09-30 |
| Alembic docs version 1.20.1 | Alembic URL in section 5 | read 2026-12-28 |
| Atlas v1.4 release note | Atlas URL in section 5 | 2026-11-17 |

Do-not-cite list: any benchmark or speed figure (none exists); "safest", "zero downtime", "no risk"; GitHub stars (1,900, sample) as proof of quality; the funnel numbers (5,200 docs visits, 310 signups, 42 activated, 6 paying teams) as proof of adoption; anything about the 1.0 "shadow run" feature until it ships; any competitor limitation not read on their pages; Atlas customer logos; Liquibase download counts as a fact (their claim).

## 7. Tone card
- Disagree politely: restate their point in one clause, then give one fact. "I see it differently on lock risk, here is what we measured" only if measured.
- Concede: say "you are right" in the first sentence when they are, then say what you will change or check. Concede on database breadth immediately.
- Hostile comment: reply once, calmly, to the technical part only, then stop. Do not reply to personal attacks; flag and move on (the guidelines say to flag egregious comments, not feed them).
- Do not know: "I do not know yet. I will find out and post here." Then post the answer.
- Always: be in the thread yourself; do not ask anyone to upvote or comment; do not reply from other accounts.

## 8. Questions for the engineer
1. How is the shadow copy created and what does it cost on a 100 GB table?
2. What statements does the lock-risk model cover and how accurate is the duration estimate?
3. Are hand-written down migrations supported, and what does automatic rollback do on MySQL?
4. Minimum PostgreSQL and MySQL versions; managed services (RDS and similar)?
5. Can Lattice adopt an existing Flyway, Alembic or Liquibase history?
6. How are parallel branches ordered?
7. What is the migration file format?
8. Is "shadow copy run" available today, or is it the 1.0 "shadow run" feature?
