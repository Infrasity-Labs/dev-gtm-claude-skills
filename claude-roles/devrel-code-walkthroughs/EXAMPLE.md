# Example run: Code Walkthroughs

A recorded run of `/devrel-code-walkthroughs` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Developers copy our examples repo but do not understand it. Write a walkthrough for the sample that shows how a migration gets planned.

## The result

# Code walkthrough: how Atlas turns an HCL schema into a migration file (stand-in repo)

STAND-IN NOTICE: the Lattice examples repo is fictional and could not be read, so nothing here describes Lattice code. This walks through a real public example from a comparable tool: https://github.com/ariga/atlas-examples, folder `atlashcl/migrate-diff-hcl`, cloned on 2026-12-29 at commit 22ec4bb (last change to this folder: 2025-11-21). All snippets were copied from the cloned files. Nothing was run (no Atlas CLI on the machine, and the README requires `atlas login`).

## Question answered

How does this example get from a schema written in HCL to a new SQL migration file when you run `atlas migrate diff --env local`?

## File map

| File | Purpose |
|---|---|
| `README.md` | Step by step: log in, run `migrate diff`, expected SQL, and a variation about schema qualifiers. |
| `atlas.hcl` | Config: the throwaway dev database (Docker Postgres with a baseline) and the `local` environment. |
| `schema.pg.hcl` | The desired schema: a `users` table and an `auth_users` view. |

Language: HCL (Atlas config language) with SQL inside. Versions the code needs: Docker image `postgres:15` (pinned in `atlas.hcl`); the Atlas CLI version is not stated in the folder (not verified). The root `go.mod` of the repo pins `ariga.io/atlas v0.3.3-0.20220131083705-d04db52bbc35` and `go 1.17`, but that belongs to the Go examples, not to this folder.

## Before you run it

