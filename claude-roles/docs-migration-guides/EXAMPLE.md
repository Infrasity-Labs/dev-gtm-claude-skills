# Example run: Migration Guides

A recorded run of `/docs-migration-guides` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the Flyway to Lattice migration guide. Ticket 6 in data/support-tickets.csv says 'I already have 200 Flyway migrations. How do I baseline?' Check Flyway's real docs. Lattice facts are in product-brief.md, release/commits.md and docs/migrating.md.

## The result

# Migrating from Flyway to Lattice (draft guide)

Date: 2026-12-30
Skill: docs-migration-guides (Guides folder)
Status: draft for maintainer review. Not published.

> **Sample data.** Lattice is a made-up product and everything about it here (docs pages, tickets, commits, the `tools/lattice` stand-in) is sample data. Where this guide shows Lattice output, it came from the stand-in CLI, which is not the real product and only speaks SQLite for real (Postgres and MySQL URLs are simulated). Flyway and PostgreSQL/MySQL facts come from the real public pages listed below.

Target: Lattice 1.0.0-rc1 (1.0 ships in six weeks, so details may move before GA).
Source: Flyway (Redgate), versioned migrations on PostgreSQL, MySQL or SQLite.

## Short answer to ticket 6

Ticket 6 (data/support-tickets.csv, 2026-11-08): "I already have 200 Flyway migrations. How do I baseline?"

- Lattice has no baseline command and no Flyway import in any fact file supplied (`product-brief.md`, `release/commits.md`, `docs/migrating.md`, `docs/reference/cli.md`). The CLI reference lists `init`, `plan`, `apply`, `status`, `version`; the commits add `shadow run` and `config migrate`. The stand-in also rejects `lattice baseline` and `lattice rollback` as unknown commands. **There is nothing to import the 200 migrations or the Flyway history table.**
- The workable manual path, tested only on the SQLite stand-in, is: do not replay the 200 files. Freeze the schema as it is today in one SQL file kept **outside** `migrations/`, use it only to build new empty environments, and start Lattice's `migrations/` folder at `0001` with the first *new* change. Existing databases already have the old schema, so `lattice apply` only sees the new files.
- Why not put the baseline file inside `migrations/`: on the stand-in, applying a baseline file that recreates existing tables to a database that already has them failed with "table users already exists" and rolled back (run C below). Whether real Lattice handles that differently is an open question (Q1, Q2).
- Flyway keeps its own history table in your database. Lattice does not read it and this guide does not convert it.

Related search evidence: "flyway migrate" was searched 39 times with 0 clicks and 39 zero-result responses in `data/docs-search-queries.csv` (27 and 27 in the previous-30-days file). Ticket 6 is the only Flyway ticket of 18 tickets in the file. `signals/search-fixes-shipped.md` says nothing was done about it.

## 1. Sources opened

Every Flyway statement below comes from one of these pages, opened on 2026-12-30. No Flyway behaviour is quoted from memory.

Flyway (Redgate):
1. https://documentation.red-gate.com/flyway (overview, command list)
2. https://documentation.red-gate.com/flyway/flyway-concepts/migrations (discovery, execution, validation, placeholders, transaction handling)
3. https://documentation.red-gate.com/flyway/flyway-concepts/migrations/versioned-migrations (naming, checksum, roll forward advice)
4. https://documentation.red-gate.com/flyway/flyway-concepts/migrations/repeatable-migrations
5. https://documentation.red-gate.com/flyway/flyway-concepts/migrations/undo-migrations (Teams edition)
6. https://documentation.red-gate.com/flyway/flyway-concepts/migrations/baseline-migrations
7. https://documentation.red-gate.com/flyway/flyway-concepts/migrations/flyway-schema-history-table (states, validate, repair)
8. https://documentation.red-gate.com/flyway/flyway-concepts/migrations/migration-transaction-handling
9. https://documentation.red-gate.com/flyway/flyway-concepts/migrations/migration-placeholders
10. https://documentation.red-gate.com/flyway/flyway-concepts/callbacks
11. https://documentation.red-gate.com/flyway/flyway-concepts/baselines
12. https://documentation.red-gate.com/flyway/reference/commands/baseline
13. https://documentation.red-gate.com/flyway/reference/configuration/flyway-namespace/flyway-baseline-version-setting
14. https://documentation.red-gate.com/flyway/reference/commands/undo
15. https://documentation.red-gate.com/flyway/reference/commands/repair
16. https://documentation.red-gate.com/flyway/reference/commands/info

