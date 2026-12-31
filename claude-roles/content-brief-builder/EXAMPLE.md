# Example run: Brief Builder

A recorded run of `/content-brief-builder` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We need to hand the zero-downtime Postgres migration post to a freelancer. Write a brief for it so she can start without a call. The target query is `postgres zero downtime migration`. Publish in about two weeks. Founder is the SME.

## The result

# Writer brief: zero-downtime Postgres migration (rewrite of an existing post)

Produced 2026-12-29 by following `content-brief-builder`. Product facts are based on sample data (Lattice is fictional). SERP and Postgres facts come from pages opened on 2026-12-29 and listed with URLs.

## Header block
- Target keyword: `postgres zero downtime migration`
- Search intent: informational and task-led. The searcher wants a safe, ordered way to change a live Postgres schema without blocking traffic.
- Reader (assumed, not given): a mid-level backend engineer who owns a production Postgres database and wants to ship one schema change today.
- Task the reader completes: add an index and a NOT NULL column to a large live table without blocking writes, with a rehearsal first and a rollback they have actually run.
- Length: 1,800 to 2,600 words excluding code (SERP pages in the table are est. 1,750 to 2,900 words including code; the post needs room for one worked example and one failure section).
- Deadline: publish date "to be assigned by the editor" (user said about two weeks; no date given). SME: Lattice founder, availability to be confirmed.
- Cannibalisation: `/blog/postgres-zero-downtime-migrations` already targets this query (sample: position 4.1 to 6.8). This brief REPLACES that page at the same URL. Do not publish a second page for the same query.

## SERP analysis (top 5 in the order the search tool returned them, opened 2026-12-29)
| # | URL | Format | Words (est.) | Date | Headings and notes |
|---|-----|--------|--------------|------|--------------------|
| 1 | https://wowsql.com/blog/postgres-schema-migrations-zero-downtime | Guide with two-session lock tests | 1,900 | 2026-12-26 | Lock modes, pg_locks, lock queue test, lock_timeout, CONCURRENTLY, NOT VALID. Tests on PG 17. |
| 2 | https://codzen.com/blog/zero-downtime-database-migrations-a-practical-postgresql-guide | Practical guide | 2,400 | 2026-12-01 | Expand and contract, safe vs unsafe operations, pre-flight checklist. Only 3 code blocks, no stated Postgres version. |
| 3 | https://encore.dev/articles/zero-downtime-migration | Concept article plus vendor section | 1,750 | updated 2026-12-22 | Expand-contract table, dual-write pitfalls, cutover checklist, then the vendor's own tool. No lock_timeout or NOT VALID. |
| 4 | https://6amdev.com/en/blog/zero-downtime-database-migrations | Worked example | 2,150 | 2026-11-06 | Column rename in three deploys, lock table, CONCURRENTLY, lock_timeout, batched backfill, common mistakes. |
| 5 | https://www.postgresql.fastware.com/blog/zero-downtime-database-migration-how-enterprises-do-it | Enterprise explainer | 2,900 | 2026-11-27 | Replication and cutover planning for server moves. No code, no lock_timeout. A different intent (moving servers). |

Table stakes (most of the five, checked by reading headings and searching page text): lock_timeout, CREATE INDEX CONCURRENTLY, NOT VALID then VALIDATE, expand-contract, batched backfill.
Gap this post fills: pages 3 and 4 give one line of advice to rehearse on staging with realistic data, and page 5 covers rehearsing a server cutover, but none of the five walks through a rehearsal with output (lock type, duration) or runs the rollback. (Based on headings and keyword search of page text, not a line-by-line read of all five.) Only 2 of the 5 mention a Postgres version at all (pages 1 and 4).

## Required sections (in this order)
1. Why a one-millisecond ALTER can take the app down. Purpose: the lock queue, in one diagram or two-session example. Hook with the founder's 11-minute lock story (sample), told without naming the product, only if the SME confirms it.
2. Prerequisites. Purpose: Postgres version, a table of at least 1 million rows, a test database, a place to run commands.
3. Rehearse first: run the change on production-sized data. Purpose: show lock type and duration before production. This is where the product may appear (see Pitch).
4. Make the change safely. Purpose: lock_timeout with retry, CREATE INDEX CONCURRENTLY, NOT NULL through a NOT VALID check, in that order, with output.
5. Roll back for real. Purpose: run the down migration in CI and show it working; explain why an unexecuted rollback is not a rollback.
6. When it fails and how to fix it. Purpose: an invalid index left by a failed CONCURRENTLY build, a lock timeout error, a stuck backfill; each with the error text and fix.
7. Next step. Purpose: a short checklist and one link to the migration rollback guide.

