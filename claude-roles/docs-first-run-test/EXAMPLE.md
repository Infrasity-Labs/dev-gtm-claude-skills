# Example run: First-Run Test

A recorded run of `/docs-first-run-test` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Test our quickstart as a brand new user. Does it work? How long to first success?

## The result

# First-run test: Lattice quickstart (quickstarts/first-run-test-2026-12-29.md)

Based on sample data (FICTIONAL). This is a PAPER WALKTHROUGH: no Lattice binary exists, so no command was executed and every result is 'unrun'. Predictions are labelled as predicted, never as observed.

## Environment
- Assumed target (stated, not provided by the user): macOS on Apple silicon (arm64) and Ubuntu 22.04 x86_64, a local PostgreSQL, nothing else installed.
- Actual run environment: none. Start time: n/a (nothing executed). Tool versions: n/a. Release under test: v1.0.0-rc1 per the commit list.

## Step log
| Step | Command per page | Expected output per page | Actual output | Time | Result |
|---|---|---|---|---|---|
| 1 Install | "Download the binary from the releases page and put it on your path." No command, no URL | none stated | not run | not measured | unrun (predicted stall: no link, no OS list) |
| 2 Initialise | `lattice init --driver postgres` | creates `lattice.toml` | not run | not measured | unrun (predicted fail: flag renamed to `--db`, file is `lattice.yaml`) |
| 3 Connect | "Set your connection string." | none stated | not run | not measured | unrun (predicted stall: no variable name, no example) |
| 4 Write a migration | create `migrations/001_users.sql` with `CREATE TABLE users (id serial primary key, email text);` | none stated | not run | not measured | unrun (predicted pass with caveat: directory creation not shown) |
| 5 Plan | `lattice plan` | "see what will happen", no sample | not run | not measured | unrun (predicted stall if step 3 is skipped) |
| 6 Run | `lattice apply` | none stated | not run | not measured | unrun |
| 7 Next steps | "Read the concepts, reference and Cloud pages." | no links | not run | not measured | unrun (no URLs given) |

## Stall list
No timestamps exist because nothing was executed. Each entry says 'predicted, not observed' and cites the evidence.
1. Step 1, minute n/a. Symptom: a reader has no download link or OS choice. Exact error text: none (predicted). Evidence: page text "(No checksum, no OS list.)"; feedback 2026-11-10 "no arm64 mac instructions"; ticket 11 "Quickstart step 3 fails on Apple silicon, wrong binary linked." Tried: nothing, not run. Edit that would have prevented it: add the link and an OS and CPU table.
2. Step 2, minute n/a. Symptom: the flag is rejected. Error text reported by a user on 0.9.2 (ticket 1, not observed by this test): "no such flag --driver". Evidence: commit #491 (flag renamed to `--db`), commit #490 (file is `lattice.yaml`), feedback 2026-11-02 "step 2 flag does not exist" and 2026-11-05 "lattice.toml never created, it made a yaml". Edit: correct flag and file name.
3. Step 3, minute n/a. Symptom: no way to set the connection. Evidence: feedback 2026-11-18 "took 30 minutes, got lost at connection string"; ticket 12 "Three pages say different things." Edit: one example with a placeholder and the exact variable (the name is not verified).
4. Step 5, minute n/a. Predicted dependency on step 3. Edit: state that plan needs the connection from step 3.

## Consistency issues (checked against the commit list, no --help available)
- Step 2 text says `lattice.toml`; the page's own note on the next line says `lattice.yaml`.
- Step 2 flag `--driver` versus `--db` (#491). Which release changed it is contradictory: ticket 1 says 0.9.2 already lacks `--driver`; the commit list shows the rename between 0.9.2 and rc1. Not verified.
- "Next steps" names pages with no links.
- Timeout: a 30s default is reported by ticket 4 for 0.9; 5m for rc1 (#509). The page says nothing.

## Total time versus promise
Total time: not measured. The first step that would block a cold reader: step 2 (and step 1 on Apple silicon). The page makes no time promise. Reported by others (not measured here): the brief says users report 25 minutes; feedback 2026-11-18 says "took 30 minutes".

## Replacement text for each fix (ordered by predicted severity; minutes lost are not measured)
1. Step 2: "Run `lattice init --db postgres`. This creates `lattice.yaml` in the current directory." (not verified against the binary).
2. Step 3: "Set the connection string in an environment variable. Replace the three placeholders. `export DATABASE_URL="postgres://<USER>:<PASSWORD>@localhost:5432/<DBNAME>"`" (variable name not verified).
3. Step 1: "Download the binary for your system from <RELEASES_URL>. On Apple silicon choose the arm64 file." (URL to confirm).
4. Step 5: "Run `lattice plan`. It needs the connection from step 3."
5. Step 7: add links for concepts, reference and Cloud.

## Verdict
blocked (predicted, not observed): a cold reader on the current release is expected to be blocked at step 2. Confirm by running the page in a clean container on the real binary.
