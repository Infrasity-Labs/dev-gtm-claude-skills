# Example run: One-Liner Tester

A recorded run of `/gtm-one-liner-tester` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> I'm the founder of Lattice. When I explain it, people say 'so what is it, another Flyway?'. Our site says 'the next-gen platform for seamless database migrations' and nobody gets it. Can you test some one-liners and tell me which one to use on the homepage, in cold emails and when I introduce us at a meetup? I do not have time for a survey, so tell me how to check it fast.

## The result

# One-liner test: Lattice (positioning/one-liner-tester-2026-12-29.md)

Based on sample data (Lattice is fictional). Competitor wording comes from pages opened on 2026-12-29. ICP was not supplied, so the assumption is the buyer in the brief: backend engineers and platform leads at companies with 20 to 300 engineers.

## 1. Five facts

| Fact | Answer | Status today |
|---|---|---|
| Who it is for | Backend engineers and platform leads on PostgreSQL or MySQL (SQLite is beta) | Brief |
| Job they hire it for | Ship a schema change without a lock incident. In the call, Dev Rao said "the reviewer could not see the lock risk from the SQL" (sample) | Transcript (sample) |
| What it replaces | Hand-reviewed SQL scripts run in a fixed window plus a checklist (sample: "Flyway script, a reviewer reads the SQL") | Transcript (sample) |
| Single mechanism | Plans a migration, runs it in a shadow copy, shows lock risk and estimated duration, applies with automatic rollback if checks fail | Brief, "What it does". Open question: the brief also says Lattice 1.0 (six weeks out) adds a "shadow run" feature. If the shadow copy step only ships in 1.0, candidates that name it are not true today. See the true-today notes below. |
| Proof today | 1,900 GitHub stars, 11 design partners, 6 paying teams (sample numbers) | Brief |

## 2. Competitor vocabulary (pages opened 2026-12-29)

| Tool | Words they use | URL |
|---|---|---|
| Atlas | H1 "The safest way to change a database." Body "Atlas is Terraform for databases ... plans and tests every change and flags data loss, locks, and breaking changes." | https://atlasgo.io/ |
| Liquibase | H1 "Govern Every Database Change. Human or AI." Title "Database Change Governance Platform" | https://www.liquibase.com/ |
| Flyway (Redgate) | "Database migrations made easy", "the industry standard", "Plain SQL" | https://www.red-gate.com/products/flyway/community/ (flywaydb.org redirected here) |
| Alembic | "a lightweight database migration tool for usage with the SQLAlchemy Database Toolkit for Python" | https://alembic.sqlalchemy.org/en/latest/ |

Notes: "migration" and "database change" are the shared nouns. "Safest", "govern", "as code" and "made easy" are taken or generic, so avoid them. Atlas already says it flags locks, so "shows lock risk" alone is not unique to Lattice. Whether any competitor runs a rehearsal in a shadow copy is not verified (the sample deck claims "only one with shadow run", which was not checked and is not used here).

## 3. Ten candidates (5 formulas, two each)

| # | Formula | Candidate | Words |
|---|---|---|---|
| C1 | For X who Y, it does Z | For backend teams on Postgres or MySQL: a migration tool that rehearses every change in a shadow copy first. | 19 |
| C2 | For X who Y, it does Z | For platform leads who own uptime, Lattice shows a migration's lock risk and duration before it is applied. | 18 |
| C3 | X without the Y | Database migrations without the lock-risk surprise. | 6 |
| C4 | X without the Y | Postgres and MySQL schema changes without the manual rollback. | 9 |
| C5 | The Z for X | The migration tool that shows lock risk before you apply. | 10 |
| C6 | The Z for X | The safe way to run database migrations. | 7 |
| C7 | Before and after | Reviewers guess lock risk from SQL. Lattice runs the change in a shadow copy and shows the risk. | 18 |
| C8 | Before and after | Stop finding lock risk in production. Find it in a shadow copy first. | 13 |
| C9 | Verb-first | Plan, rehearse and apply Postgres and MySQL migrations, with automatic rollback if checks fail. | 14 |
| C10 | Verb-first | Run Postgres and MySQL migrations in a shadow copy first, then apply them with automatic rollback. | 16 |

## 4. Score table (0 to 2 per test, max 12)

Tests: Buyer = names the buyer. Job = names the job. Cat = says what it is in a word the buyer uses. Diff = one differentiator (2 = exactly one specific mechanism, 1 = vague or shared with a competitor, 0 = none). Plain = no jargon or superlatives. True = true today (1 means a promise stronger than the brief supports).

