# Example run: Demo Script

A recorded run of `/cmo-demo-script` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Script our demo video for the Lattice homepage. I want a 3 minute video for backend engineers that shows the new shadow run on a real migration, using a terminal, not slides. Product facts are in `product-brief.md`; the current quickstart is in `quickstart-current.md`.

## The result

# Demo script: Lattice shadow run (3 minutes, homepage, backend engineers)

Status: Lattice is a FICTIONAL product (sample `product-brief.md`), so **every `lattice` command below is UNRUN** and no Lattice output is pasted. The PostgreSQL parts (reset script, risky migration, lock check, `\d`) were really run on 2026-12-28 on macOS arm64 with PostgreSQL 17.11 (Homebrew) and their output is pasted as seen. Items marked TO CONFIRM must be fixed with engineering before recording.

## Promise

In 3 minutes you will see Lattice plan a risky PostgreSQL migration in a shadow copy, show its lock risk and estimated duration, and apply it, ending on a 3-million-row `orders` table whose `total_cents` column is now `bigint`.

## Preconditions and reset

- Tools: PostgreSQL 17 running locally on port 55432 (trust auth, user `demo`, no password, no real data), a Lattice 1.0 pre-release binary on PATH (TO CONFIRM version string to show), a clean shell with prompt `$ `, terminal font 22 pt or larger, dark theme, window 100 columns by 30 rows, notifications off.
- Sample database: `shop_demo` with table `orders` (3,000,000 rows of random numbers, no personal data) plus an empty `shop_demo_shadow` database. The quickstart (sample) requires creating the shadow database yourself, so the reset does it.
- Config `lattice.yaml` (keys from the sample quickstart; values are local only, no secrets):

```
driver: postgres
dsn: postgres://demo@localhost:55432/shop_demo?sslmode=disable
migrations_dir: ./migrations
shadow_dsn: postgres://demo@localhost:55432/shop_demo_shadow?sslmode=disable
lock_timeout: 5s
```

- Reset script `reset.sh` (RUN, took 8.8 s and 12.3 s in two runs; output of the final line: `orders rows: 3000000`). Run it before every take; also delete `./migrations/*` and re-run `lattice init` (UNRUN) when starting the Lattice part:

```
#!/usr/bin/env bash
set -euo pipefail
export PGHOST=/tmp PGPORT=55432 PGUSER=demo
psql -q -d postgres -c "DROP DATABASE IF EXISTS shop_demo;" -c "DROP DATABASE IF EXISTS shop_demo_shadow;"
psql -q -d postgres -c "CREATE DATABASE shop_demo;" -c "CREATE DATABASE shop_demo_shadow;"
psql -q -d shop_demo <<'SQL'
CREATE TABLE orders (id bigserial PRIMARY KEY, customer_id integer NOT NULL,
  total_cents integer NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
INSERT INTO orders (customer_id, total_cents)
SELECT (random()*50000)::int, (random()*100000)::int FROM generate_series(1, 3000000);
ANALYZE orders;
SQL
psql -d shop_demo -Atc "SELECT 'orders rows: ' || count(*) FROM orders;"
```

- Starting state: `total_cents` is `integer`, `orders` has 3,000,000 rows, no migrations folder content.

## Timed script table

R = run and output pasted. U = unrun (fictional product). Expected output for U rows is described, never invented.