- Install the Atlas CLI. The Atlas getting started page gives `curl -sSf https://atlasgo.sh | sh` or `brew install ariga/tap/atlas` (https://atlasgo.io/getting-started, opened). Not run here.
- Docker must be running: `atlas.hcl` starts a `postgres:15` container as the dev database.
- Run `atlas login` first: README step 1 requires it (README.md line 3). Why a login is needed is not explained in the folder.
- No environment variables or secrets are used in these three files.
- Run commands from `atlashcl/migrate-diff-hcl/`, because `src = "file://schema.pg.hcl"` is a relative path.

## Walkthrough stops

### Stop 1: the command and what it should produce
`atlashcl/migrate-diff-hcl/README.md` lines 5-6:
```
2\. Run `atlas migrate diff --env local`. Note that Atlas creates a new migration file with `users` and `auth_users` defined. 
However, resources defined in the baseline file/schema are not included in the diff.
```
What it does: one command, `migrate diff`, compares the desired schema to the migration history and writes a new SQL file. Why `--env local`: it selects the `env "local"` block. Confusing for newcomers: the README says Atlas "creates a new migration file", but nothing in the three files says where migration files are written (see Issues).

### Stop 2: the environment ties the schema to the dev database
`atlashcl/migrate-diff-hcl/atlas.hcl` lines 24-27:
```
env "local" {
  src = "file://schema.pg.hcl"
  dev = docker.postgres.dev.url
}
```
What it does: `src` is the desired schema; `dev` is the URL of a scratch database Atlas uses to compute the diff. Why: Atlas needs a real database to normalise SQL, and it does not touch your real one. Confusing: `docker.postgres.dev.url` refers to the block defined at the top of the same file (stop 5).

### Stop 3: the desired table
`atlashcl/migrate-diff-hcl/schema.pg.hcl` lines 1-9:
```
schema "public" {}

table "users" {
  schema = schema.public
  column "id" {
    type = uuid
    default = sql("auth.random_user_id()")
  }
}
```
What it does: declares schema `public` and a `users` table with one `uuid` column whose default calls `auth.random_user_id()`. Why: the diff will contain a `CREATE TABLE` for this. Confusing: the default calls a function in another schema (`auth`) that this file never defines; it comes from the baseline (stop 6).

### Stop 4: the desired view
`atlashcl/migrate-diff-hcl/schema.pg.hcl` lines 11-23:
```
view "auth_users" {
  schema = schema.public
  column "id" {
    type = int
  }
  // language=postgresql
  as = <<SQL
   SELECT id FROM users JOIN auth.users USING (id)
  SQL
  depends_on = [
    table.users,
  ]
}
```
What it does: declares `auth_users` as a view over `users` joined to `auth.users`, with `depends_on` so the table is created first. Confusing: `auth.users` is also defined only in the baseline.

### Stop 5: the dev database definition
`atlashcl/migrate-diff-hcl/atlas.hcl` lines 1-4:
```
docker "postgres" "dev" {
  image  = "postgres:15"
  schema = "public"
  // language=postgresql
```
What it does: tells Atlas to start a Postgres 15 container as the dev database, restricted to schema `public`. Why: restricting to one schema is why the generated SQL has no schema qualifier (README lines 19-21).

### Stop 6: the baseline that makes `auth` exist
`atlashcl/migrate-diff-hcl/atlas.hcl` lines 5-21:
```
  baseline = <<SQL
   -- 1
   CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
   -- 2
   CREATE SCHEMA "auth";
   -- 3
   CREATE TABLE "auth"."users" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), PRIMARY KEY ("id"));
   -- 4
   CREATE FUNCTION "auth"."random_user_id"()
   RETURNS uuid
   AS $$
       SELECT "auth"."users"."id"
       FROM "auth"."users"
       ORDER BY random()
       LIMIT 1
   $$ LANGUAGE SQL;
  SQL
```
What it does: runs this SQL on the dev database before the diff, creating the `auth` schema, the `auth.users` table and `auth.random_user_id()`. Why: the objects in the baseline exist before the diff, so they are not included in it (README.md lines 5-6: "resources defined in the baseline file/schema are not included in the diff"). Confusing: the numbered SQL comments (-- 1 to -- 4) are only labels.

### Stop 7: removing the schema restriction changes the output
`atlashcl/migrate-diff-hcl/README.md` lines 27-33:
```
```diff
docker "postgres" "dev" {
  image  = "postgres:15"
- schema = "public"
  ...
}
```
```
What it does: shows that deleting `schema = "public"` from the dev database definition makes the generated SQL schema qualified, for example `CREATE TABLE "public"."users"` (README.md lines 38-43). Confusing: a reader may edit `atlas.hcl` and forget to delete the old migrations directory before re-running, as README line 35 requires.

## Data flow

```
schema.pg.hcl (desired state)  --src-->  [ atlas migrate diff --env local ]  --writes--> new .sql migration file
atlas.hcl: docker postgres:15 (+ baseline SQL) --dev-->  [ scratch database used for the diff ]
```

## Exercises (expected results come from the README, not from a run)

1. Run `atlas migrate diff --env local` a second time. Expected: no new migration file, because the diff is empty (README.md line 17).
2. In `atlas.hcl`, delete line 3 (`schema = "public"`), delete the migrations directory, and run the command again. Expected: the SQL now says `CREATE TABLE "public"."users"` and `CREATE VIEW "public"."auth_users"` (README.md lines 35-43).
3. Break it on purpose: in `schema.pg.hcl` change `table.users` in `depends_on` (line 21) to `table.missing` and run the command. Expected: an error about a reference that does not resolve; the exact text is not verified.

Common edits:

| Goal | Edit |
|---|---|
| Use another Postgres version | change `image` in `atlas.hcl` line 2 |
| Add a column | add a `column` block inside `table "users"` in `schema.pg.hcl` |
| Add another environment | add another `env "name"` block next to line 24 of `atlas.hcl` |

## Issues found in the sample (for the docs partnership list, nothing was changed)

| File and line | Issue |
|---|---|
| `README.md` line 24 | Refers to a `schema.pg.sql` file; the folder contains `schema.pg.hcl`. Stale name. |
| `README.md` lines 3 and 5 | Says Atlas "creates a new migration file" but `atlas.hcl` has no setting that says where migration files go (not verified what the default is). Also requires `atlas login` without explaining why. |
| `schema.pg.hcl` line 14 vs line 6 | The view column `id` is declared `int` while `users.id` is `uuid`; the README output shows the view column without a type. Possibly an inconsistency, not verified. |
| `atlas.hcl` and repo | The folder has had no commit since 2025-11-21, over a year before this run; the CLI behaviour could have changed (not verified). |
