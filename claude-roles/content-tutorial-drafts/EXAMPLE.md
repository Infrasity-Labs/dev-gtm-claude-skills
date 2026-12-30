# Example run: Tutorial Drafts

A recorded run of `/content-tutorial-drafts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are Lattice (see product-brief.md). Our quickstart takes 25 minutes to reach a first successful run. Write me a publishable first draft of a tutorial: run a Postgres migration safely, specifically add an index to a busy table without blocking writes. Readers are mid-level backend engineers. Use only what you can verify. Tell me what you could not run.

## The result

---
title: "Add an index to a busy Postgres table without blocking writes"
slug: postgres-add-index-without-blocking-writes
keyword: postgres create index concurrently
versions: "PostgreSQL 15 or newer (run here on 17.11), psql from the same install"
draft_date: 2026-12-29
status: first draft, not published
---

# Add an index to a busy Postgres table without blocking writes

**Reader:** a mid-level backend engineer who can use a terminal and has used `psql` before.
**You will:** build an index on a 2 million row table while another session keeps inserting rows, and prove no write was blocked.
**Time:** about 15 minutes (the seed step takes about 15 seconds and the index build about 7 seconds on an Apple silicon laptop; your numbers will differ).

## Prerequisites

| Need | Version | Source |
| --- | --- | --- |
| PostgreSQL server | 15 or newer. Versions 15, 16, 17, 18 and 19 are supported as of 2026-12-29; 14 reached end of life on 2026-11-12. This draft was run on 17.11. | https://www.postgresql.org/support/versioning/ |
| `psql` | installed with the server packages; use the same major version as the server | none needed (not separately verified) |
| A throwaway database | Never use a real one. The Docker route is `docker run --name some-postgres -e POSTGRES_PASSWORD=mysecretpassword -d postgres` and the only required variable is `POSTGRES_PASSWORD` | https://raw.githubusercontent.com/docker-library/docs/master/postgres/README.md |
| A shell with `bash` | any | none needed |

Not run in this draft: the Docker command above (the Docker daemon was not running on the test machine). Everything below ran against a local PostgreSQL 17.11 started with `initdb` and `pg_ctl` on port 55432.

Set one variable and reuse it in every step. Change it to match your server:

```bash
export DATABASE_URL="postgres://postgres@localhost:55432/shop"
```

## Step 1: Create a database

Why: you want a place where a mistake costs nothing.

```bash
psql -h localhost -p 55432 -U postgres -c "CREATE DATABASE shop;"
```

Expected output (run):

```
CREATE DATABASE
```

Check (run): `psql "$DATABASE_URL" -t -A -c "SELECT current_database();"` prints `shop`.

## Step 2: Confirm the connection and server version

Why: version mismatches explain most "it works for the post, not for me" reports.

```bash
psql "$DATABASE_URL" -c "SELECT version();" -t -A
```

Expected output (run):

```
PostgreSQL 17.11 (Homebrew) on aarch64-apple-darwin25.6.0, compiled by Apple clang version 21.0.0 (clang-2100.1.1.101), 64-bit
```

Check: the first number is 15 or higher.

## Step 3: Create and fill an orders table

Why: an empty table always passes. Index problems only show with data. Save this as `seed.sql`:

```sql
CREATE TABLE orders (
  id          bigserial PRIMARY KEY,
  customer_id integer NOT NULL,
  status      text NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now()
);
INSERT INTO orders (customer_id, status)
SELECT (random() * 50000)::int, (ARRAY['new','paid','shipped'])[1 + (random()*2)::int]
FROM generate_series(1, 2000000);
ANALYZE orders;
```

```bash
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f seed.sql
```

Expected output (run, took 12.6 seconds):

```
CREATE TABLE
INSERT 0 2000000
ANALYZE
```

Check:

```bash
psql "$DATABASE_URL" -c "SELECT count(*) FROM orders;"
```

prints `2000000` (run).

## Step 4: See what a plain CREATE INDEX does to writers

Why: the PostgreSQL docs say a standard index build "locks out writes (but not reads) on the table until it's done" (https://www.postgresql.org/docs/current/sql-createindex.html) and that `CREATE INDEX` without `CONCURRENTLY` takes a `SHARE` lock (https://www.postgresql.org/docs/current/explicit-locking.html). You will watch it happen. Save as `plain_lock.sql`:

```sql
BEGIN;
CREATE INDEX orders_customer_idx ON orders (customer_id);
SELECT mode, granted FROM pg_locks WHERE relation = 'orders'::regclass AND mode = 'ShareLock';
SELECT pg_sleep(4);
ROLLBACK;
```

Save as `writer_probe.sql`:

```sql
SET lock_timeout = '1s';
INSERT INTO orders (customer_id, status) VALUES (1, 'new');
```

Run the first file in one terminal and, within about two seconds, the second in another terminal:

```bash
psql "$DATABASE_URL" -f plain_lock.sql
psql "$DATABASE_URL" -f writer_probe.sql
```

Expected output (run). Terminal 2, the writer:

```
SET
psql:writer_probe.sql:2: ERROR:  canceling statement due to lock timeout
LINE 1: INSERT INTO orders (customer_id, status) VALUES (1, 'new');
                    ^
