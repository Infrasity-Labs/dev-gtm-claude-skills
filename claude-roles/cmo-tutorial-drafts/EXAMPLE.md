# Example run: Tutorial Drafts

A recorded run of `/cmo-tutorial-drafts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Draft a tutorial for the top use case: add a NOT NULL column to a big Postgres table without doubling disk. Reader: backend engineer, comfortable with psql, new to Lattice.

## The result

---
title options:
  - Add a NOT NULL column to a big Postgres table without a rewrite
  - Postgres NOT NULL column on a large table: the safe sequence, tested
  - How to add a NOT NULL column in Postgres 17 without locking your app
slug: add-not-null-column-postgres-without-rewrite
meta: Add a NOT NULL column to a large Postgres table without a table rewrite. Tested SQL on PostgreSQL 17.11, with the Lattice plan step marked untested.
---

# Add a NOT NULL column to a big Postgres table without a rewrite

Target reader: backend engineer, comfortable with psql, new to Lattice. Lattice is a FICTIONAL tool; its commands are labelled UNTESTED below.

**Promise:** In 15 minutes you will add a NOT NULL column to a 500,000 row table and prove from `pg_relation_filenode` that Postgres did not rewrite the table.

**Finish state:** psql shows `t` for the no-rewrite check and the column reports `not null` in `\d users`.

## Why this matters

A table rewrite holds an ACCESS EXCLUSIVE lock while every row is copied. On a big table that can mean an outage. Some forms of ADD COLUMN avoid the rewrite and some do not. Below you test both.

## Prerequisites

- PostgreSQL 17.11 server and psql 17.11 (tested; PostgreSQL 12 or later is needed for the no-scan SET NOT NULL step per the docs cited below).
- A scratch database you can destroy. Do not run this on production.
- Optional, UNTESTED: Lattice, version not verified (the sample says 1.0 is six weeks away).

## Setup

Create a scratch cluster. This run used Homebrew paths; adjust for your system.

```bash
initdb -D pgt -A trust
pg_ctl -D pgt -o "-p 5599 -k /tmp" -l pgt.log -w start
```

Expected: `initdb` ends without error and `pg_ctl` returns. If you see `address already in use`, pick another port.

```sql
CREATE TABLE users (id bigserial PRIMARY KEY, email text NOT NULL);
INSERT INTO users(email) SELECT 'u'||g||'@example.com' FROM generate_series(1,500000) g;
SELECT pg_relation_filenode('users') AS before \gset
```

Expected: no output. The filenode identifies the table's file on disk. If it changes, the table was rewritten.

## Step 1: preview the change (UNTESTED)

```bash
# UNTESTED: Lattice is fictional, commands taken from the sample quickstart, no flags used
lattice new add_users_plan
lattice plan
```

Expected (not observed): a risk report. Do not rely on its wording.

## Step 2: add a column with a constant default

```sql
ALTER TABLE users ADD COLUMN plan text NOT NULL DEFAULT 'free';
SELECT pg_relation_filenode('users') = :before AS no_rewrite_constant_default;
```

Real output:

```
 no_rewrite_constant_default 
-----------------------------
 t
(1 row)
```

If you see `f`, you are on PostgreSQL 10 or older, or the default is volatile.

## Step 3: see what a volatile default does

```sql
ALTER TABLE users ADD COLUMN token uuid NOT NULL DEFAULT gen_random_uuid();
SELECT pg_relation_filenode('users') = :before AS no_rewrite_volatile_default;
```

Real output:

```
 no_rewrite_volatile_default 
-----------------------------
 f
(1 row)
```

The table was rewritten. On a big table, avoid this form.

## Step 4: add NOT NULL to a backfilled column

Use this when the value cannot be a constant default.

```sql
ALTER TABLE users ADD COLUMN segment text;
UPDATE users SET segment='standard' WHERE id <= 250000;
UPDATE users SET segment='standard' WHERE id > 250000;
ALTER TABLE users ADD CONSTRAINT segment_not_null CHECK (segment IS NOT NULL) NOT VALID;
ALTER TABLE users VALIDATE CONSTRAINT segment_not_null;
ALTER TABLE users ALTER COLUMN segment SET NOT NULL;
ALTER TABLE users DROP CONSTRAINT segment_not_null;
```

Expected: no errors. In production, run the UPDATE in many small batches.

## Verify

```sql
\d users
```

Real output (trimmed): `plan`, `token` and `segment` all show `not null` in the Nullable column.

Insert a row that skips the column:

```sql
INSERT INTO users(email) VALUES ('x@example.com');
```

Real output:

```
ERROR:  null value in column "segment" of relation "users" violates not-null constraint
```

That error is the proof the constraint works.

## Step 5: apply with Lattice (UNTESTED)

```bash
# UNTESTED: fictional tool, sample quickstart command
lattice apply
```

## Cleanup

```bash
pg_ctl -D pgt stop
rm -rf pgt pgt.log
```

Expected: server stops, folder removed.

## Troubleshooting

1. `ERROR: canceling statement due to lock timeout`. Real result when another transaction had the table open and we ran `SET lock_timeout='2s'` first. Retry when the long transaction ends. The same ALTER succeeded afterwards.
2. `null value in column "segment" ... violates not-null constraint` on insert. Your application is not writing the new column yet. Deploy the app change first, or keep a default.
3. `f` in the no-rewrite check. The default is volatile (Step 3, observed). Use a nullable column and batch backfill.
4. `VALIDATE CONSTRAINT` fails. Rows still hold NULL. Backfill again, then validate (not run in this sample run, from the PostgreSQL docs behaviour for SET NOT NULL).

## What this does not cover

Partitioned tables, replicas, very long backfills, MySQL, and PostgreSQL 18 changes. Compared with the manual route above, the Lattice plan step (UNTESTED) is meant to flag the lock risk before you run anything. Compared with a hand-written script, it adds a preview but one more tool to learn.

## Next step

Star the repo or read the docs when published (fictional: github.com/lattice-sample/lattice).

## Verification checklist (untested blocks)

- [ ] Step 1 `lattice new` and `lattice plan` block: run on a real Lattice build, paste real output.
- [ ] Step 5 `lattice apply` block.
- [ ] Troubleshooting entry 4 (VALIDATE failure) was not run.
- [ ] Confirm Lattice version and add it to Prerequisites.

## Sources opened

- https://dev.to/sayonilmitra/the-safe-way-to-add-a-not-null-column-to-a-large-postgres-table-4lin (existing tutorial: requires a scratch Postgres; beginners get stuck on SET NOT NULL scan lock)
- https://www.dbgorilla.com/learn/postgres/how-to-add-a-not-null-column-safely-in-postgresql/ (existing tutorial: version-sensitive fast paths, mentions PostgreSQL 18 NOT NULL NOT VALID)
- https://www.postgresql.org/docs/17/sql-altertable.html (reference: non-volatile default stored in metadata, no rewrite; SET NOT NULL scans unless a valid CHECK exists)
- https://heydevjob.com/projects/add-not-null-column-no-downtime: attempted, connection timed out, not opened, not verified.
- Third reference tutorial: only two tutorials opened plus the official docs.
