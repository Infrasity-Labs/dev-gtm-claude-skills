# Example run: API Examples

A recorded run of `/cmo-api-examples` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We need API examples. Write recipes for the CLI so users see how to do real tasks, with expected output and errors.

## The result

# CLI examples library: Atlas CLI (stand-in for Lattice), 2026-12-29

Scope note: Lattice is FICTIONAL and its CLI does not exist, so this library documents the real Atlas CLI as a stand-in. Every command below was run with `atlas version v1.4.9-c526060-canary` on macOS, against SQLite files in a scratch folder, on 2026-12-29. Outputs marked "real output" were copied from those runs (timings trimmed). Nothing is marked illustrative because nothing was invented. Not run: Docker dev databases (`docker://...`), PostgreSQL, MySQL and PowerShell. Reference: https://atlasgo.io/cli-reference (opened).

Shared setup for all examples (bash):
```bash
export DB_URL="sqlite://app.db"            # target database (no secrets for SQLite)
export DEV_URL="sqlite://dev?mode=memory"  # throwaway dev database
```
For server databases keep the password in an environment variable, for example `export DB_URL="postgres://app:${DB_PASSWORD}@localhost:5432/app?sslmode=disable"` (shape only, not run). Create `schema.sql`:
```sql
CREATE TABLE users (
  id integer PRIMARY KEY AUTOINCREMENT,
  name text NOT NULL,
  email text NOT NULL UNIQUE
);
```

## Index (layout: `examples/<job>/README.md`)
1. `examples/apply-desired-schema/` - I want to create my database from a SQL file.
2. `examples/preview-schema-change/` - I want to see the SQL before changing anything.
3. `examples/inspect-database/` - I want to read my database as code.
4. `examples/export-schema-sql/` - I want the schema as plain SQL.
5. `examples/diff-two-states/` - I want the SQL between a database and a file.
6. `examples/generate-migration-file/` - I want a versioned migration file.
7. `examples/list-migration-files/` - I want to see my migration files.
8. `examples/validate-directory/` - I want to check the directory is intact.
9. `examples/rehash-after-edit/` - I edited a migration by hand and need to fix the checksum.
10. `examples/check-status/` - I want to know what is pending.
11. `examples/apply-migrations/` - I want to run pending migrations.
12. `examples/lint-migrations/` - I want safety checks on a migration.
Plus the recipe `examples/recipe-plan-validate-apply-verify/`.

## 1. apply-desired-schema
Job: I want to create my database from `schema.sql`. Prerequisites: Atlas installed, `schema.sql`, `DB_URL`, `DEV_URL`.
```bash
atlas schema apply --url "$DB_URL" --to file://schema.sql --dev-url "$DEV_URL" --auto-approve
```
Real output (trimmed): `Planning migration statements (2 in total):` then `-- create "users" table`, `-- create index "users_email" to table: "users"`, then `Applying approved migration (2 statements in total):` and `-- 1 migration / -- 2 sql statements`. Exit 0.
Common error: omit the dev database. Real output: `Error: --dev-url cannot be empty. See: https://atlasgo.io/atlas-schema/sql#dev-database`. Fix: pass `--dev-url "$DEV_URL"`. Drop `--auto-approve` in real use so you can review the plan.

## 2. preview-schema-change
Job: I want to see the SQL before changing anything. Prerequisites: example 1 done, `schema2.sql` with an extra `created_at text` column.
```bash
atlas schema apply --url "$DB_URL" --to file://schema2.sql --dev-url "$DEV_URL" --dry-run
```
Real output: `Planning migration statements (1 in total):` `-> ALTER TABLE \`users\` ADD COLUMN \`created_at\` text NULL;` then `-- no diagnostics found`, `Running dry-run migration`, `-- 1 migration`. Exit 0.
Common error: wrong file path. Real output: `Error: stat nope.sql: no such file or directory`. Fix: check the `--to file://` path.

## 3. inspect-database
Job: I want to read my database as code. Prerequisites: example 1 done.
```bash
atlas schema inspect --url "$DB_URL"
```
Real output (trimmed): `table "users" { ... column "email" { null = false  type = text } ... index "users_email" { unique = true columns = [column.email] } }` and `schema "main" {}`. Exit 0.
Common error: a typo in the driver name. Real output: `Error: sql/sqlclient: unknown driver "sqlit". See: https://atlasgo.io/url`. Fix: use `sqlite://`, `postgres://`, `mysql://`.

## 4. export-schema-sql
Job: I want the schema as plain SQL.
```bash
atlas schema inspect --url "$DB_URL" --format '{{ sql . }}'
```
Real output: `-- Create "users" table` `CREATE TABLE \`users\` (...)` and `CREATE UNIQUE INDEX \`users_email\` ON \`users\` (\`email\`);`. Exit 0.
Common error: using double quotes around the template lets the shell expand it. Fix: single quotes (not run, general shell rule).

