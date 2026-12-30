# Example run: Quickstart Writer

A recorded run of `/docs-quickstart-writer` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our quickstart takes 25 minutes. Rewrite getting started so a new user reaches a first success in about five minutes.

## The result

# Quickstart Writer: Lattice (quickstarts/quickstart-writer-2026-12-29.md)

Based on sample data (FICTIONAL). The Lattice binary and image do not exist, so every command and output below is marked NOT VERIFIED until a maintainer runs it. Only one outside fact was opened: the `postgres:16` tag exists on Docker Hub with arm64 and amd64 builds (https://hub.docker.com/_/postgres).

---

# Quickstart: plan and apply your first migration

You will plan and apply one migration on a throwaway PostgreSQL database. Reader: a backend developer with Docker installed, on macOS, Linux or WSL, using bash or zsh. Time: about 5 minutes (estimate, see the end).

## Prerequisites
- [ ] Docker is installed and running. Check: `docker --version`
- [ ] A bash or zsh shell.

Nothing else is needed: you will not install a binary, so there is no operating system or CPU choice.

## 1. Start a throwaway database
```bash
docker network create lattice-qs && docker run -d --name lattice-db --network lattice-qs -e POSTGRES_PASSWORD=quickstart postgres:16
```
Expected (not verified): Docker prints a network ID and then a container ID.
If it fails: if the name `lattice-db` or the network `lattice-qs` is taken, run the clean-up in step 8 and retry. No port is published, so a port clash cannot occur.

## 2. Create a `lattice` command
```bash
lattice() { docker run --rm --network lattice-qs -v "$PWD":/work -w /work -e DATABASE_URL="postgres://postgres:quickstart@lattice-db:5432/postgres" ghcr.io/lattice-sample/lattice "$@"; }
```
Expected (not verified): no output. The first `lattice` call pulls the image.
If it fails: "pull access denied" means the image name is wrong or you are offline. `DATABASE_URL` is the variable name from ticket 12 and is NOT VERIFIED as the name the binary reads.

## 3. Initialise a project
```bash
lattice init --db postgres
```
Expected (not verified): a new `lattice.yaml` file appears in the current folder. Check with `ls`.
If it fails: "no such flag --driver" or "--db" means you are on an old release; use a 1.0 image tag.

## 4. Write a migration
```bash
mkdir -p migrations && echo "CREATE TABLE users (id serial primary key, email text);" > migrations/001_users.sql
```
Expected: no output. The file `migrations/001_users.sql` exists.
If it fails: you are not in the folder where you ran `lattice init`.

## 5. Plan it
```bash
lattice plan
```
Expected (not verified): a plan with one change (create table `users`). The shadow-copy lock risk and estimated duration should be listed; exact wording is unknown.
If it fails: a connection error means step 1 is not finished; wait a few seconds and retry.

## 6. Apply it
```bash
lattice apply
```
Expected (not verified): the migration `001_users.sql` is reported as applied. This only touches the throwaway database.
If it fails: the 1.0 default timeout is 5 minutes (commits #509); a timeout here means the database is not reachable.

## 7. Check that it worked
```bash
docker exec lattice-db psql -U postgres -c '\d users'
```
Expected (from PostgreSQL behaviour, not run): a table description for `users` with an `id` column using a sequence default and an `email` column of type `text`. If you see "Did not find any relation named users", the apply did not run.

## 8. Clean up (optional)
```bash
docker rm -f lattice-db && docker network rm lattice-qs
```
Expected: the two names are printed back.

## What you just did
You started a disposable database, planned a change with Lattice, applied it, and confirmed the table exists. Lattice uses the plan step to show what a migration will do before it touches anything.

## Next
- Run Lattice in CI: `/docs/ci/github-actions` (page to be written, does not exist yet).
- Understand the shadow copy: `/docs/concepts/shadow-copy`.
- Set up your own database and config: `/docs/reference/config`.

---

# Changes and open verification
**Removed from the old page:** the binary download step (no link, no OS list, wrong binary on Apple silicon per ticket 11), the "see the configuration page" connect step, the `lattice.toml` file and `--driver` flag (renamed, commits #490 and #491), the empty "next steps" list, and the Cloud pointer.

**Assumptions:** the image `ghcr.io/lattice-sample/lattice` (commits #515) has the `lattice` binary as its entrypoint and an arm64 tag; the binary reads `DATABASE_URL`; `lattice init --db postgres` accepts `postgres` as a value and `plan` and `apply` need no extra flags; the database user is `postgres`.

**Commands not run (all of them):** steps 1 to 8. Someone must run them on macOS arm64 and Linux amd64 in a clean machine with Docker.

**Time estimate:** 8 commands at about 20 seconds each to read and paste is roughly 3 minutes, plus two image pulls (postgres and Lattice) whose time depends on the network and was not measured. Claim: "about 5 minutes", labelled an estimate. To measure it, someone runs steps 1 to 7 with a stopwatch on a machine without cached images.
