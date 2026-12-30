# Example run: Use-Case Guides

A recorded run of `/docs-use-case-guides` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our docs only describe features. What guides should we have, and write the top one. Demand evidence is in data/ (search, tickets, feedback), product facts in product-brief.md and release/commits.md. tools/lattice is a runnable stand-in for the CLI.

## The result

# Use-case guides, 2026-12-30

> Lattice is a made-up product and all data here is sample data. Commands were run against `tools/lattice`, a stand-in CLI (version string `1.0.0-rc1 (stand-in)`) on SQLite only. PostgreSQL and MySQL URLs are simulated by the stand-in, so those outputs are **not verified**. Nothing here is real product behaviour beyond what the files state.

## 1. Candidate jobs and evidence

Counts are summed from `data/docs-search-queries.csv` (searches / result clicks / zero-result searches), `data/support-tickets.csv` (ticket ids), `data/page-feedback.csv` and `data/docs-analytics.csv`. "Unmet" = searches minus result clicks.

| # | Job (verb + object + condition) | Search evidence | Tickets / feedback / analytics | Unmet searches | Existing doc |
|---|---|---|---|---|---|
| 1 | Check the lock risk of a migration on a shadow copy before applying it to production | "shadow run" 188 searches, 40 clicks; "lock risk" 121 / 30 | Feedback `/docs/lock-risk` down: "what number is too high?". `/docs/lock-risk` exit rate 41%, 205 views. `/docs/concepts/shadow-copy` got an up vote. No ticket names it directly. | 239 | `lock-risk.md` is 2 lines; no page covers `shadow run` (added in #512) |
| 2 | Run migrations in CI (GitHub Actions or Docker) with a gate before apply | "github actions" 77 / 0 (77 zero results), "docker image" 73 / 0 (73 zero), "ci" 64 / 10 | Tickets 2, 8, 16 ("Could not find a page", "We use setup actions for everything else") | 204 | none |
| 3 | Upgrade a 0.9 project to 1.0 without breaking config | "upgrade 0.9 to 1.0" 24 / 0 (24 zero), "lattice.toml" 19 / 4 | Tickets 1, 7, 15; quickstart feedback "step 2 flag does not exist", "made a yaml" (2026-11-02, 11-05); `/docs/migrating` 48 views, 58% exit | 39 | `migrating.md` (not reviewed in depth) |
| 4 | Baseline an existing Flyway-managed database before adopting Lattice | "baseline existing database" 45 / 9, "flyway migrate" 39 / 0 (39 zero) | Ticket 6 | 75 | `faq.md` only (ticket 6 came from there) |
| 5 | Export the audit log as CSV for a SOC 2 review | "audit log export" 47 / 0, "soc 2 audit log" 11 / 0 (58 zero in total) | Ticket 9; `/docs/cloud/audit-log` 61% exit | 58 | `cloud/audit-log.md` |

Also seen but not a full job: recover from error E1042 (33 searches, all zero results; tickets 5 and 17).

**Selection.** Job 1 has the most unmet searches (239) and is the core promise in the brief ("runs it on a shadow copy... shows lock risk and estimated duration, then applies it"). It is the one written below. Job 2 is a close second (204 unmet, 150 zero-result searches, 3 tickets) and should be written next; it was not written here because the only facts available about `setup-lattice@v1` are its name in the brief, and the Docker image's name in #515.

Caveat on the ranking: job 1 has no direct ticket, so its evidence is search and feedback only. Job 2 has stronger ticket evidence. If the team weights tickets over search, swap them.

---

# Guide: Check lock risk on a shadow copy before you apply a migration

*Applies to Lattice 1.0 (tested here on the stand-in 1.0.0-rc1, SQLite only).*

## Goal, starting state, proof

- **Reader:** a backend engineer about to ship a schema change to a database other services are using.
- **Starting state:** Lattice is installed, `DATABASE_URL` points at your database, and you have a migration `.sql` file you have not applied.
- **Final state:** you have run the migration on a copy of the schema, read the lock-risk score, decided to apply, hold or rewrite, and (if you applied) confirmed it with `lattice status`.
- **Proof it worked:** `lattice shadow run` prints a lock-risk score and estimate, and after `lattice apply`, `lattice status` lists your migration.

Time: about 10 minutes.

## Situation

A migration can block other queries while it runs. Lattice scores that risk from 0 to 100 (see [Lock risk](/docs/lock-risk)). `lattice shadow run` runs the migration on a copy of the schema and reports the score, so you find out before production does.

## Decisions (defaults in bold)

| Decision | Options | Recommended |
|---|---|---|
| Where do you run the shadow run? | **a staging database that matches production schema** / your production URL | Staging first. The shadow run works on a copy of the schema, but run it where a mistake in `DATABASE_URL` is cheap. |
| Which command? | **`lattice shadow run`** / `lattice plan` | `shadow run` (it runs the migration on the copy and prints the plan). `plan` only prints what would run. `lattice dry-run` is deprecated and removed in 1.2; use `plan`. |
| What score blocks you? | your team's call | See step 4. The stand-in uses fixed bands (below). The product docs do not yet publish thresholds, so confirm them for the real product. |

## Steps

### 1. Confirm the version and the database

```sh
export DATABASE_URL="sqlite:///app.db"   # or postgres://... / mysql://...
lattice version
```

Checkpoint: a version line prints, e.g. `lattice 1.0.0-rc1 (stand-in)`. If you see `error: no database ... (E1001)`, `DATABASE_URL` is not set in this shell.

`DATABASE_URL` works for every driver. The driver is read from the URL scheme. `LATTICE_DB` and `MYSQL_URL` are no longer read.

### 2. Make sure the project has a 1.0 config

```sh
lattice init          # only for a new project
cat lattice.yaml
```

Expected output (stand-in, from `lattice init`):

```yaml
db: ${DATABASE_URL}
apply:
  timeout: 30s
migrations:
  dir: migrations
```

Checkpoint: `lattice.yaml` exists. Do not pass `--driver`: it was removed from `init` in 1.0 and fails with `unknown flag: --driver` (exit 2). An older `lattice.toml` is ignored in 1.0; run `lattice config migrate` to convert it.

### 3. Write the migration and run the shadow run

Example migrations (placeholder names):

```sh
echo "CREATE TABLE orders(id integer primary key, user_id integer);" > migrations/001_orders.sql
echo "ALTER TABLE users ADD COLUMN name text;" > migrations/002_user_name.sql
lattice shadow run
```

Observed output (stand-in, SQLite):

```
shadow run: copied schema, ran 2 migration(s)
plan: 2 migration(s), 2 statement(s), lock risk medium (54/100), estimated 2s
  - 001_orders.sql
  - 002_user_name.sql
```

Checkpoint: the output lists exactly the migrations you expect to be pending, with a lock-risk score. If it says `plan: nothing to apply`, everything is already applied.

On PostgreSQL or MySQL the first line is the same shape. **Not verified:** the stand-in only simulates those drivers (it prints `[simulated]` and makes no connection), so real behaviour on PostgreSQL 12 to 16 and MySQL 5.7/8.0 is untested here.

### 4. Read the score and decide

In the stand-in, the score is the highest across pending migrations:

| Stand-in score | Label | Seen for |
|---|---|---|
| 6 | low | plain `INSERT`/`CREATE TABLE` |
| 38 | low/medium boundary: labelled low below 30, medium from 30 | `CREATE INDEX` without `CONCURRENTLY` |
| 54 | medium | `ALTER TABLE` |
| 82 | high (70 and up) | `DROP TABLE`, `LOCK TABLE` |

Checkpoint: write down the score and the estimate. Example of a high result (observed, stand-in):

```
shadow run: copied schema, ran 1 migration(s)
plan: 1 migration(s), 1 statement(s), lock risk high (82/100), estimated 1s
  - 003_drop.sql
```

Recommended default (a suggestion, not a product rule): apply low in normal hours; for medium, apply when traffic is low; for high, do not apply until you have split or rewritten the migration. Those bands come from the stand-in; the real product's thresholds are not stated in `docs/` or the brief, so check before you rely on them. The estimate in the stand-in is 1s per statement and is not a real timing.

### 5. Apply

```sh
lattice apply
```

Observed output:

```
2 migrations applied
```

Checkpoint: exit code 0 (`echo $?`).

### 6. Verify

```sh
lattice status
```

Observed output:

```
applied  001_orders.sql  2026-12-30T17:58:51
applied  002_user_name.sql  2026-12-30T17:58:51
```

Checkpoint: both files are listed. Running `lattice plan` again prints `plan: nothing to apply`.

## Undo and rollback

- **A migration fails during apply:** Lattice rolls that migration back and exits non-zero. Observed (stand-in): `error E2001: 004_bad.sql failed and was rolled back: no such table: nope`, exit 1; `lattice status` still showed only the first two migrations and the table the bad file tried to create did not exist. The release notes say rollback now also drops partially created indexes (#505); not tested here.
- **A migration already succeeded:** there is no automatic undo. Write a new migration that reverses it, then run steps 3 to 6 on it ([Rollback](/docs/rollback)).
- **You do not want to apply yet:** nothing to undo. `shadow run` is described as running on a copy of the schema. Not verified: in the stand-in run, `apply` was run right after `shadow run` and applied both migrations, so no check was made that `shadow run` leaves `lattice status` empty.

## When this is not the right approach

- **You need the check to run automatically on every pull request.** Use a CI job running `lattice shadow run`. A guide for that is on the list below; no page exists yet.
- **The score is high and you cannot rewrite the migration.** A score does not remove the lock. Schedule a maintenance window instead.
- **Your database is not PostgreSQL or MySQL.** SQLite support is beta; see [SQLite](/docs/sqlite) before using it in production.
- Competitor tools: not covered. `competitors.md` was not used and no competitor docs were opened, so none are named.

## Troubleshooting

Ranked from ticket and search evidence where it exists; the first is the commonest in the data, the others are failures observed in the stand-in run.

1. **`unknown flag: --driver` on `init`** (tickets 1 and 7 are the nearest evidence; they describe `--driver` and `lattice.toml` vs `lattice.yaml` confusion across 0.9 → 1.0). Remove `--driver`; set `DATABASE_URL` with the right scheme. If you have a `lattice.toml`, run `lattice config migrate`.
2. **`error E1042`: migration lock is held by another session** (33 searches with zero results; tickets 5 and 17). Seen on `apply` in the stand-in, exit 3: `the migration lock is held by another session. Wait for it to finish or end that session, then retry.` Find and end the other `lattice apply` session (or wait), then rerun. The stand-in produced E1042 by environment switch, not by a real lock, so how to find the holder on a real database is not verified.
3. **`error: no database ... (E1001)`, exit 2.** `DATABASE_URL` is unset in this shell (ticket 12: "three pages say different things"). Export it or set `db:` in `lattice.yaml`.

Not covered: a migration that times out after 30s (ticket 4). Set `apply.timeout` in `lattice.yaml`; the stand-in parses the key, but a timeout was not reproduced, so it is not verified.

## What next

- Run the same check in CI (see list below).
- Read [Lock risk](/docs/lock-risk) and [Shadow copy](/docs/concepts/shadow-copy) for how the score and the copy work.

---

## Self review

Could a reader finish without leaving the page? Yes for SQLite with the stand-in. A reader on PostgreSQL/MySQL would need the connection-string page (ticket 12; the quickstart feedback "got lost at connection string") and cannot confirm the output from this page. Gaps:

- Real lock-risk thresholds and how the estimate is computed: no source in the files. Needs an engineer.
- Whether `shadow run` catches a migration that fails: in the stand-in, `shadow run` on a file with a bad statement listed it and printed a normal plan (simulated driver run; not tested on SQLite). Do not promise that a clean shadow run means apply will succeed.
- Apple silicon install (ticket 11, 28 zero-result searches for "arm64 mac") is not in `install.md`, which lists macOS Intel only, though the brief says arm64 is supported.

## Pages to create or fix (linked or needed)

1. Guide: Run migrations in CI with GitHub Actions (job 2; needs `setup-lattice@v1` inputs and the Docker image tag from engineering).
2. Guide: Upgrade a 0.9 project to 1.0 (job 3; `/docs/migrating` is not enough: tickets 1, 7, 15).
3. Guide: Baseline an existing Flyway database (job 4).
4. Guide: Export the audit log for SOC 2 (job 5).
5. Expand `/docs/lock-risk` with score bands and what to do at each (feedback: "what number is too high?").
6. Add `lattice shadow run` to `/docs/reference/cli` (commands list omits it) and a page for it.
7. Page for E1042 in `/docs/reference/exit-codes` (not listed there; 33 zero-result searches).
8. Single "Set DATABASE_URL" page (ticket 12).
9. Apple silicon install instructions in `/docs/install` (ticket 11).
