# Example run: Time to Hello

A recorded run of `/docs-time-to-hello` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> How long does a new developer need to get Lattice working from the quickstart? Measure it and tell me where the time goes.

## The result

# Time to hello world: desk check and measurement protocol (FICTIONAL product; nothing was timed)

Date: 2026-12-29. Method used: desk check. Lattice is fictional and cannot be run, so no run, timing, median or completion rate exists. Every time is "not measured". Reported and analytics figures are cited as such and are not run results. The deliverable is the stall analysis plus the protocol to measure it properly.

## 1. Definitions (set before any result)
- Start event: the user opens /docs/quickstart.
- Success event: the first `lattice apply` that creates the `users` table (quickstart step 6) and exits successfully. It is observable (the table exists in the database) and can be logged (command exit code plus a query for the table). This follows the default: the first successful command that changes something.
- Stall: 60 seconds or more with no step progress, or a command that fails.
- Version tested: docs as in quickstart-current.md. Do not change the success definition between runs.

## 2. Method and sample
- Method: desk check only (reading the quickstart as a new user and joining it to existing evidence).
- Sample: 0 runs, 0 participants. No participants were found; none are claimed.
- Proposed real method: timed, moderated runs, 5 developers, each on a clean machine (at least one macOS arm64, one Linux), each with a fresh PostgreSQL database, screen recorded, timer started at the start event and stopped at the success event. Participants recruited from design partners (the brief lists 11 design partners).

## 3. Reported and analytics figures (not run results)
- Reported by users (product brief): about 25 minutes to a first successful run.
- Reported in one rating comment (2026-11-18): "took 30 minutes, got lost at connection string".
- Analytics, average seconds on page (30 days, sample): quickstart 214, install 95, init 70, write-migration 310, run 120. These are page dwell times of different readers, not one user's path. Their sum, 809 seconds, is not a time to hello and is not used as one.

## 4. Per-step summary (stalls from evidence)
| Step | Quickstart text | Time | Likely stall and evidence | Risk |
|------|-----------------|------|---------------------------|------|
| 1 Install | "Download the binary from the releases page... (No checksum, no OS list.)" (quickstart-current.md line 8) | not measured | no OS or arm64 guidance; ticket 11 ("fails on Apple silicon, wrong binary linked"); rating "no arm64 mac instructions"; analytics: install page 95 s average, 12% exit | high on Apple silicon |
| 2 Initialise | `lattice init --driver postgres`, "creates lattice.toml" (lines 11 to 12) | not measured | fails or confuses: the flag is `--db` and the file is `lattice.yaml` (release note #491, #490); tickets 1 and 7; two ratings; analytics: init 70 s, 31% exit | high, a failing command |
| 3 Connect | "Set your connection string. See the configuration page." (line 15) | not measured | no command given; ticket 12 (three pages disagree); rating "got lost at connection string"; analytics: /docs/reference/config top next page is /docs/quickstart (readers bounce back) | high, the biggest suspected sink |
| 4 Write a migration | one SQL file (lines 18 to 19) | not measured | analytics: write-migration has the longest average time on page (310 s) and a 44% exit rate; cause not known | medium, unexplained |
| 5 Plan | `lattice plan` (line 22) | not measured | no expected output shown, so the reader cannot tell success (inference) | medium |
| 6 Run | `lattice apply` (line 25) | not measured | no expected output; apply timeout default was 30 s in 0.9.x (ticket 4); analytics: run 120 s, 29% exit | medium |

Median, fastest, slowest and completion rate: not computed, no runs. Percentiles are not used (fewer than 10 runs would be required to avoid them anyway).

## 5. Time sinks and fixes
Ranked by suspected impact (not by measured time):
1. Step 3 connection: replace "See the configuration page" with the exact way to set the connection, on one canonical page. Fix: docs repair plus a Product decision on the supported mechanism.
2. Step 2 initialise: change to `lattice init --db postgres` and `lattice.yaml`. Fix: one-line docs edit.
3. Step 1 install: add an OS and architecture table and an Apple silicon download. Fix: docs addition, possibly a release asset fix (Product).
4. Step 4 write-migration: find why people spend 310 s there; run a session recording or a user test first.
5. Steps 5 and 6: add expected output after each command.

## 6. Retest plan
After the fixes ship, run the real protocol: same success event, same 5-person sample size, same clean-machine setup, same stall definition, same version of the quickstart, and the step timings recorded per participant. Compare the median and the full list of values with the baseline. Report any participant who did not finish as a failure and count the completion rate, so averages do not hide failures.

## 7. Blank per-run table (to fill in the real run)
| Participant | Machine | Step 1 | Step 2 | Step 3 | Step 4 | Step 5 | Step 6 | Total | Finished | Stalls and notes |
|-------------|---------|--------|--------|--------|--------|--------|--------|-------|----------|------------------|
| P1 to P5 | | | | | | | | | | |

## 8. Tracking row
| Date | Version | Method | Sample | Result |
|------|---------|--------|--------|--------|
| 2026-12-29 | quickstart-current.md (docs state as of sample files) | desk check | 0 | not measured; reported about 25 minutes (reported, not measured) |
