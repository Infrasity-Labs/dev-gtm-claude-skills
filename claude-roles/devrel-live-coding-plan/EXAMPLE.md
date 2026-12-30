# Example run: Live Coding Plan

A recorded run of `/devrel-live-coding-plan` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> I will run a 40 minute live coding workshop at a meetup where attendees code along: build a safe migration pipeline with Lattice. Plan it so it survives typos and bad wifi.

## The result

# Live coding plan: build a safe migration pipeline in 40 minutes (workshop, attendees code along)

Based on sample data. Lattice is fictional and no starter repo exists yet, so all tags, versions and Lattice commands below are a plan, marked UNVERIFIED where they depend on the real tool.

## Outcome

By minute 40 every attendee has a repo where a migration is planned, rehearsed on a shadow copy, applied, blocked when a check fails, and planned automatically on every pull request. The working result to see: a green plan run on a pull request.

## Checkpoint table (tags on the starter repo, branch `workshop`)

| Tag | Time (min) | What you type (prepared snippet file `snippets.md`, paste or editor snippet) | What you explain | Should print (UNVERIFIED) | Common mistake |
|---|---|---|---|---|---|
| `cp1-init` | 4 | `lattice init` and the config file at `./config/lattice.yaml` (snippet 1) | Where the config lives and why | Lattice version and a created or found config | Putting `lattice.yaml` in the repo root: init says config not found (sample files F01, DC kai_dev) |
| `cp2-plan` | 5 | A one-line migration `ALTER TABLE orders ADD COLUMN discount_code text;` in the migrations folder (snippet 2), then `lattice plan` | What a plan and a shadow copy are | Plan with lock risk and estimated duration | Wrong file name or folder (file naming rules UNVERIFIED) |
| `cp3-apply` | 5 | `lattice apply`, then `psql ... -c "\d orders"` (snippet 3) | Apply only after checks pass | Column listed in psql | Pointing at the wrong database |
| `cp4-fail` | 6 | A second, deliberately bad migration (snippet 4, chosen and tested before the session), then `lattice plan` | What a failed check looks like and the automatic rollback | A failed check and a rollback message | Typo in SQL hides the intended failure; use paste only |
| `cp5-ci` | 7 | `.github/workflows/lattice.yml` (snippet 5, from the real tutorial once verified), push a branch, open a pull request | Why plan on every pull request | A green or red check on the pull request | Workflow in the wrong folder, missing secrets for the sample DB |
| `cp6-rollback` | 5 | A rollback plan template (snippet 6: trigger, command, owner, time limit) and the manual command | Rolling back after a success is its own plan (docs mention only automatic rollback, sample F03) | Template file committed | Skipping the template because "it worked" |

## Time budget and skip rules

Total content 32 minutes inside a 40 minute session, so 8 minutes (20 percent) of slack for typos, questions and late arrivals.

- Skippable: `cp4-fail` and `cp6-rollback`. To skip, run `git checkout cp5-ci` (or the next tag) and continue.
- Minimum viable ending: `cp3-apply`. If time is short, stop there: everyone has seen a plan, a shadow rehearsal and an applied change.
- Hard rule: at minute 30 you are at `cp5-ci` or you jump to it.

## Environment checklist

- Font size 24 pt or larger in terminal and editor; high-contrast theme; terminal zoom set.
- Notifications off, do-not-disturb on, no private tabs open, desktop clean.
- Dependencies cached offline: Lattice binary, a local PostgreSQL and the sample database seed, GitHub Actions needs network so `cp5-ci` has an offline fallback (see below).
- Pinned versions list: read from the starter repo's lockfile and README on the day; they are not known here (no repo exists), so none are stated. Fill in before the pre-session email goes out.
- Backups: a second laptop with the repo on tag `cp3-apply`, and a screen recording of the full run.

## Safety net

- Rule: if stuck more than 60 seconds, `git checkout` the next tag and say so out loud.
- Prepared failure: `cp4-fail` is the planned failure, so a real failure is not a surprise.
- When something breaks: "That is a good example of why we use tags. Checking out the next one." Do not debug live for more than one minute.
- Offline: all steps except opening the pull request run locally. Without network, show a recorded clip of `cp5-ci` and give the workflow file as a take-home.
- Hard stop: if the demo database is broken, run the reset (drop and recreate, then seed).

## Audience interaction

- Three questions at checkpoints: after `cp1-init` "Who has hit a config error before?" (show of hands); after `cp3-apply` a poll "How do you check lock risk today? tool / read the SQL / hope"; after `cp5-ci` "Who runs migrations from CI?".
- A helper watches the chat or Q&A, and a TA walks the room with a visible help signal (a coloured card or a raised hand) for attendees stuck at a checkpoint.
- Prerequisites email sent 3 days before: install the Lattice binary, a local PostgreSQL, clone the repo, run `cp1-init` once, and a test that prints the version (details UNVERIFIED until the real repo exists).
- Dry run: one full run on a clean machine at least a week before; log every command that differs from this plan.

## Post-session assets

- The starter repo with all six tags and a README listing checkpoints.
- A recording of the session and a short written recap with links to the pain-based follow-ups (config path doc, rollback how-to, GitHub Actions tutorial).
- A feedback form with two questions: where did you get stuck, and what should be in the docs.
