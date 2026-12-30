# Example run: Quickstart Test

A recorded run of `/devrel-quickstart-test` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Walk through our quickstart like a new user and tell me where people get stuck. Users say it takes 25 minutes.

## The result

# Quickstart test (document-only review of a public stand-in: Atlas Getting Started)

**Stand-in notice.** Lattice and its quickstart are FICTIONAL (sample files say the flow is install, init, write migration, run, and that users report 25 minutes and a failure at the config step; I could not test that). To exercise the method I ran a document-only walk-through of the real page https://atlasgo.io/getting-started (read on the day of the run). Nothing here is a finding about Lattice. No commands were executed: I did not install Atlas or start containers, so nothing is marked as passed by execution.

## Setup and method
Method: **document-only.** No timer was run; times are "not measured". Persona: a backend engineer who knows SQL and Postgres, has a terminal, has not installed Docker or Atlas (assumption: Docker may or may not be present). Success definition: first schema change applied to a sample database (end of Step 5 "Approve, and the table is created", verified with `atlas schema inspect`). Quickstart version shown: page header says "Release Atlas v1.4" (banner), no version stamp on the steps themselves.

## Step log
| step | text and command (short) | time | result | error or gap | workaround |
|---|---|---|---|---|---|
| 1 Install | four routes: `curl -sSf https://atlasgo.sh | sh`, Homebrew, Docker image, manual download | not measured | would pass | no guidance on which route to choose; the first one pipes a script into a shell | pick Homebrew or manual download with the checksums shown |
| 2 Log in (recommended) | `atlas login` | not measured | would pass | wording says recommended and that you can continue without; Pro features unavailable without login. A new reader may think it is required | skip |
| 3 Define your schema | create `schema.sql` (tabs per database) | not measured | would pass | in text form the five database variants appear one after another; whether tabs work in a browser is not verified | use the Postgres variant |
| 4 Set up your database | `atlas tool docker --url "docker://postgres/17/myapp?search_path=public" --name my-db` or an existing URL | not measured | gap | Docker is never listed as a prerequisite; first use of Docker as a requirement is here. A stranger without Docker would have to guess | use an existing database URL or the SQLite line `export DATABASE_URL="sqlite://myapp.db"` |
| 5a Apply the schema | `atlas schema apply --url ... --to file://schema.sql --dev-url "docker://postgres/17/dev?search_path=public"` | not measured | would pass | needs Docker again for `--dev-url`; the page explains the dev URL in one sentence ("a disposable database Atlas uses to compute the diff") | for SQLite use `sqlite://dev?mode=memory` as the page shows |
| 5b Verify | `atlas schema inspect --url "$DATABASE_URL" --format '{{ sql . }}'` | not measured | would pass | sample output shown | n/a |
| 5c, 5d Change and apply | edit schema.sql, run apply again | not measured | would pass | n/a | n/a |
| 6a Generate first migration | heading "Generate the first migration" | not measured | gap | the text I could read shows the heading with no command under it; this may be a tab or rendering artifact, not verified | none |
| 6b Lint | `atlas migrate lint --dev-url "docker://postgres/17/dev?search_path=public" --latest 1` | not measured | would pass | n/a | n/a |
| 6c Apply migration | `atlas schema clean --url "$DATABASE_URL" --auto-approve` then `atlas migrate apply --url "$DATABASE_URL"` | not measured | would pass | an auto-approved clean command is destructive; the page says to run it because earlier steps left tables, which is safe only on the throwaway database | run only against the sample DB |
| 6d Second migration | edit schema.sql | not measured | would pass | n/a | n/a |
| Next: CI/CD | `atlas login`, trial | not measured | n/a | n/a | n/a |

## Timeline summary
Total time to first success: not measured (document-only). Phases: install (step 1 to 2), configure (steps 3 and 4), first run (step 5). Failures that a stranger would plausibly hit: 2 gaps (missing Docker prerequisite, missing first-migration command in the readable text). Times outside help would be needed: unknown in a document-only review.

## Friction list
1. Missing prerequisite: Docker (step 4, step 5, step 6b).
2. Unexplained choice: four install routes with no recommendation (step 1).
3. Unclear wording: "recommended" login before first success (step 2).
4. Unsafe default: `--auto-approve` on `schema clean` (step 6c).
5. Unverified: empty-looking "Generate the first migration" section (step 6a).

## Fix proposals (ordered by impact: large, medium, small)
1. Large, step 4: add before it the sentence "Prerequisite: Docker must be installed and running for the commands below. No Docker? Use an existing database URL, or set `export DATABASE_URL="sqlite://myapp.db"` and use `--dev-url "sqlite://dev?mode=memory"`." Also add the same note at the top of the page.
2. Medium, step 1: add the line "Not sure which to pick? Use Homebrew on macOS or the install script on Linux; use the manual download if you want to verify the checksum."
3. Medium, step 6a: confirm that the first migration command is visible in the rendered page and not only on a tab.
4. Small, step 2: reword to "Optional: log in to unlock Pro features. You do not need an account for the steps below."
5. Small, step 6c: add "Warning: this deletes all tables in the database named by DATABASE_URL. Only run it on the sample database."

## Proposed shorter quickstart (5 steps or fewer)
1. Install Atlas (one command per OS).
2. Set `DATABASE_URL` (SQLite one-liner, or Docker one-liner).
3. Write `schema.sql`.
4. Run `atlas schema apply` and approve.
5. Run `atlas schema inspect` to confirm.
Versioned migrations and CI move to a second page.

## Retest plan
After the fixes, repeat with the same method on a clean machine with a timer and a person who has not seen the page. Record clock times per step, errors verbatim, and count outside-help moments. Compare with this review's friction list. Execution (not run here) would also confirm whether Docker was really a blocker and whether step 6a renders.