Other real pages:
17. https://www.postgresql.org/docs/16/app-pgdump.html (pg_dump options)
18. https://dev.mysql.com/doc/refman/8.0/en/mysqldump.html (mysqldump options; I read the intro, option table and invocation syntax)

Lattice (sample) files used: `product-brief.md`, `release/commits.md`, `release/engineer-answers.md`, `release/deprecations-policy.md`, `docs/migrating.md`, `docs/faq.md`, `docs/rollback.md`, `docs/run.md`, `docs/init.md`, `docs/write-migration.md`, `docs/concepts/shadow-copy.md`, `docs/concepts/graph.md`, `docs/concepts/drivers.md`, `docs/reference/{cli,config,env,exit-codes}.md`, `docs/{postgres,mysql,sqlite,install,quickstart,changelog}.md`, `data/support-tickets.csv`, `data/docs-search-queries.csv`, `signals/*`.

Not opened: Flyway pages for `migrate`, `validate`, `clean`, `locations`, `table`, script configuration, and the per-database driver pages. Anything about those is marked not verified.

## 2. What was verified and what was not

| Item | Status |
| --- | --- |
| Flyway concepts and commands described below | Read in the official pages above. No Flyway command was run (Flyway is not installed in this sandbox). |
| `pg_dump` and `mysqldump` options used | Option names confirmed in the pages above. Commands not run against a Postgres or MySQL server. |
| Lattice behaviour | Taken from the sample docs and commits. Commands run only against the SQLite stand-in; that proves nothing about real Lattice on Postgres or MySQL. |
| Every command block in section 6 | Marked **Not verified** or **Stand-in only** individually. |

## 3. Concept map

Labels: **Automatic** (Lattice does it for you), **Manual** (you do it with steps in this guide), **Unsupported** (no Lattice feature found in the supplied facts), **Different** (both have it, behaviour differs). Where the supplied Lattice facts are silent I labelled it Manual or Unsupported and listed an open question; I did not assume Lattice does it.

