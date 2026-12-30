# Example run: Time to Hello

A recorded run of `/docs-time-to-hello` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> How long does it take to reach hello world? The quickstart is docs/quickstart.md, participant timings are in signals/first-run-timings.csv, product events in signals/product-events.csv. Also run the quickstart yourself with tools/lattice in a scratch folder.

## The result

# Time to Hello, baseline 2026-12-30

Lattice and all its data are made up. `tools/lattice` is a stand-in CLI (reports 1.0.0-rc1), not a real product. The quickstart (`docs/quickstart.md`) says version 0.9.2.

## 1. Definitions (set before the results)
- **Start event:** the developer opens the quickstart (`docs_quickstart_viewed`).
- **Success event:** the first successful `lattice apply` that prints "1 migration applied" (quickstart line 17). In telemetry it is `first_apply_success`; in the timing sheet it is `minutes_to_first_apply`. The definition is the same in every source below.

## 2. Method and sample
Three sources, kept apart:
1. **Participant timings (reported):** `signals/first-run-timings.csv`, n=5 (p1-p5), one per OS. The file does not say how participants were recruited or whether runs were moderated or self-timed. Treat as self-reported minutes.
2. **Product events (analytics):** `signals/product-events.csv`, users in the last 30 days. It has counts only and no timestamps, so it gives **no time data**, only where people drop off.
3. **Single expert run (simulated environment):** one run by the author of this report with `tools/lattice` in a scratch folder (since deleted). The stand-in is 1.0.0-rc1, so it does not match the 0.9.2 quickstart. This is one run and is not a sample.

Per-step times for the five participants were not recorded. Only the total and the step they got stuck at exist, so the per-step table below shows "not measured" where data is missing.

## 3. Per-run table

### Participants (reported, n=5)
| Run | OS | Minutes to first apply (reported) | Completed | Stuck at (reported) |
|---|---|---|---|---|
| p1 | macOS Apple silicon | 31 | yes | step 3 connection string |
| p2 | Ubuntu 22.04 | 22 | yes | step 2 lattice.toml not created |
| p3 | macOS Intel | 19 | yes | none noted |
| p4 | Windows 11 | 37 | yes | step 1 no Windows instructions |
| p5 | Ubuntu 22.04 | 24 | yes | step 2 --driver flag |

Sorted: 19, 22, 24, 31, 37. **Median 24 min, fastest 19, slowest 37, completion 5/5 in this sheet.** No percentiles and no average (n<10). Every participant who is in the sheet has a time, so the sheet cannot show people who gave up. The telemetry funnel (section 4) suggests many do.

### Single expert run (stand-in CLI, 2026-12-30)
| Step | Quickstart text | What happened | Time |
|---|---|---|---|
| 1 Install | "Install Lattice" | Not run (stand-in is already runnable). `lattice version` printed `lattice 1.0.0-rc1 (stand-in)`. | 0.06 s command, install time not measured |
| 2 Init | `lattice init --driver postgres` | **Failed**: `error: unknown flag: --driver (removed in 1.0; the driver comes from the DATABASE_URL scheme)`, exit 2. | 0.05 s command |
| 2b Workaround | `lattice init` (no flag) | Worked, but it creates `lattice.yaml`, not `lattice.toml`. | 0.18 s |
| 3 Connection string | "under `[db]` in lattice.toml" | No `[db]` table exists. The config file is `lattice.yaml` with `db: ${DATABASE_URL}`. I set `DATABASE_URL=sqlite:///hello.db` (the stand-in is SQLite only, no real Postgres). | not timed (reading and deciding) |
| 4 Migration | "see Write a migration" | I wrote `migrations/0001_users.sql` from the example in `docs/write-migration.md`. | not timed |
| 5 Apply | `lattice apply` | "1 migration applied", exit 0. Without `DATABASE_URL` set it first failed with `no database ... (E1001)`. | 0.19 s |

Result: the quickstart as written **fails at step 2** on this CLI version. The command run times are well under 1 s, so wall-clock minutes in a real run are reading, searching and fixing time, which this run did not measure. I report no minutes for it: **not measured**.

## 4. Per-step summary
Funnel from `signals/product-events.csv` (analytics, 30 days, counts):

| Step event | Users | % of previous step | % of quickstart views |
|---|---|---|---|
| docs_quickstart_viewed | 3100 | n/a | 100% |
| binary_downloaded | 1240 | 40.0% | 40.0% |
| lattice_init_run | 620 | 50.0% | 20.0% |
| first_plan_run | 410 | 66.1% | 13.2% |
| first_apply_success | 150 | 36.6% | 4.8% |

Only 150 of 1240 downloaders (12.1%) reach first apply. Counts are not necessarily the same people in each step (no user IDs), so read these as rough rates.

