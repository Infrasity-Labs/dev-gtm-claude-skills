# Example run: Build Logs

A recorded run of `/reddit-build-logs` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Mara finished the shadow run work for Lattice 1.0. Turn her notes into a build log for r/PostgreSQL that teaches something even to people who will never use our tool.

## The result

# Build log: estimating a migration's duration on a sampled shadow copy (2026-12-29)

Source and product are FICTIONAL (build-notes-shadow-run.md; Lattice is a test product). Nothing below happened. The draft is for Mara Venn to read and approve before anyone posts it; it is not approved yet.

## 1. Source summary and gaps confirmed
Decisions: a shadow database from a 5 percent primary-key-hash sample plus referenced parent rows; poll pg_locks while the migration runs; scale measured time by the sample ratio. Dead ends: full dump and restore (38 min restore vs a 6 min migration), CREATE DATABASE ... TEMPLATE (needs no other sessions on the source), a 1 percent sample (bad index estimate, foreign key failures). Results: 4 test migrations on a 120M-row table (about 40 GB), Postgres 15, 8 vCPU, NVMe, estimate errors 0, 35, 9 and 11 percent under; after an index-specific adjustment, migration 2 improved from 35 to 8 percent under on that one table.
Gaps to confirm with Mara before posting (none guessed): the exact Postgres 15 minor version; the machine make; whether the 120M-row table has foreign keys in the test (the notes mention parent rows, so assumed yes); whether the adjustment factor may be shared. The draft states only what the notes state.

## 2. Angle
Problem: pre-merge migration checks need an estimate fast enough for CI. Options: full restore, template copy, sample. Chosen: sample. Result: mostly close, one 35 percent miss that taught us something.

## 3. Outline
Hook (who has the problem), context (stack and constraints), attempts and failures, solution with a snippet, measured results, still unsolved, what I would do differently.

## 4. Draft (first person for Mara Venn; about 560 words)
Title: Estimating how long a Postgres migration will take from a 5 percent sample: what failed, and a 35 percent miss

Disclosure: I work on Lattice, an open-source database migration tool. This post is about the technique; the tool is not linked.

I wanted to know, before merging a migration, how long it would run and whether it would wait on locks. It had to be fast enough to run in CI. Here is what I tried, what failed, and the numbers.

Setup: Postgres 15, one 8 vCPU machine with NVMe, a test table of 120M rows (about 40 GB).

Attempt 1: dump and restore the database into a scratch database. Restoring the big table took 38 minutes. The real migration took 6. A check that takes six times longer than the thing it checks is useless in CI.

Attempt 2: CREATE DATABASE ... TEMPLATE to copy it. This fails on a live source: no other sessions can be connected to the template database while it is copied (https://www.postgresql.org/docs/15/sql-createdatabase.html).

Attempt 3: a 1 percent row sample. The index estimate was far off, and foreign keys pointed at parent rows that were not in the sample, so inserts failed.

What I chose: a shadow database with a 5 percent sample picked by hashing the primary key (modulo 20), plus every parent row the sampled rows reference through foreign keys. I run the migration on the shadow copy, poll for waiting locks while it runs, and scale the measured time by the sample ratio.

The polling is only this (simplified from the real code):
```sql
SELECT l.pid, l.locktype, l.mode, l.granted, l.relation::regclass AS rel
FROM pg_locks l
WHERE NOT l.granted;
```
In pg_locks, granted = false means the process is waiting for a lock (https://www.postgresql.org/docs/15/view-pg-locks.html).

Results on four test migrations, same machine, minutes:
| migration | estimate | actual | error |
|---|---|---|---|
| add nullable column | 0.1 | 0.1 | 0% |
| create index on one column | 11.0 | 14.8 | 35% under |
| batched backfill (50,000 rows per batch) | 22 | 24 | 9% under |
| validate a CHECK constraint | 6.5 | 7.2 | 11% under |

The index build was the miss. A linear scale-up assumes work grows with row count, but an index build sorts, and sorting grows faster than linear, so a 5 percent sample flatters it. An adjustment for index builds brought that estimate to 13.6 minutes against 14.8 actual (8 percent under). I tuned it on this one table, so please do not treat it as validated.

Still unsolved: MySQL, where lock waits behave differently and I have no measurements; schemas with long foreign key chains, where the sample gets big; and replication lag, which I did not measure.

What I would do differently: measure on real tables of several sizes before choosing the sampling rate. I picked 5 percent after two failed attempts, not after a study.

How do you estimate migration time before running it? Have you seen a better way to sample than hashing the key?

Snippet status (outside the post): the query is simplified. We ran it for real on a local PostgreSQL 14.19 with a blocked ALTER TABLE and it returned the waiting AccessExclusiveLock row; the shadow pipeline itself was not run (it is fictional) and Mara must run the snippet on her own setup before the post goes up.

## 5. Disclosure line
"Disclosure: I work on Lattice, an open-source database migration tool. This post is about the technique; the tool is not linked." Placed near the top.

## 6. Series plan (3 posts, at least two weeks apart, each standalone; rules for posting cadence in r/PostgreSQL are not verified, so one post per two weeks at most)
1. This post: the sampled shadow copy and the 35 percent miss (earliest date: after Mara approves).
2. At least 2 weeks later: polling pg_locks during a migration, what a waiting lock looks like for each ALTER TABLE form (needs its own measurements).
3. At least 2 weeks after post 2: MySQL metadata locks on the same approach, only after the measurements exist (none yet; do not write it before).

## 7. Follow-up questions to be ready for (48 hours after posting)
- Why 5 percent and not another rate? (Answer: after two failed attempts; no study.)
- Does hashing the primary key keep the distribution of the data? (Not verified; ask Mara.)
- How were foreign key parents chosen when chains are long? (Unsolved item.)
- What was the index adjustment exactly, and does it hold on other tables? (Tuned on one table.)
- Is the tool open source and where is the code? (Reply with disclosure, link only if the rules allow.)

## Sources
build-notes-shadow-run.md (FICTIONAL), https://www.postgresql.org/docs/15/sql-createdatabase.html and https://www.postgresql.org/docs/15/view-pg-locks.html (opened 2026-12-29), local run of the query on PostgreSQL 14.19.