| Flyway concept (source) | Lattice equivalent | Differences that can bite | Label |
| --- | --- | --- | --- |
| Versioned migration `V001.002__desc.sql`: version, description, checksum, applied once in version order (page 3) | `.sql` file in `migrations/` with a number prefix, e.g. `0001_users.sql` (`docs/write-migration.md`) | Flyway allows dotted or underscore versions and sorts them numerically. Lattice orders by "number prefix" in a single line; branching is not supported (`docs/concepts/graph.md`). Dotted versions and timestamp versions (Flyway Desktop generates timestamps by default, page 3) are not documented for Lattice (Q3). | Manual (rename, renumber) |
| Migration discovery: `locations` property, recursive scan of subfolders (page 2) | `migrations.dir` in `lattice.yaml`, default `migrations` (`docs/reference/config.md`) | Whether Lattice scans subfolders is not documented (Q3). | Manual |
| Schema history table `flyway_schema_history`: who, when, checksum, success flag (pages 2, 7) | Lattice records applied migrations; `lattice status` lists them (`docs/reference/cli.md`) | Storage name and location are not documented. No import of Flyway history. The Flyway table stays in your database untouched by the guide. | Unsupported (no import) |
| `baseline` command and `baselineVersion` (default `"1"`): writes a marker row and treats every migration up to that version as applied (pages 12, 13) | None found | This is the exact feature ticket 6 asks for. Workaround in section 6 keeps the old schema as a standalone file. | Manual workaround; native Unsupported |
| `migrate -baselineOnMigrate` (page 11) | None found | | Unsupported |
| Baseline migration `B<version>__desc.sql`: used only for new environments, older migrations marked ignored (page 6) | None found | Closest manual equivalent is the standalone baseline file for new environments. | Manual workaround |
| Repeatable migration `R__name.sql`, re-applied when checksum changes, run after versioned ones (page 4) | None found | Lattice migrations run once. A changed view or function needs a new numbered migration, written to be safe to run once on the current state (e.g. `CREATE OR REPLACE`). | Unsupported (rewrite) |
| Undo migration `U<version>__desc.sql`, `flyway undo` (Teams edition) (pages 5, 14) | "To undo a migration that already succeeded, write a new migration that reverses it" (`docs/rollback.md`) | No `undo` or `rollback` command (stand-in: unknown command). Flyway's own page says undo does not cope well with destructive changes or with failures on databases without DDL transactions. | Manual (roll forward) |
| Automatic rollback of a failed migration "if possible"; otherwise the migration is marked failed and `repair` removes the history entry (page 8, page 15) | "When a migration fails, Lattice rolls the transaction back and exits non-zero" (`docs/rollback.md`); "uses a transaction where the database allows it" (`docs/run.md`) | Both depend on DDL transaction support. MySQL has none, so a failed Lattice migration "can leave partial changes" (`docs/mysql.md`). Rollback of partial indexes was fixed in rc1 (#505). What Lattice records for a failed migration is not documented (Q5). | Automatic, with the same MySQL limit |
| `group` setting: wrap all pending migrations in one transaction (page 8) | Not documented | Flyway default is one transaction per migration. Lattice's granularity is not documented (Q5). | Unsupported (unknown) |
| Checksums, `validate`, `repair` (page 7) | Not documented | Flyway detects edited applied migrations. For Lattice there is no documented detection, so treat applied files as immutable by process (code review rule) until maintainers answer (Q6). | Unsupported (unknown) |
| `info` command (page 16) | `lattice status` (applied list) and `lattice plan` (what would run) | `status` lists applied migrations; no per-state table like Flyway's Pending/Failed/Out of Order. | Different |
| `migrate` | `lattice apply` | Lattice `apply` has `apply.timeout`, default 30s (see Q8 for the unit). | Different |
| Dry run script (page 2, "Deployment reports") | `lattice plan`, `lattice shadow run` | Shadow run copies the schema (not data) into a temp database, runs the migration there, and reports statements, locks and duration. It needs a database user that can create databases (`docs/concepts/shadow-copy.md`). The deprecated `lattice dry-run` goes away in 1.2 (#502), use `plan`. | Different |
| Shadow and build environments restored to baseline state (page 11) | Shadow copy built from the live schema each time | In Flyway you provision the shadow from a baseline. In Lattice the shadow is a copy of the target's current schema, so no separate baseline file is needed for shadow runs. | Different |
| Callbacks such as `afterMigrate.sql` (page 10) | None found | Move recompiles, `VACUUM`, grants etc. into your deploy pipeline or into normal migrations. | Unsupported |
| Placeholders `${name}` in SQL migrations (page 9) | None found in the migration docs | Resolve placeholders to literal values before converting. A literal `${...}` left in a Lattice file would be sent to the database as is [INFERENCE, not tested]. | Unsupported (resolve first) |
| Java migrations and script migrations (page 2) | Migrations are `.sql` files only (`docs/write-migration.md`) | Reimplement as SQL, or run them outside Lattice. | Unsupported |
| Per-script `.conf` files, `executeInTransaction` (page 2, 8) | None found | Postgres statements that cannot run in a transaction (for example `CREATE INDEX CONCURRENTLY`) need a maintainer answer (Q5). | Unsupported (unknown) |
| `flyway.conf` / `flyway.toml` url, user, password | `lattice.yaml` `db`, or env var `DATABASE_URL` (works for every driver, `product-brief.md`) | `LATTICE_DB` is deprecated; `MYSQL_URL` and `LATTICE_DB` are no longer read in rc1 (#507). Several current docs pages still tell users to use them (see Q9). The driver comes from the `DATABASE_URL` scheme; `init --driver` was removed (#491). | Manual |
| Supported databases: many, including Oracle, SQL Server, MongoDB (page 1) | PostgreSQL 12 to 16, MySQL 5.7 and 8.0, SQLite (beta) | If you use anything else, stop: Lattice cannot manage it. | Unsupported |

## 4. Pre-migration checklist

Do these before touching anything. Check each box and write the date.

- [ ] **Freeze window agreed.** No Flyway migrations are merged or deployed from the moment you capture the baseline until cutover. This guide makes no zero-downtime promise: the tool switch does not itself change an existing schema on the recommended path, but your deploy pipeline must not run Flyway and Lattice against the same database at the same time.
- [ ] **Edition known.** Flyway undo and custom validation rules are Teams features (pages 5, 7). Note whether you rely on them; neither has a Lattice counterpart.
- [ ] **Database and version supported by Lattice** (Postgres 12 to 16, MySQL 5.7 or 8.0, SQLite beta). 
- [ ] **Backups taken and a restore actually tested** for every environment you will touch. Flyway's own undo page recommends a tested backup and restore strategy independent of the migrations (page 5); the same applies here.
- [ ] **Inventory of existing migrations.** Count versioned (`V`), repeatable (`R`), undo (`U`), baseline (`B`) files, plus Java or script migrations, callbacks, placeholders and `.conf` files. Sample commands (Stand-in only, run on a 4-file scratch folder with 3 `V` and 1 `R`; **Not verified** on your project; adjust the folder to your `locations`):
  ```
  for p in V R U B; do printf "%s: " $p; find flyway/sql -type f -name "$p*__*.sql" | wc -l; done
  find flyway/sql -type f ! -name '*.sql' | wc -l      # Java/script/conf/other files, if they live here
  grep -rl '\${' flyway/sql | wc -l                      # files using placeholders
  ```
- [ ] **Features that do not map are listed and have an owner**: any `R__` files, callbacks, placeholders, Java/script migrations, `group`, `.conf` files (see section 3).
- [ ] **All environments are at the same Flyway version.** Flyway's baselines page says downstream environments should be in sync before you start; if they are not, either reset them to the same state or create multiple baselines (page 11). This guide covers only the in-sync case; multiple baselines are not covered (Q10).
- [ ] **No failed, missing or out-of-order entries** in each environment. Run `flyway info` and read the state column; the possible states (Failed, Missing, Out of Order, Below Baseline and so on) are listed on page 7. **Not verified** (Flyway not run here).
- [ ] **A user that can create databases exists** for shadow runs (`docs/concepts/shadow-copy.md`).
- [ ] **Lattice version pinned** (1.0.0-rc1 or later) and `lattice version` checked. If you start from a 0.9 `lattice.toml`, run `lattice config migrate` (#490; the stand-in prints a warning that `lattice.toml` is ignored in 1.0).
- [ ] **Connection string is in `DATABASE_URL`**, not `MYSQL_URL` or `LATTICE_DB`.

## 5. What "baseline" means here

Flyway's baseline marks the starting state before any migration runs and writes it to the history table; migrations up to `baselineVersion` count as applied (pages 11, 12). Lattice has no such marker in the facts supplied. So this guide splits the idea into two files you control:

- `baseline/schema.sql`: the schema as it is today, kept **outside** `migrations/`. It is loaded by your own tooling (`psql`, `mysql`, `sqlite3`) into new empty environments only.
- `migrations/0001_*.sql` onward: new changes only. Lattice applies these to every environment, old and new.

Consequence you must accept: for a new environment, the baseline file is loaded **before** `lattice apply`. Both steps must be in your provisioning script and CI. Nothing in Lattice enforces the order.

## 6. Step-by-step conversion

Use a safe copy first at every stage. Do not run steps against production until steps 1 to 8 pass on a restored copy.

### Step 1. Archive the Flyway project

Keep the 200 migration files, config and the `flyway_schema_history` table. Tag the commit, e.g. `git tag flyway-final`. Do not delete anything yet. You need these for rollback (section 7). **Not verified** (plain git).

### Step 2. Pick the source of truth for the baseline

Use the schema of an in-sync environment (production or a restored copy), not a schema rebuilt from the 200 files. Flyway's baselines page notes that a script capturing a mature database can need iteration, and lists the cases to handle: invalid objects, objects such as SQL Server file groups that migrations cannot express, cross-database dependencies or linked databases, and very large schemas (page 11).

### Step 3. Capture the schema into `baseline/schema.sql`

PostgreSQL (**Not verified**, options confirmed on page 17; `dbname` may be a connection string per that page):
```
mkdir -p baseline
pg_dump --schema-only --no-owner --no-privileges \
  --exclude-table=flyway_schema_history \
  --file=baseline/schema.sql "$DATABASE_URL"
```
- `--schema-only` dumps definitions without data; `--no-owner` and `--no-privileges` avoid owner and grant statements that fail for a different user; `--exclude-table` takes a pattern, so use `schema.table` if the history table is not in the default schema, and use your configured name if you changed Flyway's `table` setting.
- If you rely on reference data that Flyway migrations inserted (for example lookup rows), `--schema-only` does not contain it. Load it separately (Q11).

MySQL (**Not verified**, options confirmed on page 18):
```
mysqldump --no-data --routines --events --triggers \
  --ignore-table=YOUR_DB.flyway_schema_history \
  --result-file=baseline/schema.sql YOUR_DB
```
`--no-data` skips table contents; `--routines` and `--events` add stored routines and events; `--triggers` is listed in the option table; check whether your mysqldump version includes triggers by default. `--result-file` avoids the UTF-16 problem the MySQL page describes for PowerShell redirection.

SQLite, Stand-in only (this is what I ran, with the `sqlite3` shell, on a scratch database):
```
sqlite3 prod.db .schema | grep -v flyway_schema_history > baseline/schema.sql
```
The output needed a manual edit (the shell appended a `/* ... */` comment after a view). Read the file before trusting it.

Open the dump and remove or fix anything Lattice or your database user cannot run. Resolve any `${placeholder}` text by hand if you pasted pieces from old migrations.

### Step 4. Create the Lattice project

```
lattice init
```
Stand-in only: wrote `lattice.yaml` (with `db: ${DATABASE_URL}`, `apply.timeout: 30s`, `migrations.dir: migrations`) and an empty `migrations/`. In 1.0 `init` has no `--driver` flag (#491); the stand-in rejects `--driver`. Set `DATABASE_URL` (for example `postgres://user:pass@host/db`).

### Step 5. Start numbering at 0001 with the next real change

Put your next planned schema change in `migrations/0001_<name>.sql`. Do **not** copy the old `V1` to `V200` files in. If you want a no-risk first migration while you test, use a harmless change in a copy only.

### Step 6. Rebuild a copy of production and run Lattice against it

1. Restore the production backup into a scratch database (your own tooling, **Not verified**).
2. Point `DATABASE_URL` at it.
3. Run:
   ```
   lattice plan
   lattice shadow run
   lattice apply
   lattice status
   ```
   Stand-in only, on a copy of a SQLite database that had 2 tables, 1 index, 1 view and a Flyway-style history table: `shadow run` reported "copied schema, ran 1 migration(s)", `plan` reported "1 migration(s), 1 statement(s), lock risk medium (54/100), estimated 1s", `apply` printed "1 migration applied", and `status` listed `0001_orders_status.sql`. The old Flyway-style table stayed in place and was not changed. The stand-in also created a table `lattice_migrations` in the target; real Lattice's storage is undocumented (Q1).
4. Read the plan, lock risk and duration before approving. On a real run, check `apply.timeout` against the longest statement (Q8).

### Step 7. Prove the baseline reproduces production

Build a fresh empty database, load the baseline, apply Lattice, and compare its schema to the migrated copy from step 6:
```
psql "$FRESH_DATABASE_URL" -f baseline/schema.sql   # not verified; psql page not opened
DATABASE_URL="$FRESH_DATABASE_URL" lattice apply
pg_dump --schema-only --no-owner --no-privileges --exclude-table=flyway_schema_history "$FRESH_DATABASE_URL" > fresh.sql
pg_dump --schema-only --no-owner --no-privileges --exclude-table=flyway_schema_history "$COPY_DATABASE_URL"  > copy.sql
diff fresh.sql copy.sql
```
Stand-in only, SQLite: loaded `baseline/schema.sql` with `sqlite3`, ran `lattice apply` (1 migration applied), and the sorted `.schema` of the fresh database matched the migrated copy (run B), ignoring the two tracking tables. The Postgres form above is **Not verified**; the diff may show harmless ordering differences, so read it, do not just count lines. Lattice's own tracking storage will appear in the real diff and you should exclude it (name unknown, Q1).

### Step 8. Wire CI and provisioning

Run `lattice plan` (and `shadow run` if your user may create databases) on pull requests. New environments: load `baseline/schema.sql`, then `lattice apply`. Existing environments: `lattice apply` only. A GitHub Actions setup step `lattice-demo/setup-lattice@v1` exists per `product-brief.md`; no docs page covers it yet (ticket 2, ticket 16), so treat its inputs as unknown.

### Step 9. Cut over

1. Announce the freeze; stop Flyway jobs (remove the `flyway migrate` step from the pipeline, do not just skip it).
2. Take a fresh backup and record its identifier.
3. Run `lattice plan` and `lattice shadow run` against production-like data volume if possible; confirm lock risk.
4. Run `lattice apply` for the first new migration. Check `lattice status`.
5. Run the verification checklist in section 9.
6. Leave Flyway files, config and the history table in place for the rollback window (section 7).

Lock conflicts: Lattice reports error **E1042** when a migration needs a lock held by another session. That is an application or job holding the lock; wait or end that session and retry (`product-brief.md`). The stand-in returned this with exit code 3 when forced; `docs/reference/exit-codes.md` lists only 0, 1 and 2 (Q7).

### Do not do this: replay the 200 files

Renaming `V1__a.sql` ... `V200__z.sql` into `0001_...` ... `0200_...` and running them is only safe on an empty database. On an existing database Lattice would treat all 200 as pending (no way to mark them applied was found) and the first one that creates an existing object fails. On the stand-in, a failing migration was rolled back and exit code was 1 (run D). It is a valid way to build a fresh environment and a good *test* of the baseline (compare results), but it is not the route to adopt existing databases. Renumbering also loses Flyway's dotted-version ordering (Q3).

## 7. Parallel run and rollback

### Parallel run (what is safe)

- Flyway stays the only tool that applies changes to a given database until cutover. During the parallel period, use Lattice read-only on copies: `plan` and `shadow run` (shadow copy copies schema only, never data).
- Never let both tools apply changes to the same database in the same release. A change applied by one is invisible to the other's history.
- Duration: one full release cycle is a reasonable minimum so that a real change is planned by both. That recommendation is mine, not from any source.

### Rollback by stage

| Stage | State | How to go back |
| --- | --- | --- |
| Before cutover (steps 1 to 8) | Production untouched. Flyway still applies changes. | Delete the Lattice project folder. Nothing in production changes. |
| After cutover, before any Lattice migration was applied to production | Flyway's history table and files are intact. The stand-in created its own tracking table and did not touch Flyway's table. Real Lattice may create its own record on first run (Q1). | Re-add the `flyway migrate` pipeline step from tag `flyway-final`. Run `flyway info` (page 16) and `flyway validate` (described on page 7) to confirm history and files still agree. **Not verified.** The Lattice tracking record can stay or be dropped by hand; nothing in the docs says it causes harm (Q1). |
| After Lattice applied N migrations to production | Schema is ahead of Flyway's history by N changes. | Three options. (a) Restore the cutover backup: loses all data written since. (b) Stay on Lattice and write reverse migrations as new numbered files (`docs/rollback.md`). (c) Return to Flyway by writing those N changes as new `V` files and running them against an environment that does not yet have them; production already has them, so they would fail or double-apply. The Flyway pages I opened do not describe marking a migration as applied without running it, other than `baseline`, and the baselines page says Flyway will not baseline over an existing schema history table (page 11). Editing `flyway_schema_history` by hand is not described in any page I opened and is not recommended. Plan for (a) or (b). |
| A single Lattice migration fails | Transaction rolled back where the database allows it (`docs/rollback.md`). | Fix and re-run. On MySQL there is no transactional DDL, so inspect for partial changes (`docs/mysql.md`); rc1 now drops partially created indexes on rollback (#505). Stand-in, SQLite only: run D, a migration with a statement that fails after a valid `ALTER TABLE` left the table unchanged and exit code 1. |

Keep the Flyway archive and the pre-cutover backup for at least one release cycle after cutover. [That duration is a recommendation, not a documented rule.]

## 8. Unsupported or different behaviours (no spin)

1. **No baseline, no import.** Existing history is not carried over. Your old audit trail lives only in Flyway's history table and git. Workaround: keep both; section 6.
2. **New environments are two steps** (load baseline, then apply). Forgetting the first step gives you only the new migrations applied to an empty database. Workaround: script it, and test it in CI by comparing against a migrated copy (step 7).
3. **Repeatable migrations are gone.** Views, procedures and functions you maintained as `R__` files must be re-expressed as numbered migrations when they change. Workaround: write each change with `CREATE OR REPLACE` where the database supports it.
4. **No undo command.** Reversals are new migrations (`docs/rollback.md`). Destructive changes (drop, delete, truncate) cannot be reversed by SQL alone, with or without undo scripts (page 5). Take a backup first.
5. **No callbacks or placeholders.** Move that logic into the pipeline or into the SQL itself.
6. **SQL only.** Java and script migrations must be rewritten or run elsewhere.
7. **No documented checksum or edit detection.** Treat applied migration files as immutable by policy.
8. **Linear history only.** No branching (`docs/concepts/graph.md`). Flyway's out-of-order states have no documented Lattice equivalent.
9. **Narrower database support:** Postgres 12 to 16, MySQL 5.7 and 8.0, SQLite beta. SQLite production use: the beta wording is unclear (ticket 14).
10. **MySQL has no transactional DDL**, as for Flyway on MySQL (page 8 describes implicit commits in MySQL). A failed migration can leave partial changes in both tools.
11. **Pre-1.0 moving parts:** the config file changes from `lattice.toml` to `lattice.yaml`, `init --driver` is gone, `dry-run` is deprecated (removal in 1.2, no date announced). The current `docs/quickstart.md` and `docs/mysql.md` still show old behaviour (tickets 1, 7, 12, 15, 18).
12. **Your existing `flyway_schema_history` table remains** after migration. Lattice does not use it. Whether it matters to `shadow run` or `plan` is not documented (Q4).

## 9. Post-migration verification checklist

- [ ] `lattice version` shows the pinned version on every machine and in CI.
- [ ] `lattice status` lists the migrations you expect, in order, on every environment.
- [ ] `lattice plan` on each environment reports nothing unexpected pending.
- [ ] A fresh database built from `baseline/schema.sql` plus `lattice apply` has the same schema as a migrated copy of production (step 7 diff clean or every difference explained).
- [ ] Row counts for key tables unchanged before and after cutover (your own check; **Not verified**).
- [ ] Application smoke tests pass against the cutover database.
- [ ] CI runs `plan` on pull requests and fails on non-zero exit codes (0 success, 1 migration failed, 2 bad configuration; `docs/reference/exit-codes.md`).
- [ ] No pipeline step still calls `flyway migrate`.
- [ ] Backup and Flyway archive are retained and restore has been rehearsed once.
- [ ] Audit evidence exists for approvals if required (Lattice Cloud approvals and audit log export are covered in `docs/cloud/`; not part of this migration).

### Reference links

Lattice docs (sample): [Migrating from other tools](/docs/migrating), [FAQ](/docs/faq), [Install](/docs/install), [Init](/docs/init), [Write a migration](/docs/write-migration), [Run](/docs/run), [Rollback](/docs/rollback), [Shadow copy](/docs/concepts/shadow-copy), [Migration graph](/docs/concepts/graph), [Drivers](/docs/concepts/drivers), [Lock risk](/docs/lock-risk), [Config reference](/docs/reference/config), [Environment](/docs/reference/env), [Exit codes](/docs/reference/exit-codes), [CLI reference](/docs/reference/cli), [PostgreSQL notes](/docs/postgres), [MySQL notes](/docs/mysql), [SQLite (beta)](/docs/sqlite), [Changelog](/docs/changelog).

Flyway pages: items 2 to 16 in section 1.

## 10. Stand-in run log

All on `tools/lattice` 1.0.0-rc1 (stand-in), SQLite only, in a throwaway folder that was deleted afterwards. Not product behaviour.

| Run | What | Result |
| --- | --- | --- |
| A | Existing SQLite DB with 2 tables, 1 index, 1 view and a Flyway-style table; project with one new migration `0001_orders_status.sql`; `plan`, `shadow run`, `apply`, `status` | Only the new migration applied; Flyway-style table untouched |
| B | Fresh DB: load baseline via `sqlite3`, then `lattice apply`; compare `.schema` with run A result | Identical (ignoring tracking tables) |
| C | Baseline file placed inside `migrations/` and applied to an existing DB | `E2001 ... table users already exists`, rolled back, exit 1 |
| D | New migration with a valid `ALTER TABLE` then a failing `CREATE TABLE` | Rolled back, no partial column, exit 1 |
| E | Reverse change as a new migration | Applied as `0002`; `status` lists both |
| F | `LATTICE_LOCK_HELD=1 lattice apply` | `error E1042 ...`, exit 3 |
| G | Postgres URL | Output labelled `[simulated]`; no connection made |
| H | `lattice baseline`, `lattice rollback` | `error: unknown command`, exit 2 |

## 11. Open questions for maintainers

1. Is there, or will there be before 1.0, a way to mark migrations as applied without running them (a baseline or "adopt" command)? Where does Lattice store applied migrations (table name, schema, columns) and is it safe to seed or exclude it from dumps and diffs?
2. `docs/migrating.md` says "write a first migration that matches your current schema". On an existing database that migration would try to create objects that exist. What does real Lattice do, and should that page be rewritten to match this guide or the real answer?
3. Migration filename rules: required digit width, can numbers exceed 9999, are dotted versions or timestamps accepted, are subfolders scanned, how are duplicates handled?
4. Does `plan`, `shadow run` or the shadow copy treat unknown tables (such as `flyway_schema_history`) as part of the schema, or is there an ignore list?
5. Transaction granularity: one transaction per migration or per `apply`? How are statements that cannot run in a transaction handled (for example `CREATE INDEX CONCURRENTLY` on Postgres)? What is recorded when a migration fails on MySQL?
6. Does Lattice detect that an already-applied migration file was edited?
7. Exit code for E1042: `docs/reference/exit-codes.md` lists only 0, 1, 2. The stand-in used 3, which is not evidence.
8. `apply.timeout`: `product-brief.md` says "in seconds", the engineer answer for ticket 4 says "something like 10m". Which is correct, and does it apply to loading large baselines through `lattice apply`?
9. Stale docs: `docs/reference/env.md` (`LATTICE_DB`), `docs/mysql.md` (`MYSQL_URL`, 5.7 only), `docs/quickstart.md` (`--driver`, `lattice.toml`) and `docs/faq.md` ("in the config file") disagree with rc1. Which should this guide link to until they are fixed? `product-brief.md` says `MYSQL_URL` was removed in 0.9 and `LATTICE_DB` is only deprecated, while `release/commits.md` (#507) says neither is read in rc1; which is right? Also: `product-brief.md` says MySQL 8.0 was added in 0.9; `release/commits.md` says it moves from experimental to stable in rc1. Which is current?
10. Environments not in sync at migration time: should the guide offer a supported path, or is "bring them in sync first" correct?
11. Reference data inserted by old Flyway migrations is not in a schema-only dump. Should the guide recommend a data-dump step, or a separate seed migration?
12. Does Lattice plan to ship a Flyway importer? Evidence of demand: ticket 6, 39 zero-result searches for "flyway migrate", and AI question 9 in `signals/ai-questions.md`. No decision recorded in the supplied files.
13. Should the guide say anything about Lattice Cloud (approvals, audit log) for the cutover run?
14. Re-verify every command here when 1.0 ships; this draft targets 1.0.0-rc1.
