# Example run: Angle Picker

A recorded run of `/content-angle-picker` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We want a post about testing database migrations before production, but every post on this looks the same. Which angle should we take? Pick one and tell me what to build first.

## The result

# Angle picker: "how to test database migrations before production"

Run date 2026-12-29. Audience and channel assumed: search first, social second (not specified). Product and founder facts are based on sample data (Lattice is fictional). The search tool returned a synthesized summary, so the nine cited URLs were opened individually.

## 1. SERP angle map (9 pages opened)
| # | URL | Angle (few words) | Cluster |
|---|-----|-------------------|---------|
| 1 | https://encore.dev/articles/test-database-migrations | Four-check framework (empty replay, realistic data, locks, app tests), tied to the vendor's framework | Ultimate guide + vendor |
| 2 | https://www.c-sharpcorner.com/article/how-to-test-database-migration-rollbacks-before-production-deployment | Rollback testing in Entity Framework Core | Framework tutorial |
| 3 | https://www.c-sharpcorner.com/article/testing-database-migrations-against-production-like-data | Seven steps, production-like data, EF Core | Framework tutorial |
| 4 | https://www.scrydata.com/guides/database-migration-testing/ | Failure modes, five-step framework, then the vendor's CDC shadow database with traffic replay | Ultimate guide + vendor |
| 5 | https://qapractices.com/checklists/database-migration-testing-checklist/ | 50-point checklist | Checklist |
| 6 | https://digital-flame.ru/2025/12/25/java-dbmigrationtools-how-do-you-test-your-migrations-before-deploying/ | Interview-style "senior answer" | Interview Q&A |
| 7 | https://pythonz2h.com/chapter_10_databases_and_data_persistence/series_03_database_migrations_alembic/testing_migration_strategies | pytest sample files for Alembic | Framework tutorial |
| 8 | https://the-practical-developer.online/posts/testing-database-migrations-ci-cd/ | Four-stage CI pipeline: syntax, rollback, data audit, performance | CI tutorial |
| 9 | https://webcoderspeed.com/blog/scaling/database-migration-testing | Backward and forward compatibility, rollback tests | Short guide |

Saturated: "test against production-like data" (pages 1, 3, 4, 6, 8 all say it), "run the rollback", "automate in CI", checklists and framework-specific tutorials (three of nine).
Not taken (by headings and keyword search of page text, not a full read): a measured experiment with output. Page 8 gives a rule of thumb (8 s on 500k rows means about 800 s on 50 million rows) with no measurement behind it; that is a testable claim. Page 4 mentions a postmortem on its own site that was not opened, so postmortems are not verified as untaken. Page 4 already owns "shadow database" as a CDC replica with traffic replay; any shadow-related angle must be clearly different (a sampled copy, no replay).

## 2. Angles and scores
Scale 1 to 5 each. Effort: 5 = least effort. Total = D + E + A + P + F.

| # | Angle (lever) | Evidence source or status | Dist. | Evid. | Pull | Fit | Effort | Total |
|---|---------------|---------------------------|-------|-------|------|-----|--------|-------|
| A1 | "Empty tables always pass": the same migration on 0, 10k, 1M and 10M rows (measured experiment) | Experiment to run; preliminary local run below; PG docs https://www.postgresql.org/docs/current/sql-altertable.html | 5 | 4 | 4 | 4 | 3 | 5+4+4+4+3 = 20 |
| A2 | "Time it on 500k rows and multiply" is wrong (contrarian claim) | Page 8 states the rule; refutation is an experiment to run, not yet shown | 5 | 3 | 3 | 3 | 3 | 5+3+3+3+3 = 17 |
| A3 | The 11-minute ALTER: a lock postmortem (postmortem) | Founder transcript (sample), needs SME confirmation and logs | 4 | 2 | 4 | 5 | 4 | 4+2+4+5+4 = 19 |
| A4 | Pick the test by change type: add column, index, backfill, type change (decision framework) | PG docs for lock levels (opened) | 3 | 4 | 4 | 3 | 3 | 3+4+4+3+3 = 17 |
| A5 | Checklist built from design partner failures (checklist from real failures) | None yet: no failure data in sample files | 3 | 1 | 3 | 4 | 3 | 3+1+3+4+3 = 14 |
| A6 | Audit of migration tests in public repos (audit of mistakes) | None yet: audit not done | 4 | 1 | 3 | 2 | 1 | 4+1+3+2+1 = 11 |
| A7 | How a design partner cut risky migrations (migration story) | None yet: no partner story in sample files | 3 | 1 | 3 | 4 | 4 | 3+1+3+4+4 = 15 |
| A8 | What a bad migration costs vs ten minutes of rehearsal (cost analysis) | Only the founder's 11 minutes (sample); no cost data | 4 | 2 | 3 | 3 | 3 | 4+2+3+3+3 = 15 |

