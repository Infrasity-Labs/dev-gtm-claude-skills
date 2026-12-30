# Example run: Use-Case Posts

A recorded run of `/devrel-use-case-posts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Developers keep asking how to add a column to a huge Postgres table without taking the app down, and we have no post on it. Write the use-case post for Lattice.

## The result

# Use-case post: adding a column to a huge Postgres table without locking

Based on sample data for everything about Lattice (a fictional product). Facts about PostgreSQL and other tools come from pages opened on 2026-12-29 and are linked.

## Research table

| URL (opened) | Intent | What it covers | Gap |
|---|---|---|---|
| https://www.postgresql.org/docs/current/sql-altertable.html | reference | `ALTER TABLE` takes an `ACCESS EXCLUSIVE` lock unless noted; `NOT VALID` skips the table scan when adding a constraint; `SET NOT NULL` scans unless a valid CHECK proves it | Reference, not a how-to; no worked sequence. |
| https://sqltoolkit.dev/guides/add-not-null-column-postgres | how-to | A constant default is fast since Postgres 11; the risk is `SET NOT NULL` on existing data; NOT VALID then VALIDATE pattern; lock queue behind `ACCESS EXCLUSIVE` and `lock_timeout` | Does not show how to learn the duration or lock effect on your own data before running. |
| https://faaaizan.space/blogs/zero-downtime-postgres-migrations/ | explainer plus how-to | Which DDL blocks the table, adding columns, NOT NULL via NOT VALID, CONCURRENTLY indexes, batched backfills, reading `pg_locks`, Alembic and Django notes | Long list; leaves you to judge each migration by hand. |
| https://oneuptime.com/blog/post/2026-01-21-postgresql-add-columns-no-lock/view | how-to | Nullable column is metadata-only with a brief lock; non-volatile default fast on Postgres 11+; volatile default rewrites; add, batch backfill, constraint | Recipe only; no rehearsal step. |
| https://www.mohamed-hosny.dev/blog/changing-a-column-without-locking-production | how-to | Expand, sync, backfill, validate, switch, contract for a type change; notes that a lock wait itself can stall traffic; illustrative, not a measured incident | Heavy process; scope is a type change, not a plain add. |
| https://thoughtbot.com/blog/how-to-create-postgres-indexes-concurrently-in | how-to | `CREATE INDEX CONCURRENTLY` in Rails migrations and the need to run outside a transaction (published 2013 per its front matter) | Old and Rails specific. |

Angle that is missing: a short answer for the add-column case that tells you what is safe, then shows how to rehearse the change and read lock and duration risk before running it on production.

## Title, promise, keywords

- Working title: How to add a column to a huge Postgres table without locking it
- Promise: know which add-column changes are safe, and how to check yours on a copy before production.
- Primary keyword: add column postgres without locking. Related phrases taken from the pages opened: "zero-downtime postgres migrations", "add NOT NULL column postgres", "create index concurrently".

## Draft

> Disclosure: I work on Lattice, an open-source migration tool. This post uses it as one option.

# How to add a column to a huge Postgres table without locking it

Most `ADD COLUMN` changes are safe. A few are not, and the unsafe ones look the same in a pull request. This post sorts them, and shows how to check yours on a copy first.

## The problem and the stakes

`ALTER TABLE` takes an `ACCESS EXCLUSIVE` lock unless the docs say otherwise (https://www.postgresql.org/docs/current/sql-altertable.html). That lock conflicts with everything, including plain reads. Even a quick statement can hurt: it waits for running transactions to finish, and queries that arrive after it queue behind it (https://sqltoolkit.dev/guides/add-not-null-column-postgres). A migration that looks like one harmless line can stall an app. In one sample interview, an engineer described an exclusive lock that lasted 11 minutes on a 400 GB table and timed out a payments API (sample data, not a benchmark).

## The usual approaches and their limits

- Add a nullable column with no default. One page describes it as metadata-only with a brief lock (https://oneuptime.com/blog/post/2026-01-21-postgresql-add-columns-no-lock/view). Limit: you still need the brief lock, and it can wait behind a long transaction.
- Add a column with a constant default. The pages say this is fast on Postgres 11 and later, while a volatile default such as `clock_timestamp()` rewrites the table (sqltoolkit and oneuptime pages above). Limit: you must know your version and the default type.
- Add `NOT NULL` safely: add a CHECK constraint `NOT VALID`, backfill in batches, validate separately, then set NOT NULL. The PostgreSQL docs confirm that `NOT VALID` skips the scan and that a valid CHECK can let `SET NOT NULL` skip it. Limit: several steps, each with its own lock behaviour.
- Set `lock_timeout` so a statement gives up instead of waiting forever (sqltoolkit page).
- Other tools lint or require review. Alembic's docs say autogenerate is not intended to be perfect and candidate migrations must always be reviewed by hand (https://alembic.sqlalchemy.org/en/latest/autogenerate.html). Atlas documents a `migrate lint` command that catches destructive changes and table locks (https://atlasgo.io/versioned/lint). Limit: none of this tells you how long the change will take on your data.

## The approach with Lattice

Lattice plans a migration, runs it on a shadow copy, shows lock risk and estimated duration, then applies it with automatic rollback if checks fail (product brief, sample data). For the add-column case the check is:

1. Write the migration: `ALTER TABLE orders ADD COLUMN discount_code text;` (plain Postgres SQL).
2. Plan it with Lattice and read the lock risk and duration. UNVERIFIED: exact command names and output are not in the inputs, so this post cannot show them until an engineer runs it.
3. If the plan is clean, apply it. If you need `NOT NULL`, use the NOT VALID sequence above as separate migrations.

## Worked example (not run)

Starting point, a table `orders` of any size. Migration 1: `ALTER TABLE orders ADD COLUMN discount_code text;`. Observed behaviour to confirm when run: the plan reports low lock risk and a short duration. Migration 2, later: `ALTER TABLE orders ADD CONSTRAINT orders_discount_code_nn CHECK (discount_code IS NOT NULL) NOT VALID;` after backfilling. Then `ALTER TABLE orders VALIDATE CONSTRAINT orders_discount_code_nn;`. Nothing here has been run; no timing is claimed.

## Trade-offs and when not to use this

- A shadow run needs about 2x the disk of the table (sample support report F05 and a Discord thread) and has been reported not to finish on a 90 GB table (sample). On very large tables, check disk first.
- Lock risk has been reported as HIGH for a nullable `ADD COLUMN` on Postgres 15 (sample issue F06, #224). Per the Postgres pages above this change should be a brief lock, so treat a HIGH reading as a question for the maintainers, not as proof.
- Do not rely on any tool for a destructive change or a type rewrite; those need the staged approach described at https://www.mohamed-hosny.dev/blog/changing-a-column-without-locking-production.
- If a plain nullable add on a small table is all you need, you do not need a tool.

## Summary

Nullable add and constant default are cheap on modern Postgres. `NOT NULL` needs the NOT VALID sequence. Set `lock_timeout`. Rehearse on a copy and read the plan before production.

Call to action: run the quickstart on a practice database and check the lock risk on your next migration (link: Lattice quickstart, placeholder, no real URL exists).

## Meta description (158 characters)

Adding a column to a huge Postgres table: which changes are safe, the NOT VALID pattern, and how to check lock risk on a copy before you run it in production.

## SEO and distribution notes

- Internal doc links to add (proposed, not verified to exist): /docs/quickstart, /docs/shadow-run, /docs/rollback.
- Answers a question in: Discord #help omar_r, Thu 09:15, "lock risk says HIGH for adding a nullable column, is that a bug?" (sample); GitHub issue #224 (sample F06).
- Post only where allowed by the channel rules, with the disclosure line kept.