```

Terminal 1, the index build:

```
BEGIN
CREATE INDEX
   mode    | granted 
-----------+---------
 ShareLock | t
(1 row)
 pg_sleep 
----------
 
(1 row)

ROLLBACK
```

Check: the writer failed with `lock timeout` and terminal 1 shows `ShareLock | t`. The `ROLLBACK` removes the index, so the table is back to its start state.

## Step 5: Build the index concurrently while a writer runs

Why: `CONCURRENTLY` builds the index "without taking any locks that prevent concurrent inserts, updates, or deletes", at the cost of two table scans and a longer build (https://www.postgresql.org/docs/current/sql-createindex.html). Save the writer as `writer_loop.sh` and make it executable:

```bash
#!/usr/bin/env bash
# Inserts one row at a time for about 20 seconds; counts inserts blocked longer than 1 second.
ok=0; blocked=0
end=$((SECONDS+20))
while [ $SECONDS -lt $end ]; do
  if psql "$DATABASE_URL" -q -v ON_ERROR_STOP=1 -c "SET lock_timeout='1s'; INSERT INTO orders (customer_id, status) VALUES (7,'new');" >/dev/null 2>&1; then ok=$((ok+1)); else blocked=$((blocked+1)); fi
done
echo "writer: inserted=$ok blocked_over_1s=$blocked"
```

Start the writer, then build the index in another terminal:

```bash
chmod +x writer_loop.sh
./writer_loop.sh &
psql "$DATABASE_URL" -c "CREATE INDEX CONCURRENTLY orders_customer_idx ON orders (customer_id);"
wait
```

Expected output (run; the build took 7.2 seconds):

```
CREATE INDEX
writer: inserted=146 blocked_over_1s=0
```

Your insert count will differ. The number that matters is `blocked_over_1s=0`.

Check: `blocked_over_1s=0`. If it is not zero, see "When it goes wrong".

## Step 6: Verify the index is valid and used

Why: a failed concurrent build leaves an invalid index behind that is ignored by queries but still costs write overhead.

```bash
psql "$DATABASE_URL" -c "SELECT indexrelid::regclass AS index, indisvalid FROM pg_index WHERE indrelid = 'orders'::regclass;"
psql "$DATABASE_URL" -c "EXPLAIN SELECT * FROM orders WHERE customer_id = 123;"
```

Expected output (run):

```
        index        | indisvalid 
---------------------+------------
 orders_pkey         | t
 orders_customer_idx | t
(2 rows)

                                    QUERY PLAN                                     
-----------------------------------------------------------------------------------
 Bitmap Heap Scan on orders  (cost=4.74..158.88 rows=40 width=25)
   Recheck Cond: (customer_id = 123)
   ->  Bitmap Index Scan on orders_customer_idx  (cost=0.00..4.73 rows=40 width=0)
         Index Cond: (customer_id = 123)
(4 rows)
```

Cost numbers will differ on your machine. Check: both rows show `t` and the plan mentions `orders_customer_idx`.

## Where a migration tool fits (Product step pending SME)

The Lattice docs and repo could not be opened (the repo URL in the brief returned HTTP 404 and the site host did not resolve), so no Lattice command appears in this draft. From the product brief only, the founder claims a shadow run copies the schema and a data sample, runs the migration there, and reports lock type, estimated duration and rollback result before production is touched. Not verified.

The SME must supply: the install command, the command that plans a migration, the command that runs the shadow run, a sample of real output for the `CREATE INDEX` in step 4, and the flag that applies the migration. This box becomes Step 7 once those are provided and run.

## When it goes wrong

All five failures below were reproduced on the test machine.

**1. Wrong database name or port (connection string).**
Symptom (run):

```
psql: error: connection to server at "localhost" (::1), port 55432 failed: FATAL:  database "shopp" does not exist
psql: error: connection to server at "localhost" (::1), port 55999 failed: Connection refused
	Is the server running on that host and accepting TCP/IP connections?
