# Example run: Nudge Drafts

A recorded run of `/growth-nudge-drafts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write nudges for users who start and stop: installed but no run, failed runs, trials with no teammate invite. Email and CLI output are available, and we have an in-app banner too.

## The result

# Nudge drafts: Lattice (output of growth-nudge-drafts)

**NOTE: Lattice and its counts are FICTIONAL sample files. Commands and links are placeholders in angle brackets. Causes are hypotheses; no support or log data was provided.** Date: 2026-12-29.

## Stuck state ranking
Score = users lost per 30 days / steps left to activation (judgement: fewer steps left means closer to value). Users lost from signup-flow.md and funnel-monthly.csv.
| Rank | State | Users lost | Steps left | Score |
|------|-------|-----------|-----------|-------|
| 1 | S1 Installed, no successful run | 88 | 1 | 88.0 |
| 2 | S2 Shadow run passed, not applied | 41 | 1 | 41.0 |
| 3 | S3 Workspace ready, CLI not installed | 73 | 2 | 36.5 |
| 4 | S5 Activated, no team created | 27 | 1 | 27.0 |
| 5 | S4 Workspace setup not finished | 66 | 3 | 22.0 |
| 6 | S6 Submitted, not verified | 62 | 4 | 15.5 |

S6 (submitted, not verified) gets no nudge in this pass: a resend of the verification code is a transactional message, not a nudge. S1 to S5 are drafted.

## Cause and evidence per state
| State | Likely cause | Evidence | Label |
|-------|--------------|----------|-------|
| S1 | Hand-written migration from the docs, or an unhandled error | 171 installs, 83 first runs (48.5 percent); `shadow_run_failed` 57 vs `shadow_run_ok` 83; median 25 minutes (signup-flow.md, events.csv) | hypothesis |
| S2 | User is not ready to apply, or does not know the apply step | 83 first runs, 42 activated, 41 lost; `migration_applied` 61 events | hypothesis |
| S3 | Install friction: three methods, no copy buttons; blank dashboard | 244 to 171 (70.1 percent) (signup-flow.md) | hypothesis |
| S4 | Setup asks for inputs then shows nothing useful | 310 to 244 (78.7 percent) | hypothesis |
| S5 | A single user has no one to invite, or has not seen team features | 42 activated, 15 `team_created` (funnel-monthly.csv Nov) | hypothesis |

## Nudge table
Limits checked in Python: email subject under 50 characters (31 to 40), email body 40 to 90 words (47 to 55 rendered), in-app headline under 8 words (3 to 7), CLI one line. Each nudge has one next step.
| State | Channel | Copy | Delay | Cap |
|-------|---------|------|-------|-----|
| S1 Installed, no successful run (88) | email | Stuck on your first shadow run?: Hi {first_name|there}, the CLI is installed but no shadow run has passed yet. Run this on a copy of your database, nothing in production changes: {shadow_run_command|<shadow run command from docs>}. If it printed an error, reply with it and I will help you fix it. The most common errors and fixes are listed here: {error_docs_link|<link to the error codes doc>}. | 24 h after cli_install or after the last failed run | 2 |
| S1 Installed, no successful run (88) | in-app | Run your first shadow run: Copy {shadow_run_command|<command>} and paste it into your terminal. | next dashboard visit after 24 h | 2 |
| S1 Installed, no successful run (88) | cli | Shadow run failed: <error_code>. Fix: <one line fix from error doc>. Details: <doc link> | immediately after a failed or incomplete command | every failure, once per error code per day |
| S2 Shadow run passed, not applied (41) | email | Your shadow run passed: apply it?: Hi {first_name|there}, your last shadow run passed, so Lattice found no failing checks on the copy. When you are ready, apply the same migration: {apply_command|<apply command from docs>}. If a check fails during the apply, Lattice rolls the change back automatically. Not ready? No problem, your real database has not been touched. | 48 h after shadow_run_ok | 2 |
| S2 Shadow run passed, not applied (41) | in-app | Your shadow run passed: Apply it with {apply_command|<apply command>}. | next dashboard visit after 48 h | 2 |
| S2 Shadow run passed, not applied (41) | cli | Shadow run passed. Apply it: <apply command from docs> | printed once after each shadow_run_ok | once per migration |
| S3 Workspace ready, CLI not installed (73) | email | Install Lattice to see your first plan: Hi {first_name|there}, your workspace is ready but the CLI is not installed, so the dashboard is still empty. Install it with this command: {install_command|<install command from docs>}. After that you can run a shadow run on a copy of your database. If the install fails, reply with your OS and the error and I will look at it. | 24 h after workspace setup | 2 |
| S3 Workspace ready, CLI not installed (73) | in-app | Install the CLI to fill this page: Copy {install_command|<install command>} and run it in your terminal. | shown on the empty dashboard | persistent until install; dismissible |
| S4 Workspace setup not finished (66) | email | Finish setting up your Lattice workspace: Hi {first_name|there}, your account is verified but the workspace is not set up. It takes two inputs, a workspace name and the database type, and then the dashboard shows your next step. Continue here: {setup_link|<workspace setup link>}. If something on that page is unclear, reply and tell me what. | 24 h after verification | 2 |
| S4 Workspace setup not finished (66) | in-app | Name your workspace: Add a name and a database type to continue. | at next login | 2 |
| S5 Activated, no team created (27) | email | Bring your team into Lattice: Hi {first_name|there}, you applied a migration with Lattice. Teammates can join your workspace so more than one person can plan and apply migrations. Invite one here: {invite_link|<invite link>}. Approvals, where a teammate signs off before a migration is applied, are part of Lattice Cloud (40 USD per seat per month). | 7 d after migration_applied | 2 |
| S5 Activated, no team created (27) | in-app | Invite a teammate: Teammates can plan and apply migrations in this workspace. | next dashboard visit after 7 d | 2 |
| S5 Activated, no team created (27) | cli | Applied. Invite a teammate: <invite command or link> | printed once after the first migration_applied | once |

Email subject lines are the text before the colon in the email rows. CLI lines carry the exact fix from the error doc; the doc content was not provided, so the fix text is a placeholder. A human option: each email says "reply and I will help"; this holds only if a person answers, which must be confirmed; no call booking is offered.

## Timing and caps
- Delay is measured from the last user action in that state (see the Delay column).
- Maximum 2 nudges per state per channel; the CLI hint is printed at the moment of the event, at most once per error code per day.
- Stop when the user advances to the next state; cancel queued sends.
- No emails on weekends for working developers; send Tuesday to Thursday, around 10:00 in the user's time zone. Time zone is not in the data: use the signup browser time zone if captured, else 10:00 UTC and flag it.

## Exclusions
Paying customers and active pilots; users who unsubscribed; users mid-migration (a `migration_plan` or shadow run started in the last hour); accounts with an open support ticket; personal-domain addresses for S5.

## Measurement plan
Primary: share of nudged users who complete the next step within 72 hours, versus a 20 percent holdout. With about 88 users a month in S1 the holdout is under 20 people, so results are directional; extend to 2 months. Guards: unsubscribe rate, reply count, support tickets. No target is set.
