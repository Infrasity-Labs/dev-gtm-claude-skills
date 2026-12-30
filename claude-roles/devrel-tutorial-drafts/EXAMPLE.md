# Example run: Tutorial Drafts

A recorded run of `/devrel-tutorial-drafts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the tutorial for our most common first task: run a first safe PostgreSQL migration with Lattice. An engineer will run through it before it goes live.

## The result

---
title: Run your first safe PostgreSQL migration with Lattice
audience: backend engineer who knows SQL and the terminal, has PostgreSQL available
time to complete: about 15 minutes (estimate, not timed)
verified: no (nobody ran this; Lattice is a sample product, see Review notes)
date: 2026-12-29
---

# Run your first safe PostgreSQL migration with Lattice

Based on sample data. Lattice is fictional, so no Lattice docs could be opened. Every Lattice command below is marked UNVERIFIED and no source URL is available for it. Commands for PostgreSQL itself were checked against the official docs.

Adding a column to a busy table can lock it and stall your app, and you only find out while it runs. Lattice plans the change, runs it on a shadow copy, shows lock risk and estimated duration, and applies it only if the checks pass. This tutorial walks you through one small migration end to end.

**By the end you will have** applied one `ADD COLUMN` migration to a local PostgreSQL database with Lattice and seen its lock risk and duration estimate first. Estimated time: 15 minutes.

## Prerequisites

| Need | Check command | Minimum version |
|---|---|---|
| PostgreSQL server you can create a database on | `psql --version` (prints the psql version; source: https://www.postgresql.org/docs/current/app-psql.html) | minimum version not verified (the brief says PostgreSQL is supported, no version given) |
| A way to create a database | `createdb --help` (createdb creates a new PostgreSQL database; source: https://www.postgresql.org/docs/current/app-createdb.html) | same as above |
| The Lattice binary | `lattice --version` UNVERIFIED (flag name not confirmed) | not verified |

You do not need Go, Docker, a Lattice Cloud account, or a sales call. The brief describes Lattice as a single binary.

## Steps

1. **Create a practice database.**
   ```
   createdb lattice_demo
   ```
   Expected output: nothing on success (the command returns silently; if the name exists you get an error saying so, not verified). Why: you never practise on a real database.

2. **Install the Lattice binary.** UNVERIFIED: the brief only says it is a single binary and open source (Apache-2.0). Download the release for your OS from the project's releases page (no source URL available) and put it on your PATH. Expected output: `lattice --version` prints a version (UNVERIFIED). Why: one file means nothing else to install.

3. **Initialise a project.**
   ```
   lattice init
   ```
   UNVERIFIED command output. Expected: a config file is created or expected at `./config/lattice.yaml`. Source of the path: feedback item F01 and a Discord answer, both sample data; the default path is `./config/lattice.yaml`, not `./lattice.yaml`. Why: Lattice reads settings from this file.

4. **Point Lattice at your practice database.** Edit `./config/lattice.yaml` and set the connection to `lattice_demo`. UNVERIFIED: the key names in the file are not in any input, so copy them from the docs when the engineer runs this. If you keep the file elsewhere, pass it explicitly: `lattice init --config ./lattice.yaml` (flag taken from a sample Discord reply; UNVERIFIED). Why: a wrong path is the most common first failure.

5. **Write the migration.** Create a migration file that contains this SQL (the SQL is plain PostgreSQL; the file name and location rules are UNVERIFIED):
   ```sql
   ALTER TABLE orders ADD COLUMN discount_code text;
   ```
   Expected result: the file exists. Why: a nullable column with no default is a metadata-only change that takes only a brief exclusive lock, per https://oneuptime.com/blog/post/2026-01-21-postgresql-add-columns-no-lock/view (opened); that makes it a good first, low-risk example. Create the `orders` table first with `psql lattice_demo -c "CREATE TABLE orders (id bigint primary key);"` (standard psql `-c` usage, not verified against the docs here).

6. **Plan the migration and read the risk.**
   ```
   lattice plan
   ```
   UNVERIFIED: the command name is a guess from the brief's description ("plans a migration, runs it in a shadow copy, shows lock risk and estimated duration"). Expected: a plan with a lock risk level and an estimated duration (output text unknown). Note: one sample user reported HIGH for this kind of change on Postgres 15 (issue F06, unresolved in the sample); if you see HIGH here, see "What can go wrong".

7. **Apply it.** Run the apply command for your version (UNVERIFIED; name not in the inputs). Expected: the shadow run passes its checks and the column is added; if a check fails, Lattice rolls back automatically (brief). Confirm with `psql lattice_demo -c "\d orders"`. Why: this is the point of the tool, a change applied only after it passed a rehearsal.

## What can go wrong

| Symptom | Cause | Fix |
|---|---|---|
| `lattice init` says "config not found" although `lattice.yaml` exists | Default path is `./config/lattice.yaml` (sample F01, Discord) | Move the file to `./config/` or pass `--config ./lattice.yaml` (UNVERIFIED flag). |
| Lock risk says HIGH for a nullable `ADD COLUMN` | Reported on Postgres 15 (sample F06); cause not confirmed | Compare with the PostgreSQL behaviour above and ask the engineer to confirm whether it is a bug before publishing. |
| Shadow run fails with "no space left on device" or never finishes on a very large table | Shadow run needs about 2x the disk (sample F05 and a Discord report; not in the docs) | Free disk space before you run it. Not relevant for this small practice table. |
| Panic when the migration file has Windows line endings | Known issue (sample F10, F14) | Convert the file to LF line endings before running (workaround not verified). |

## Wrap up

Final working state: the `orders` table has a new `discount_code` column, applied after a plan and shadow run. Related docs: no source URL available (sample product). Next tutorial: "Run Lattice in GitHub Actions" (sample feedback F08 and a Discord request ask for a sample workflow).

## Review notes (for the engineer)

- Nobody ran this tutorial. Front matter says verified: no.
- Unverified Lattice items: install source, `lattice --version`, `lattice init` output, config key names, migration file format and location, plan and apply command names, all expected output text.
- Verified from opened pages: `psql --version`, `createdb`, nullable `ADD COLUMN` behaviour (https://oneuptime.com/blog/post/2026-01-21-postgresql-add-columns-no-lock/view).
- Open questions: the actual commands for plan and apply; whether lock risk HIGH on a nullable column is a bug (F06); the supported Postgres versions; whether the 15 minute estimate holds.
- Sources opened: https://www.postgresql.org/docs/current/app-psql.html, https://www.postgresql.org/docs/current/app-createdb.html, https://oneuptime.com/blog/post/2026-01-21-postgresql-add-columns-no-lock/view.
