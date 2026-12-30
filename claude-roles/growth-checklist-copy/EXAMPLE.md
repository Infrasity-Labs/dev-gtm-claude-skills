# Example run: Checklist Copy

A recorded run of `/growth-checklist-copy` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the setup checklist for our in-app onboarding. We want people to reach a first applied migration. Titles 40 characters max, helper text 90.

## The result

# Onboarding checklist copy: Lattice (output of growth-checklist-copy)

**NOTE: product, docs and numbers are FICTIONAL sample files. The brief names the quickstart steps (install, init, write migration, run) but gives no command syntax, so commands are written as placeholders in angle brackets and must be replaced from the real docs before shipping.** Date: 2026-12-29.

## Goal
The user reaches the activation event: a migration applied after a successful shadow run (`migration_applied` with rolled_back false). Nothing else is on the list. "Invite a teammate" and "connect CI" are not steps; they sit in the completion message.

## Checklist table
Limits: titles 40 characters, helper text 90 (stated by the user; the character counts are in brackets and were checked in Python). Step 1 is already ticked to use progress momentum. The per-step time is not estimated: the only measured time is the 25 minute median from signup to first successful run (successes only), so no per-step minutes are claimed.

| # | Title | Helper text | Button | Time | Completes on event | Done state | Stuck state and trigger |
|---|-------|-------------|--------|------|--------------------|------------|-------------------------|
| 1 | Create your account (19) | Done: you signed up with GitHub or email. (41) | Open dashboard | not estimated | signup_completed | Account created. Next: install the CLI. | (pre-ticked) |
| 2 | Install the Lattice CLI (23) | Copy the install command for your OS from the docs and run it in a terminal. (76) | Copy install command | not estimated | cli_install | CLI installed. Next: plan a migration. | 10 min after signup with no cli_install: "Stuck on install? Pick one method on the install page, or ask us in the community channel." (links to install doc) |
| 3 | Plan the sample migration (25) | Run the plan command on the sample migration. It shows the lock risk and the time. (82) | Copy plan command | not estimated | migration_plan | Plan ready. Next: run it on a shadow copy. | 15 min after install with no migration_plan: "No plan yet? Use the sample migration file; no SQL to write." (links to quickstart) |
| 4 | Run it on a shadow copy (23) | Run the shadow run command. Your real database is not touched. (62) | Copy shadow run command | not estimated | shadow_run_ok | Shadow run passed. Next: apply the migration. | Any shadow_run_failed with no ok within 30 min: "Shadow run failed with <error_code>. This is the fix: <doc link for that code>." |
| 5 | Apply the migration (19) | Run the apply command. Lattice rolls back by itself if a check fails. (69) | Copy apply command | not estimated | migration_applied with rolled_back false | Applied. Your first safe migration is done. | 24 h after shadow_run_ok with no migration_applied: "Shadow run passed. One command applies it." (links to apply doc) |

Note on the sample migration: steps 3 and 4 assume a sample migration file ships with the init output (proposed in the onboarding audit, not shipped today; the quickstart requires a hand-written migration). If it is not built, step 3 must be "Write your first migration" and its helper text needs the docs example.

## Completion message
"You applied your first migration after a shadow run. Next: invite a teammate to review the next one, or add Lattice to CI." Primary button: "Invite a teammate" (event `invite_sent`). Secondary link: "Add to CI" (docs).

## Events needed
| Event | Status in events.csv | Note for engineering |
|-------|----------------------|----------------------|
| signup_completed | exists | step 1 |
| cli_install | exists | anonymous until login: tie to the account on first CLI login or step 2 will not tick |
| migration_plan | exists | `migration_planned` is a duplicate from CLI v0.9, dedupe |
| shadow_run_ok | exists | |
| migration_applied (rolled_back false) | exists | rolled-back applies must not tick step 5 |
| shadow_run_failed with error_code | exists | drives the stuck message in step 4 |
| project_initialised | **missing** | needed if init becomes its own step |

## Open questions for design and engineering
1. Real install, plan, shadow run and apply commands and the real doc links (all marked as placeholders here).
2. Is a sample migration shipped with init? If not, step 3 changes.
3. Who answers a human-help request in the stuck state? The copy offers the community channel only; add a person only if someone is staffed.
4. Should the list hide after completion or collapse into a "Next steps" card?