Audience pull is judgement, not measured: no search volume for this query was available. Weak signals from sample files: the zero-downtime post had 410 clicks in the last 90 days (search console sample). In the analytics sample, 2 of 3 signups whose first touch was that post activated and none paid; this is 10 rows in total and says almost nothing.

Preliminary run backing A1 (local, PostgreSQL 17.11, single run, laptop, not a benchmark): `ALTER TABLE ... SET NOT NULL` on a plain table took 91 ms with 0 rows, 613 ms with 100,000 rows and 1,646 ms with 2,000,000 rows. The numbers are noisy and not proportional to row count (possible causes such as cache and hint-bit effects were not investigated). Per the PG docs this statement scans the table under an ACCESS EXCLUSIVE lock. The real experiment needs a protocol (repeat runs, warm and cold cache, concurrent traffic) before any number is published.

## 3. Finalists

### A1: headline
"Empty tables always pass: what the same migration does at 0, 10 thousand, 1 million and 10 million rows"
Opening paragraph (draft; text in square brackets is a placeholder that may only be filled with results from the real experiment, and the whole opening is rewritten if the results do not support it): Your migration passed in CI. CI has an empty database. We ran the same statements on Postgres against tables of four sizes and recorded the lock each one took and how long it held it. [Name the statement and the measured hold time at 0 rows and at 10 million rows, from the results table.] Here are the numbers, the scripts, and a way to run the same test on your own worst table before you ship.
Evidence still needed:
- The experiment itself with a written protocol, on pinned Postgres versions (18 and 19 per the versioning page https://www.postgresql.org/support/versioning/), repeated runs, results in a table with the script in a repo.
- Lock type per statement from the docs, and from pg_locks during the run.
- A Lattice 1.0 shadow-run report on the same table (cannot be produced until 1.0 builds exist).
- Rule against page 8's linear extrapolation only if the data shows it fails; otherwise drop that claim.

### A3: headline
"The 11-minute ALTER: a postmortem of the migration that looked harmless"
Opening paragraph (draft; every bracket is unconfirmed sample material to be checked with the founder): The migration was one line. [It looked harmless and was reviewed.] [Tests ran on an empty or small database.] In production it took a lock on an [80-million-row] table and held it for [eleven minutes]. This is the timeline, the statement, and what we changed. [Timeline and fix to be supplied.]
Evidence still needed: founder confirmation, timeline and logs or metrics from the incident, permission to publish, the statement text, the fix. Without logs this angle cannot ship.

## 4. Recommendation
Recommend **A1** (total 20). Reason: no top-9 page shows measured output at several table sizes, the claim is runnable, and the product's rehearsal step is the natural remedy so the pitch is not forced.
Fallback: **A3** (total 19). Switch to A3 if the experiment on pinned versions shows no meaningful difference between small and large tables for the chosen statements (then A1 has no story), or if the experiment cannot be finished before the 1.0 launch window. Switch from A3 to A4 (needs no new data) if the founder cannot supply incident logs.
Do not choose A5, A7 or A8: no evidence exists for them.

## 5. Assets to create
- Experiment script: creates tables of four sizes, runs fixed statements, records lock type and duration, repeated N times. Owner: assign.
- Results dataset (CSV) and a chart of duration against rows. Owner: assign.
- Lock-queue diagram. Owner: assign.
- Lattice 1.0 shadow-run output on the same table. Owner: assign (blocked until 1.0 build).
- Founder confirmation of the outage facts and publication consent. Owner: assign.