## Code requirements
- Language: SQL plus shell. Lattice commands only in section 3. Postgres pins: test on 18 and 19 (the versioning page lists 15 to 19 supported, 14 end of life since 2026-11-12). Re-check the current minor numbers on https://www.postgresql.org/support/versioning/ on the day of submission (18.7 and 19.0 on 2026-12-29).
- Lattice pin: the writer states the exact Lattice version tested; `go get lattice` and the `--safe` flag from the old draft are NOT verified and must be re-checked against the repo and docs before use.
- Repo: examples live in the unmaintained examples repo (sample); the writer should put runnable code in a new folder or gist and link it. Location to be assigned by the editor.
- Run-before-submit rule: every snippet is run on the pinned versions and the real output is pasted under it. Snippets that were not run are removed, not described as working.

## Sources and facts to verify (writer opens each; do not copy claims from the SERP table)
- https://www.postgresql.org/docs/current/sql-altertable.html : which ALTER TABLE forms take ACCESS EXCLUSIVE, NOT VALID and VALIDATE CONSTRAINT behaviour.
- https://www.postgresql.org/docs/current/runtime-config-client.html : lock_timeout default (0, disabled) and its scope.
- https://www.postgresql.org/docs/current/sql-createindex.html : CONCURRENTLY and invalid index behaviour on failure.
- https://www.postgresql.org/support/versioning/ : supported versions and current minors.
- Verify before stating: any statement about Flyway, Liquibase, Atlas or Alembic (open their current docs; none were verified for this brief), any speed claim about Lattice (the old draft says "fastest", which is unsupported and must go), the Lattice CLI syntax in 1.0.
- Stale items in the old post: "Postgres 14 is the newest" (false; 19 released 2026-11-19 per the versioning page), `go get lattice` install path, link to `/docs/old-cli`.

## SME questions the writer sends (founder)
1. Describe the outage that led to shadow run. Which statement, what table size, what lock, how long?
2. What does a shadow run catch that a CI run on an empty database does not? Give one real run with its output.
3. What do you want readers to do after this post, and which Lattice 1.0 behaviour may change before launch so we avoid documenting it wrongly?

## Acceptance checklist (reviewer ticks)
- [ ] Keyword `postgres zero downtime migration` appears in the title and the first 100 words.
- [ ] Every code snippet was run on the pinned versions; real output is pasted.
- [ ] Postgres and Lattice versions are stated in the prerequisites.
- [ ] Each factual claim about Postgres links to the official docs page opened by the writer.
- [ ] No unsupported claims ("fastest", "best"); no statements about other tools that were not checked.
- [ ] Includes a failure and fix section with real error text.
- [ ] The rollback is executed in the example, not only described.
- [ ] Lattice appears only in section 3 and the closing next step, each with an affiliation line ("written by the Lattice team").
- [ ] The old post is redirected or replaced at the same URL; no duplicate page.

## Pitch boundary
Allowed: section 3 (rehearsal with shadow run) and one sentence in the next step. Not allowed: product mentions in the intro, sections 4 to 6 (they must work with plain Postgres), comparisons with other tools.

## Metadata
- Working titles: (a) "Zero-downtime Postgres migration: rehearse it on production-sized data first"; (b) "How to run a zero-downtime Postgres migration without blocking writes"; (c) "Zero-downtime Postgres migrations: a tested playbook with rollback".
- Slug: `postgres-zero-downtime-migrations` (keep the existing slug and URL).
- Meta description (under 160 chars): "Run a zero-downtime Postgres migration safely: rehearse on real-sized data, use lock_timeout and concurrent indexes, and prove your rollback works." (147 chars)
- Internal links: `/blog/migration-rollback-guide`, `/docs/quickstart`, `/blog/alembic-autogenerate-pitfalls` (only if relevant to the writer's example).
