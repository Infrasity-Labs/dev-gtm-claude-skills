# Example run: Answer Pages

A recorded run of `/cmo-answer-pages` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write a page chatbots will cite for 'how do I run a Postgres migration without locking the table'. It is the top gap from our citation analysis.

## The result

# Answer page draft: Postgres migration without locking (FICTIONAL product Lattice, sample data)

Date: 2026-12-29. Author affiliation: this draft is written for Lattice (fictional); the page discloses it.

## Page metadata
- Title (46 chars): Run Postgres migrations without locking tables
- Description (153 chars): How to run a PostgreSQL schema migration without blocking queries: lock_timeout, online DDL, batched backfills and expand-contract, with a tested script.
- Slug: /guides/postgres-migration-without-locking (proposed; no URL convention was provided)
- FAQ schema candidates: the 5 FAQ questions on the page (FAQPage markup, each answer matching the visible text).
- Internal links to add (proposed, fictional site): /docs/quickstart, /docs/shadow-run (once 1.0 ships), /blog (a post on migration rollbacks, if one exists among the 14 posts; not verified).

---

# How do I run a Postgres migration without locking the table?

> **Facts box.** Covers: PostgreSQL schema changes that avoid long blocking locks. Date: 2026-12-29. Product version: Lattice 1.0 is pre-release, from brief (shadow run feature due in about six weeks; FICTIONAL product). SQL tested on PostgreSQL 17.11. Author disclosure: written by the marketing team at Lattice. Sources: listed at the end of this page.

**Short answer.** Most schema changes in PostgreSQL need a lock that queues behind running queries and blocks everything behind it, so the safe pattern is to set `lock_timeout` so the migration gives up fast, use the online form of each statement (`CREATE INDEX CONCURRENTLY`, `ADD CONSTRAINT ... NOT VALID` then `VALIDATE CONSTRAINT`), and backfill in small batches. When a column must really change shape, add the new one next to the old one and switch over in steps (expand and contract).

Lattice, an open source migration tool made by the author's employer, can rehearse a migration in a shadow copy and report lock risk before you apply it, but the techniques below work with plain SQL and any tool.

## Why does a quick ALTER TABLE block my whole app?
`ALTER TABLE` takes an ACCESS EXCLUSIVE lock unless its documentation says otherwise, and that lock conflicts with every other mode, including plain reads. If one long query is running, the migration waits for it, and every new query then queues behind the waiting migration. So a statement that needs milliseconds can stall traffic for as long as the oldest transaction runs. (Sources: PostgreSQL docs on explicit locking and ALTER TABLE; andriiboyko.com.)

## How do I make the migration give up instead of queueing?
Set `lock_timeout` for the migration session. PostgreSQL aborts any statement that waits longer than that to acquire a lock, and the default of zero disables the limit. A failed attempt can be retried in a quieter moment. The 2 second value below is an example, not a recommendation for your workload.

## Which online technique replaces each risky statement?
| Risky statement | Why it hurts | Safer form | Source |
|---|---|---|---|
| `CREATE INDEX` | blocks writes while it builds | `CREATE INDEX CONCURRENTLY` (cannot run inside a transaction block) | PostgreSQL CREATE INDEX docs |
| `ADD CONSTRAINT CHECK` | scans the table under a strong lock | add it `NOT VALID`, then `VALIDATE CONSTRAINT` (SHARE UPDATE EXCLUSIVE lock) | PostgreSQL ALTER TABLE docs |
| `SET NOT NULL` | needs a full table scan to verify | validate a CHECK first, then set NOT NULL, as described by ferdousazad.com (not confirmed in the PostgreSQL docs by this author) | see flags |
| Backfill with one big `UPDATE` | holds row locks for the whole run | update in small batches | andriiboyko.com |
| Change a column type in place | rewrites the table | expand and contract: new column, dual write, backfill, switch reads, drop old | zyvop.com, andriiboyko.com |

## What does a minimal working migration look like?
This script ran end to end on PostgreSQL 17.11 on 2026-12-29 against a 200,000 row test table, with no errors (the run proves the statements are valid, not that they are fast on your data; no concurrent traffic was simulated).

```sql
SET lock_timeout = '2s';           -- example value
SET statement_timeout = '15min';

ALTER TABLE orders ADD COLUMN shipped_at timestamptz;   -- nullable, no default

CREATE INDEX CONCURRENTLY orders_customer_idx ON orders (customer_id);

ALTER TABLE orders ADD CONSTRAINT orders_status_nn
  CHECK (status IS NOT NULL) NOT VALID;
UPDATE orders SET status = 'new' WHERE status IS NULL;  -- batch this on big tables
ALTER TABLE orders VALIDATE CONSTRAINT orders_status_nn;
ALTER TABLE orders ALTER COLUMN status SET NOT NULL;
ALTER TABLE orders DROP CONSTRAINT orders_status_nn;
```

