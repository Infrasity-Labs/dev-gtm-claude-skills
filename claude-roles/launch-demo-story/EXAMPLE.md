# Example run: Demo Story

A recorded run of `/launch-demo-story` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Script the Lattice 1.0 launch demo. One story that works as a 90 second video, a live call and a README gif. The feature to show is shadow run.

## The result

# Demo story: Lattice 1.0 shadow run (90 seconds)

Date: 2026-12-29. Lattice is fictional (based on sample data, `product-brief.md`) and cannot be run, so every command output below is ILLUSTRATIVE: replace with a real recording. The Lattice command names and flags (`plan`, `shadow-run`, `apply`) are proposed placeholders, not verified against a real CLI. Needs owner input: the real subcommand names.

Assumptions (stated because no launch brief was supplied): persona is a backend engineer at a company with 20 to 300 engineers; goal is "viewer tries Lattice on a local database".

Outside context (opened 2026-12-29): the Atlas home page https://atlasgo.io/ stages a unique-constraint on a `users` table caught by lint, inside an AI-agent story. To avoid looking like a copy, this demo uses a different, very common case: a plain index build on a hot `orders` table. The point that a concurrent index build cannot run in a transaction comes from a commenter in https://news.ycombinator.com/item?id=30020288 (opened), and is standard PostgreSQL behavior I did not re-verify against PostgreSQL docs: not verified there.

## Scenario sentence
You are about to merge a one-line migration that adds an index to your busiest table, and you have no way to know whether it will block writes in production.

## Before state (behavior only, no numbers supplied)
Today you read the SQL, run it on a small staging database where everything is instant, and find out about the lock in production. No timing or incident statistics were supplied, so none are claimed.

## Beat table (7 beats, 90 seconds total)
| # | Time | On screen | Exact command or click | Viewer should notice |
|---|---|---|---|---|
| 1 | 0-10s | Terminal. A pull request diff with one SQL line | `git diff main -- migrations/0042_add_orders_index.sql` shows `CREATE INDEX idx_orders_customer ON orders (customer_id);`. Voice: "This looks harmless." | The pain first: a migration that reads as harmless |
| 2 | 10-20s | Lattice plan output | `lattice plan` (illustrative output: "1 statement planned, target postgres://localhost:5433/shop") | Planning is one command, no config in the shot |
| 3 | 20-40s | Shadow run in progress, then result | `lattice shadow-run` (illustrative: "shadow copy created, running 0042, lock risk HIGH on orders, estimated duration 38s") | NEW in 1.0: the migration runs in a copy and the lock risk and duration appear before anything touches the real database |
| 4 | 40-60s | Climax: a second terminal pane running writes against the copy | `bash scripts/traffic.sh shadow` (illustrative: inserts blocked while index builds, "waiting on lock" lines) | The risk is shown as real blocked writes, not a warning label |
| 5 | 60-72s | Fix in editor, re-run | `sed -i 's/CREATE INDEX idx_orders_customer/CREATE INDEX CONCURRENTLY idx_orders_customer/' migrations/0042_add_orders_index.sql` then `lattice shadow-run` (illustrative: lock risk LOW) | The fix is one word and the risk drops in the same loop |
| 6 | 72-85s | Apply with automatic rollback | `lattice apply` (illustrative: "checks passed, applied 0042"). Then optional 3 second flash of a failed-check run from the cut list | Apply only happens after checks; rollback exists if checks fail |
| 7 | 85-90s | Browser tab with the repo page | Press Cmd+2 to switch to the pre-opened tab at `github.com/lattice-sample/lattice` (fictional) and hold | One thing to do next |

Total: 10 + 10 + 20 + 20 + 12 + 13 + 5 = 90 seconds. The new feature (beat 3) appears at 20 seconds, before the 45 second mark.

## Climax and how to stage it
Failure to stage: a plain `CREATE INDEX` on a populated `orders` table with concurrent writers, so writes visibly wait.
Make it reproducible: `scripts/seed.sql` inserts a fixed number of rows (setup parameter: 2,000,000, chosen so the build takes a few seconds on the recording machine; tune it and record the actual time, do not quote it as a benchmark). `scripts/traffic.sh` loops `psql -c "INSERT INTO orders ..."` once per 100 ms against the target. Same seed and same machine give the same behavior. Needs owner input: what data the real shadow copy holds, and whether Lattice can shadow-run a `CONCURRENTLY` statement, since it cannot run in a transaction.

## Setup and reset checklist
- Repo state: tag `demo-v1`, branch `demo/orders-index` with migration 0042 committed.
- Database: `docker run -d --name lattice-demo -e POSTGRES_PASSWORD=demo -p 5433:5432 postgres:16` (image tag not verified for availability on the day of recording).
- Sample data: `psql postgres://postgres:demo@localhost:5433/postgres -f scripts/seed.sql` (creates `shop.orders`, 2,000,000 rows).
- Env vars: `LATTICE_DATABASE_URL=postgres://postgres:demo@localhost:5433/shop` (variable name illustrative).
- Terminal: font 20 pt monospace, dark theme with high contrast, window 1280x720 for video, crop to 960x540 for the README gif, prompt shortened to `$`.
- Reset script `scripts/reset.sh`: `docker rm -f lattice-demo`, restart the container, re-run seed, `git checkout demo/orders-index -- migrations/`, clear shell history and the screen. Run it before every take; it must produce byte-identical starting state.

## Cut list (if time runs short)
1. Drop beat 2 (plan) and show the plan line inside beat 3.
2. Drop the failed-check flash in beat 6.
3. Shorten beat 4 to 10 seconds. Never cut beats 1, 3, 5.

## Skeptic questions mapped to beats
- "Is the shadow copy the same size as production, so the timing means anything?" Answered in beat 3 (state what the copy contains). Needs owner input; otherwise say the estimate is from the copy only.
- "Does this work with CONCURRENTLY, which cannot run inside a transaction?" Answered in beat 5. Needs owner input; if unsupported, cut beat 5 or say so on screen.
- "What happens if a check fails halfway through apply?" Answered in beat 6 (rollback flash).

## Closing action
Single URL on the final card: `github.com/lattice-sample/lattice` (fictional). Matches the assumed goal (try it locally). Risk: the brief says users report 25 minutes to a first successful run today, so do not say "in minutes" on the card; reduce that time or leave the claim out.