| Time | On screen action or command | Status | Narration |
|---|---|---|---|
| 0:00-0:15 | Split terminal. Left: `psql -d shop_demo -c '\timing on' -c 'ALTER TABLE orders ALTER COLUMN total_cents TYPE bigint;'`. After 1 second, right: `psql -d shop_demo -c "SELECT mode, granted FROM pg_locks l JOIN pg_class c ON c.oid = l.relation WHERE c.relname = 'orders';"` then `psql -d shop_demo -c '\timing on' -c "INSERT INTO orders (customer_id, total_cents) VALUES (1, 100);"` | R | "Widening one column on a 3 million row table. A plain ALTER takes an exclusive lock, and your app's writes queue behind it. Watch the insert on the right wait until the migration ends." Real output pasted below. Read the wait time from the screen; do not hard code it. |
| 0:15-0:30 | Cut. Run `./reset.sh` (jump cut after it finishes), then `cat lattice.yaml` | `./reset.sh` R; `cat lattice.yaml` U (file not created in this sample run) | "Same change, with Lattice. Same table, same database. Here is the config: a database, a migrations folder and a shadow database." |
| 0:30-0:50 | `lattice new widen_total_cents`, then in the editor add the line `ALTER TABLE orders ALTER COLUMN total_cents TYPE bigint;` to the new file | U | "A migration is a plain SQL file." (TO CONFIRM: path and file name printed by `lattice new`.) |
| 0:50-1:30 | `lattice plan` (TO CONFIRM: the 1.0 shadow-run flag or subcommand is not documented in the sample files; use the real one) | U | "Plan runs the migration in a shadow copy first. Before anything touches the real database it tells me the lock risk and how long it will take. This one is flagged as a table rewrite." Expected on screen: a risk report with a lock-risk line and an estimated duration. Say 'flagged as a table rewrite' only if the real report says so. |
| 1:30-2:00 | Zoom on the lock-risk and duration lines of the report | n/a (zoom on the U output above) | "That is the part I used to find out in production." |
| 2:00-2:30 | `lattice apply`, then `psql -d shop_demo -c '\d orders'` | `lattice apply` U; `psql ... \d orders` R (command and format run after a plain ALTER, not after Lattice) | "Apply runs the same change for real. If a check fails, Lattice rolls it back automatically; I am not triggering that here." End state on screen: `total_cents` shows `bigint` (see expected `\d` output below). |
| 2:30-3:00 | Clean prompt. Overlay text: the quickstart URL and 'open source, Apache-2.0' | n/a | "Lattice is open source. Link below to the quickstart. It supports PostgreSQL and MySQL; this run used PostgreSQL." |

Real output, scene 1 (R, run 2 on 2026-12-28): lock seen from the second session: `AccessExclusiveLock | t`. Left `ALTER TABLE` finished with `Time: 8163.350 ms (00:08.163)`; right `INSERT 0 1` with `Time: 7145.163 ms (00:07.145)`. An earlier run on the same machine gave ALTER 3430.947 ms and an insert wait of 2391.754 ms. The spread (3.4 s to 8.2 s) is why the narration does not state a number.

Real `\d orders` output after the plain migration (format reference for the end state; in the video it appears after `lattice apply`, UNRUN):

```
 total_cents | bigint                   |           | not null |
```

Why this scenario is risky (source opened 2026-12-28, https://www.postgresql.org/docs/17/sql-altertable.html): 'An ACCESS EXCLUSIVE lock is acquired unless explicitly noted' and 'changing the type of an existing column will require the entire table and its indexes to be rewritten' (with an exception when the type is binary coercible; integer to bigint here took seconds and held `AccessExclusiveLock`, consistent with a rewrite).

## Shot list

1. Terminal full screen, split in two for 0:00-0:15, then single pane.
2. Overlay text bottom left at 0:00: 'PostgreSQL 17, 3,000,000 rows'.
3. Zoom (150 percent) on the right pane insert timing at ~0:12.
4. Editor (small, 30 lines) for the migration file at 0:30-0:50.
5. Zoom on lock-risk and duration lines of the plan report at 1:30-2:00.
6. Zoom on the `total_cents | bigint` line at 2:20.
7. End card at 2:30: quickstart URL (placeholder `lattice-sample.example`, fictional) and licence.
8. Not shown: dashboard (Lattice Cloud is not part of this flow).

## Failure plan

- If `lattice plan` errors or hangs over 20 seconds: say 'Let me show you the recorded run' and cut to the pre-recorded clip of a clean take (record one clean take first and keep it as the fallback).
- If the insert in scene 1 does not wait (fast machine): say 'on a bigger table this is minutes'; do not edit the number. Raise the row count in `reset.sh` instead.
- If Postgres is down: restart it, rerun `reset.sh`, restart the take.
- Limits to state, not hide: the shadow run is new in 1.0 and this is a pre-release build (add a lower-third 'pre-release' if recorded before 1.0); SQLite support is beta and not shown; rollback on failed checks is described, not demonstrated.

## Captions and chapters

Caption: 'Lattice plans a risky Postgres migration in a shadow copy, shows lock risk and duration, then applies it. Open source, Apache-2.0.' Chapters: 0:00 The risk of a plain ALTER, 0:15 Same change with Lattice, 0:50 Plan in a shadow copy, 2:00 Apply and result, 2:30 Try it.

## Rehearsal checklist

- [ ] Two clean full runs from `reset.sh`, each timed; total within 10 percent of 3:00 (2:42 to 3:18).
- [ ] No secrets or private hostnames on screen: only `localhost`, user `demo`, no passwords, no environment dump, no real file paths of the presenter's home.
- [ ] Terminal history cleared; prompt shortened; notifications off.
- [ ] Every command in the table typed exactly; no command is shown as run unless it ran.
- [ ] The report line wording used in narration matches the real `lattice plan` output.
- [ ] Beta and pre-release limits are stated on screen.