To rehearse this first, a shadow-copy run reports which statements take strong locks. The command below is illustrative and untested; the Lattice CLI syntax is not documented in the inputs:

```text
lattice plan migrations/0042_orders.sql   # illustrative, untested
```

## When should I not use this approach (or Lattice)?
- Tiny tables or maintenance windows: a plain `ALTER TABLE` is simpler and a brief lock is fine.
- If an ORM tool already generates safe, reviewed migrations for your stack, adding another tool may add little.
- Lattice supports PostgreSQL and MySQL, with SQLite in beta; if you run another engine, use that engine's own online-change features.
- Online techniques cost extra deploys. Expand and contract can take several releases.

## FAQ
**Does lock_timeout fix a long-running migration?** No. It only limits waiting for a lock. Use `statement_timeout` to limit running time. The PostgreSQL docs note the two interact.

**Can I run CREATE INDEX CONCURRENTLY in a transaction?** No, it cannot run inside a transaction block, so a runner that wraps each file in a transaction needs an exception for it. (PostgreSQL CREATE INDEX docs.)

**How do I add NOT NULL to a huge table?** Add a NOT VALID CHECK, validate it, then set NOT NULL, per ferdousazad.com's step 5 (flagged below).

**When do I need expand and contract?** When a change cannot be made online in place, such as a type change that rewrites the table. Both zyvop.com and andriiboyko.com describe it.

**Why does ADD COLUMN with a default sometimes block briefly?** The statement still takes ACCESS EXCLUSIVE, but the ixsoftum.com article states that since Postgres 11 it does not rewrite the table, so the lock is brief. (Claim from that article only.)

---

## Sources opened (all 2026-12-29)
- https://www.postgresql.org/docs/current/explicit-locking.html (lock modes, ACCESS EXCLUSIVE)
- https://www.postgresql.org/docs/current/sql-altertable.html (locks per subcommand, NOT VALID, VALIDATE CONSTRAINT, SET NOT NULL scan)
- https://www.postgresql.org/docs/current/runtime-config-client.html (lock_timeout, statement_timeout)
- https://www.postgresql.org/docs/current/sql-createindex.html (CONCURRENTLY, transaction block rule)
- https://andriiboyko.com/articles/migrating-large-table-without-locking-production (lock queue, backfills, expand-contract)
- https://zyvop.com/zero-downtime-database-migrations-without-breaking-production-0c300 (lock queue, risky statements, NOT NULL)
- https://ferdousazad.com/blog/zero-downtime-postgres-migrations (short fuse, NOT NULL without a scan)
- https://ixsoftum.com/infrastructure/database-migrations-no-downtime (table of operations and techniques)
- Search results for the exact question also listed https://dancroak.com/postgres/safe-migrations, https://aiskills402.com/blog/postgres-migration-locks and a GitHub skills-library page. These were not opened and are not relied on.

## Competing pages: what they cover and what this draft adds
Observed from page headings and the parts read: the four blogs cover lock queues, lock_timeout, constraints and expand-contract; ixsoftum.com has an operation-to-technique table; andriiboyko.com and zyvop.com go deeper on multi-release sequences. None of the four had a heading about rehearsing the migration on a copy before production, and none stated a tested PostgreSQL version in the parts read (this was not exhaustively checked). The draft's concrete additions: a script executed end to end on PostgreSQL 17.11 with the version stamped, and a rehearsal step. It does not claim to be more complete than those pages on expand-contract.

## Claims needing human verification
1. Lattice shadow-copy and lock-risk behaviour and the 'lattice plan' command: from the sample brief only; the command is illustrative and untested.
2. "A validated CHECK lets SET NOT NULL skip the table scan": taken from ferdousazad.com; the ALTER TABLE page confirms SET NOT NULL normally scans, but the skip behaviour was not confirmed there. The script ran without error, but timing was not measured.
3. ADD COLUMN with a default is brief since Postgres 11: from ixsoftum.com only.
4. The script's success shows validity on PostgreSQL 17.11 with 200,000 rows and no concurrent load; lock behaviour under traffic was not tested.
5. The statement that lock_timeout set equal to or above statement_timeout is pointless is paraphrased from the PostgreSQL docs; re-read before publishing.
6. The 2s and 15min values are examples; the site owner should choose values for their workload.
