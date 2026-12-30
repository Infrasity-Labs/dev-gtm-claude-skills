# Example run: Demo Script

A recorded run of `/devrel-demo-script` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write a demo script for the Lattice shadow run. I need a 3 minute version for booths and calls and a 10 minute version for a talk or video.

## The result

# Demo script: Lattice shadow run (3 minute and 10 minute versions)

Based on sample data. Lattice is fictional: every Lattice command and every expected output line below is UNVERIFIED and must be checked on a clean machine against the real docs before anyone presents. Postgres commands are standard client tools.

## Value moment

"See the lock risk and the estimated duration of a schema change on a copy, before touching production." Everything leads to the moment where the plan output shows lock risk and duration.

## Starting state and reset

- Installed: the Lattice binary (version: not verified; record it on the day) and PostgreSQL client tools.
- Sample data: a local database `lattice_demo` with a table `orders` of a few hundred thousand rows made up by a script (no production data, no real credentials).
- Config: `./config/lattice.yaml` pointing at `lattice_demo` (the default path per sample items F01 and a Discord answer; the file content is UNVERIFIED).
- Terminal: font size 24 or larger, light prompt `$`, notifications off, no scrollback clutter.
- Reset (re-runnable): `dropdb --if-exists lattice_demo && createdb lattice_demo && psql lattice_demo -f demo/seed.sql` (standard tools; `demo/seed.sql` is a file the presenter creates: `CREATE TABLE orders (id bigint primary key, ...)` plus generated rows). Also delete the demo migration file from the previous run. Mark: clean-machine check needed.

## 3 minute version

| Time | Viewer sees | Exact command | Narration | Expected output |
|---|---|---|---|---|
| 0:00-0:15 | Terminal in the demo folder | `ls` | "Adding a column to a big table can lock it. I will show how to see that risk first." | Folder listing with `demo/seed.sql` and a `migrations` folder (UNVERIFIED layout). |
| 0:15-0:40 | The migration file | `cat migrations/001_add_discount_code.sql` | "One line: add a nullable column to orders." | `ALTER TABLE orders ADD COLUMN discount_code text;` (file name UNVERIFIED; the SQL is plain Postgres). |
| 0:40-1:20 | Plan output (value moment at about 0:55) | `lattice plan` (UNVERIFIED command name) | "Lattice runs it on a shadow copy first. Look here: lock risk and estimated duration, before production is touched." | A plan with a lock risk level and an estimated duration (exact text UNVERIFIED). Note sample item F06: HIGH has been reported for a nullable column on Postgres 15; see go-wrong table. |
| 1:20-1:50 | Checks summary | (same output) | "If a check fails it rolls back by itself. Nothing was applied yet." | UNVERIFIED. |
| 1:50-2:30 | Apply and verify | `lattice apply` (UNVERIFIED), then `psql lattice_demo -c "\d orders"` | "Now apply. The column is there." | The `\d orders` output lists `discount_code text` (psql output, standard). |
| 2:30-3:00 | Quickstart QR slide | none | "Try it on a practice database: scan to open the quickstart." | n/a |

The value moment appears at about 0:55, inside the first 90 seconds.

## 10 minute version (adds problem, failure and rollback, CI, close)

| Time | Viewer sees | Exact command | Narration | Expected output |
|---|---|---|---|---|
| 0:00-1:00 | One slide, then terminal | none | "Last time a migration surprised you, how did you find out? Usually while it ran." Problem setup in 60 seconds: no numbers, no customer names. | n/a |
| 1:00-1:30 | Folder and file | `cat migrations/001_add_discount_code.sql` | As above. | As above. |
| 1:30-3:00 | Plan output (value moment) | `lattice plan` (UNVERIFIED) | Explain lock risk and duration, and what a shadow copy is. | As above (UNVERIFIED). |
| 3:00-4:00 | Apply | `lattice apply` (UNVERIFIED) | "Apply only after checks pass." | Column added. |
| 4:00-6:30 | A failing change | `cat migrations/002_bad_change.sql` then `lattice plan` (UNVERIFIED) | "Now a change that should fail a check, for example a statement the tool flags. Which check fails and why is something I will confirm before the talk." Then show the automatic rollback line from the output. | UNVERIFIED: failure message and rollback confirmation. Choose the failing statement only after testing it on the real tool. |
| 6:30-8:00 | CI integration | `cat .github/workflows/lattice.yml` | "The same plan runs on every pull request." | A workflow file shown from the real GitHub Actions tutorial (sample says a tutorial exists; contents UNVERIFIED). |
| 8:00-9:00 | Rollback after success | `psql lattice_demo -c "ALTER TABLE orders DROP COLUMN discount_code;"` | "Rollback after a successful apply is a separate plan. This is the manual form." Do not claim a Lattice command for it unless the docs show one (sample item F03 says the docs cover only automatic rollback). | Standard psql ALTER TABLE confirmation. |
| 9:00-10:00 | Close slide | none | Call to action below. | n/a |

## Go-wrong table

| Risky step | Likely failure | Recovery line to say aloud | Fallback |
|---|---|---|---|
| `lattice init` or first command | "config not found" (sample files F01, DC kai_dev) | "The default path is `./config/lattice.yaml`; let me point it at the right file." | Pre-set config in place; recorded clip of the plan step. |
| `lattice plan` | Lock risk reads HIGH for the nullable column (sample F06) | "That is higher than I expect for this change; I will flag it to the maintainers. The point stands: you see it before production." | Screenshot of an expected low reading from the clean-machine run. |
| Shadow run | "no space left on device" (F05) | "The shadow copy needs spare disk; here I free some." | Pre-recorded clip; keep the demo table small and check free disk before going on stage. |
| Migration file on Windows | Panic with CRLF line endings (F10, F14) | "Line endings matter; I will convert the file." | Use a Mac or Linux laptop, files saved with LF. |
| Wifi | Not needed | "Everything runs locally." | Local sample database, no network step; clip stored on the laptop. |
| Terminal text too small | Audience cannot read | "Let me zoom." | Zoom the terminal before starting; stay at 24 pt or more. |

All Lattice commands in this script need a clean-machine check before use.

## Narration rules

Say what you will do before you do it. Pause on outputs for two seconds. No scrolling; clear the screen between steps. Zoom the terminal. Never say "just" or "simply". Name the one story only: see the risk first.

## Close and rehearsal checklist

Call to action (one measurable next step): "Scan the QR and run the quickstart on a practice database." Measure: quickstart starts via a tagged link.

- [ ] Run the reset command and the full script on a clean machine, noting real commands and outputs (replace every UNVERIFIED).
- [ ] Time the 3 minute version: value moment by 0:55 and finish by 3:00.
- [ ] Time the 10 minute version: failing change done by 6:30 and close by 10:00.
- [ ] Record the backup clip and take screenshots of each output.
- [ ] Check free disk, terminal font, notifications off.