Stalls by step from participants (reported, n=5):
| Quickstart step | Participants stuck | Notes | Time per step |
|---|---|---|---|
| 1 Install | 1 (p4) | no Windows instructions (`docs/install.md` lists "Windows" as supported but gives no steps) | not measured |
| 2 Init | 2 (p2, p5) | lattice.toml not created; `--driver` flag | not measured |
| 3 Connection string | 1 (p1) | where and how to set it | not measured |
| 4 Migration | 0 | n/a | not measured |
| 5 Apply | 0 | n/a | not measured |

4 of 5 participants (80%) stalled somewhere; step 2 is the biggest failure point (2 of 5, and the expert run also failed there).

## 5. Time sinks and fixes
Ranked by stall count, then by reported minutes of the stalled runs (p4 37, p1 31, p5 24, p2 22).

1. **Step 2, `lattice init --driver postgres` (2 of 5 stuck; fails in the expert run; mentioned in GitHub issue #402 "Quickstart uses a flag that does not exist", open).** The flag was removed in 1.0 and the driver now comes from the `DATABASE_URL` scheme. Fix: replace the command with `lattice init`, and say the driver comes from the URL scheme. File: `docs/quickstart.md` line 12.
2. **Config file confusion (p1 at step 3, p2 at step 2; issue #409 "lattice.toml vs lattice.yaml confusion", open).** The quickstart says `lattice.toml` with `[db]` (lines 12-13). In 1.0 the file is `lattice.yaml`, and the CLI ignores a `.toml` file with a warning. Fix: lines 12-13 should say `lattice.yaml` and show `export DATABASE_URL=...` or the `db:` line. Add a sample connection string.
3. **Step 1, no Windows instructions (p4, the slowest run at 37 min).** Fix: add Windows steps to `docs/install.md` (it lists Windows as supported but has none) and link them from quickstart step 1. Also note `docs/install.md` lists macOS (Intel) only, while p1 ran on Apple silicon: check and say whether Apple silicon is supported.
4. **Version drift.** The quickstart says 0.9.2 and the CLI is 1.0.0-rc1, so more than the two lines above may be stale. Fix: re-run the full quickstart on 1.0 after the edits, and update `last_updated` (2026-08-14) and the version line.
5. **Funnel drop between download and init (1240 to 620) and between plan and apply (410 to 150).** The cause is unknown from the data. The quickstart never mentions `lattice plan`, yet 410 users ran it. Hypotheses to test, not conclusions: people stop after the failed init, and the apply step has no check on what "success" looks like beyond one line. Fix: add a "if it fails" note under line 17 and consider a `plan` step. Verify with session data before acting.
6. **Step 4 asks for a migration with no inline content.** No one reported a stall here, but the quickstart makes the reader leave the page. Low priority: inline the `CREATE TABLE users` example. Note: in the expert run the example's `serial` type worked on the SQLite stand-in; I did not verify it on a real Postgres.

## 6. Retest plan
- Same success event (first "1 migration applied"), same method (timed runs on clean machines, with per-step start and end times and a note of each stall), same sample: at least 5 runs, one per OS in the first round (macOS Apple silicon, macOS Intel, Ubuntu 22.04, Windows 11, and one repeat), and recorded as moderated or self-timed.
- Record every participant who starts, including those who give up, so the completion rate can be below 100%.
- Run after fixes 1-4 ship, on the same CLI version. Compare median, fastest, slowest, completion rate and the 30-day funnel (`first_apply_success` / `docs_quickstart_viewed`, baseline 4.8%).
- If product events can add timestamps (quickstart view to `first_apply_success`), do that so future results come from telemetry, not self-report.
- Target: not set here. The owner must choose one; the 25-minute report from the team is in line with the 24-min median reported here, but that figure was not confirmed independently.

## 7. Tracking row
| Date | Docs version | CLI version | Method | Sample | Median (min) | Fastest | Slowest | Completion | Funnel view to apply | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-30 | quickstart 0.9.2 (last_updated 2026-08-14) | not stated for participants; stand-in is 1.0.0-rc1 | reported minutes from sheet, plus 1 expert run on stand-in | n=5 participants (recruiting unknown), 1 expert run | 24 (reported) | 19 (reported) | 37 (reported) | 5/5 in sheet (selection bias likely) | 4.8% (150/3100, analytics) | Expert run: quickstart fails at step 2 on 1.0.0-rc1; minutes not measured |

## 8. Limits and not verified
- Participant minutes are reported, not observed. Per-step timings do not exist. The CLI version used by participants is unknown.
- Product events have no timestamps, so they cannot give a time.
- The expert run used a made-up SQLite stand-in, not Postgres, and no install step. It shows the docs are wrong, not how long a real person takes.
- I did not independently check where the "25 minutes" report originates.