```

Fix: print `echo "$DATABASE_URL"` and compare the database name and port with the server you started.

**2. Permission error.**
Symptom (run, as a role that has only `SELECT`):

```
ERROR:  must be owner of table orders
```

Fix: run the migration as the table owner or a role that is a member of the owner role. Do not grant superuser to an application role to get past this.

**3. `CREATE INDEX CONCURRENTLY` inside a transaction.**
Symptom (run):

```
BEGIN
ERROR:  CREATE INDEX CONCURRENTLY cannot run inside a transaction block
```

Fix: run it as a single statement outside `BEGIN`/`COMMIT`. Migration runners that wrap every file in a transaction must be told to skip the wrapper for this file. The docs state this limit at https://www.postgresql.org/docs/current/sql-createindex.html.

**4. A failed concurrent build leaves an invalid index.**
Symptom (run, building a UNIQUE index on a column with duplicates):

```
ERROR:  could not create unique index "orders_status_uq"
DETAIL:  Key (status)=(paid) is duplicated.
      index       | indisvalid 
------------------+------------
 orders_status_uq | f
(1 row)
```

Fix (run): `DROP INDEX CONCURRENTLY orders_status_uq;` printed `DROP INDEX`. The docs recommend dropping the index and trying again.

**5. Version mismatch: newer syntax on an older server.**
Symptom (run on a PostgreSQL 14.19 server):

```
ERROR:  syntax error at or near "NULLS"
LINE 1: ... TABLE t(a int); CREATE UNIQUE INDEX t_a ON t (a) NULLS NOT ...
```

Fix: the `NULLS [NOT] DISTINCT` clause appears in the current CREATE INDEX synopsis; check the version selector at the top of https://www.postgresql.org/docs/current/sql-createindex.html and use the page for your server's version. Version 14 is end of life, so upgrade rather than work around it. The exact release that added the clause was not verified here.

## Clean up

```bash
psql -h localhost -p 55432 -U postgres -c "DROP DATABASE shop;"
```

Expected output (run): `DROP DATABASE`. If you started a throwaway server, stop it with `pg_ctl -D <your data dir> stop`.

## What you built

A 2 million row table, a plain index build that you saw block a writer, a concurrent index build that blocked none, and a check that the index is valid and used.

## Next steps

1. Read the full list of caveats for concurrent builds: https://www.postgresql.org/docs/current/sql-createindex.html
2. Learn which commands take which table locks: https://www.postgresql.org/docs/current/explicit-locking.html

---

## Verification status

| Block | Run or not run | Evidence |
| --- | --- | --- |
| `export DATABASE_URL=...` block | run | used by every later command in the run |
| Step 1 CREATE DATABASE | run | output `CREATE DATABASE`, PostgreSQL 17.11 on port 55432 |
| Step 1 check query | run | printed `shop` |
| Step 2 version query | run | output pasted |
| Step 3 seed.sql and count check | run | `INSERT 0 2000000`, count 2000000, 12.6 s |
| Step 4 plain_lock.sql and writer_probe.sql | run | lock timeout error and `ShareLock | t` pasted |
| Step 5 writer_loop.sh and CONCURRENTLY | run | `inserted=146 blocked_over_1s=0`, build 7.2 s |
| Step 6 index validity and EXPLAIN | run | output pasted |
| Failure 1 to 5 | run | each symptom pasted from the run; failure 5 on a PostgreSQL 14.19 server |
| Docker `docker run` command in the prerequisites table | not run | Docker daemon was not running; command copied from the official image README |
| Cleanup DROP DATABASE | run | printed `DROP DATABASE` |
| Product step (Lattice) | not run, not written | docs and repo unreachable |

## Handoff block

Unverified claims:
- Everything about Lattice shadow run (brief only, no docs).
- The release in which `NULLS NOT DISTINCT` was added (not checked).
- That `psql` ships with the server install on every platform (not verified).
- The 15 minute completion estimate (derived from the measured 12.6 s seed and 7.2 s build plus reading time; no reader was timed).
- Behavior on Windows and on PostgreSQL 15, 16, 18 and 19 (only 17.11 and a 14.19 error case were run).
- The Docker command ran nowhere; the tag to use was not pinned (the image README lists tags such as `17` and `19`).

Unrun code: the Docker command; any Lattice command.

Facts that need SME review: whether the tutorial should end on the Lattice shadow run, the exact product commands, and whether the 25 minute quickstart claim in the brief can be quoted.

Timings (7.2 s build, 12.6 s seed) are from one Apple silicon laptop and should not be published as benchmarks.

## Sources opened

- https://www.postgresql.org/support/versioning/
- https://www.postgresql.org/docs/current/sql-createindex.html
- https://www.postgresql.org/docs/current/explicit-locking.html
- https://raw.githubusercontent.com/docker-library/docs/master/postgres/README.md
- https://go.dev/doc/go-get-install-deprecation (opened for the step-checker test, not used here)
- https://github.com/lattice-sample/lattice (HTTP 404) and https://lattice-sample.example/docs/old-cli (did not resolve): unreachable, as expected for sample files.