## 5. diff-two-states
Job: I want the SQL that turns the database into `schema2.sql`.
```bash
atlas schema diff --from "$DB_URL" --to file://schema2.sql --dev-url "$DEV_URL"
```
Real output: `-- Add column "created_at" to table: "users"` `ALTER TABLE \`users\` ADD COLUMN \`created_at\` text NULL;`. Exit 0.
Common error: no dev URL. Real output: `Error: --dev-url cannot be empty. See: https://atlasgo.io/atlas-schema/sql#dev-database`.

## 6. generate-migration-file
Job: I want a versioned migration file from my desired schema.
```bash
atlas migrate diff create_users --dir file://migrations --to file://schema.sql --dev-url "$DEV_URL"
```
Real output: none on success (exit 0); the folder now holds `<timestamp>_create_users.sql` and `atlas.sum`.
Common error: missing dev URL. Real output: `Error: required flag(s) "dev-url" not set`.

## 7. list-migration-files
Job: I want to see my migration files.
```bash
atlas migrate ls --dir file://migrations
```
Real output: `20261228204233_create_users.sql`. Exit 0.
Common error: directory does not exist. Real output: `Error: sql/migrate: stat nomig: no such file or directory`.

## 8. validate-directory
Job: I want to check the directory matches `atlas.sum` and the SQL runs.
```bash
atlas migrate validate --dir file://migrations --dev-url "$DEV_URL"
```
Real output on a clean directory: nothing, exit 0.
Common error after a hand edit. Real output: `You have a checksum error in your migration directory. L2: 20261228204233_create_users.sql was edited ... Error: checksum mismatch` (exit 1). Fix: example 9.

## 9. rehash-after-edit
Job: I edited a migration by hand and need to refresh the checksum. Prerequisite: you intend the edit.
```bash
atlas migrate hash --dir file://migrations
```
Real output: none, exit 0; `atlas.sum` is rewritten and example 8 passes again.
Common error: wrong directory. Real output: `Error: sql/migrate: stat nomig: no such file or directory`. Warning: do not rehash a file already applied elsewhere.

## 10. check-status
Job: I want to know what is pending.
```bash
atlas migrate status --dir file://migrations --url "$DB_URL"
```
Real output before apply: `Migration Status: PENDING`, `Current Version: No migration applied yet`, `Pending Files: 1`. After apply: `Migration Status: OK`, `Next Version: Already at latest version`.
Common error: wrong directory path, same stat error as example 7.

## 11. apply-migrations
Job: I want to run pending migrations. Prerequisite: examples 6 to 8.
```bash
atlas migrate apply --dir file://migrations --url "$DB_URL" --dry-run   # preview
atlas migrate apply --dir file://migrations --url "$DB_URL"
```
Real output: `Migrating to version 20261228204233 (1 migrations in total):` with the SQL and `-- 1 migration / -- 2 sql statements`. Running it again prints `No migration files to execute`.
Common error: a file changed after hashing. Real output: the same `checksum mismatch` block as example 8, exit 1, nothing executed.

## 12. lint-migrations
Job: I want safety checks on a migration.
```bash
atlas migrate lint --dir file://migrations --dev-url "$DEV_URL" --latest 1
```
Real output on this Community-style binary without login: `Abort: Starting with v0.38, 'atlas migrate lint' is available only to Atlas Pro users. ... atlas login` (exit 1). The lint success output was not run, so it is not shown.
Common error: the one above. Fix: `atlas login` (opens a browser; not run here).

## Recipe: plan, validate, apply, verify (real run, fresh folder)
```bash
set -e
export DB_URL="sqlite://app.db" DEV_URL="sqlite://dev?mode=memory"
atlas migrate diff create_users --dir file://migrations --to file://schema.sql --dev-url "$DEV_URL"
atlas migrate validate --dir file://migrations --dev-url "$DEV_URL"
atlas migrate apply --dir file://migrations --url "$DB_URL" --dry-run
atlas migrate apply --dir file://migrations --url "$DB_URL"
atlas migrate status --dir file://migrations --url "$DB_URL"
```
Result: five calls, exit 0. Final real output: `Migration Status: OK`, `Executed Files: 1`, `Pending Files: 0`. Gotcha seen in the same run: `atlas schema diff --from "$DB_URL" --to file://migrations` printed a `DROP TABLE atlas_schema_revisions` because the tracking table is not in the directory, so do not use that as the verify step.

## Verification table
| Example | Checked against | Status |
|---|---|---|
| 1 to 12, recipe: flags `--url`, `--to`, `--dev-url`, `--auto-approve`, `--dry-run`, `--dir`, `--format`, `--from`, `--latest` | https://atlasgo.io/cli-reference (opened) | verified against reference |
| 1 to 11, recipe | Executed, atlas v1.4.9-c526060-canary, SQLite, 2026-12-29 | real output |
| 12 success output | Not run (needs login) | unchecked |
| Server databases, Docker dev URLs | Not run | unchecked |

## Maintainer checklist (each release)
- [ ] Re-run every command on the new Atlas version and diff the output.
- [ ] Re-open the CLI reference and confirm flags still exist.
- [ ] Re-test one PostgreSQL or MySQL variant with a Docker dev URL.
- [ ] Re-check which commands need `atlas login`.
- [ ] Update the date and binary version at the top.