| # | Buyer | Job | Cat | Diff | Plain | True | Total |
|---|---|---|---|---|---|---|---|
| C1 | 2 | 1 | 2 | 2 | 2 | 2 | **11** |
| C2 | 2 | 2 | 1 | 1 | 2 | 2 | 10 |
| C3 | 0 | 1 | 2 | 1 | 2 | 1 | 7 |
| C4 | 1 | 2 | 1 | 0 | 2 | 2 | 8 |
| C5 | 0 | 1 | 2 | 1 | 2 | 2 | 8 |
| C6 | 0 | 1 | 1 | 0 | 0 | 1 | 3 |
| C7 | 1 | 1 | 0 | 2 | 2 | 2 | 8 |
| C8 | 0 | 2 | 0 | 2 | 2 | 2 | 8 |
| C9 | 1 | 1 | 2 | 1 | 2 | 2 | 9 |
| C10 | 1 | 1 | 2 | 2 | 2 | 2 | 10 |

Why the odd ones scored low: C6 could be pasted onto Atlas's own "safest way to change a database" (Plain 0, Diff 0). C3 over-promises ("without the surprise") beyond what the brief shows. C4 names a feature (auto rollback) that is table stakes in its own right, so no differentiator. C7 and C8 never say what the product is.

True-today caveat: every candidate that names the "shadow copy" or "rehearse" (C1, C7, C8, C9, C10) scores True 2 only if the shadow copy step ships today. The brief lists it under "What it does" so it is treated as shipped. Confirm with the founder before publishing. If it ships only in 1.0, C1 and C10 drop to 9 and 8, and the shadow-free candidates are weak (C2 scores 10 but fails the cold read, C4 and C5 score 8), so rewrite the candidates around "lock risk and duration" instead of using any of these as is.

## 5. Cold read test (top 3: C1, C2, C10)

Simulation only: a skeptical backend engineer with five seconds, written by Claude, not a real person.

| Candidate | What they think it is | Who it is for | What they ask next | Verdict |
|---|---|---|---|---|
| C1 | A migration tool, like Flyway, that tests changes on a copy before applying | Backend teams on Postgres or MySQL (that is me) | "A copy of what, my production data? How long does the copy take? Does it read my existing migration files?" | Pass. Interpretation correct. Watch-out: "shadow copy" may be read as production data. In the sample call the customer said "we cannot give you production data", so clarify "copy of your schema" if that is true. |
| C2 | A linter that predicts lock risk, like Squawk or `atlas migrate lint` | Platform leads | "Is this static analysis? Does it also run the migration?" | Fail. It reads as a linter, not a migration tool, so the category is misread. Dropped. |
| C10 | A migration runner with a safety net | Anyone on Postgres or MySQL (buyer not named) | "What are the checks? Does it replace Flyway or sit on top?" | Pass. Correct but the audience is unclear. |

## 6. Winner, backup and lengths

Winner: **C1**, 11 of 12, 19 words.

> For backend teams on Postgres or MySQL: a migration tool that rehearses every change in a shadow copy first.

Backup: **C10** (10 of 12, passed cold read): "Run Postgres and MySQL migrations in a shadow copy first, then apply them with automatic rollback." Both the winner and the backup depend on the shadow copy being shipped today.

| Length | Version (use) |
|---|---|
| 10 words | Postgres and MySQL migrations, rehearsed in a shadow copy first. (conference badge, email subject) |
| 20 words (19) | For backend teams on Postgres or MySQL: a migration tool that rehearses every change in a shadow copy first. (homepage hero subhead, email opener, meetup intro) |
| 50 words (50) | Lattice is an open-source migration tool for backend teams on PostgreSQL and MySQL. It plans each schema change, rehearses it in a shadow copy, shows lock risk and estimated duration, then applies it with automatic rollback if checks fail. Single Go binary, Apache-2.0 core, and hosted approvals in Lattice Cloud. (docs intro, directory listings) |

## 7. Field test script (15 minutes, not yet run)

Nothing here was tested on real people. The scores and cold reads above are a simulation by Claude and prove nothing about real buyers.

1. Find 5 backend or platform engineers who have not seen Lattice (meetup, a Slack community you belong to, ex-colleagues). Tell them it is a 15 second test.
2. Show C1 on a screen or a message for 5 seconds. Hide it.
3. Ask: "What does it do? Who is it for? What would you compare it to?" Write down their exact words.
4. Count a person as right if they say a migration tool and mention trying changes before production. Record N of 5.
5. Pass bar: 4 of 5 right. If fewer, run the same test on C10, then C9. Note any word they stumble on ("shadow copy" is the likely one) and ask what they would call it.
6. Log the answers next to the date in this file.
