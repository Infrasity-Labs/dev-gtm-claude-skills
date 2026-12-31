# Example run: Signup Flow

A recorded run of `/cmo-signup-flow` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> People sign up for Lattice Cloud but never use it: 310 signups last month and only 42 activated. Audit our signup and first-run flow and propose a shorter one.

## The result

# Signup flow audit: Lattice Cloud (FICTIONAL product), 2026-12-29

Source: the team's walkthrough in `lattice-signup-flow.md`, not a live flow (lattice-sample.example does not exist). Times are the team's estimates from 3 internal users, not analytics. Funnel numbers are based on sample data.

## Activation definition
**One event: `first_migration_applied`**, logged when `lattice apply` exits successfully against any database for the first time for a team. Today it is logged only as "first apply" with signup; the event is not logged per step (walkthrough). Proposed: log it server-side from the CLI or Cloud with team_id, timestamp and database type.

## Step table (screen, fields, clicks, time, wall)
Times are team estimates. "Removable" tags: R = remove, D = defer until after first value, F = default or prefill.
| # | Screen | Fields and decisions | Clicks | Time (est.) | Wall | Tag |
|---|---|---|---|---|---|---|
| 1 | Homepage "Get started" | none | 1 | 5 s | none | |
| 2 | /signup | 7: work email, password (12+ chars with a symbol), full name, company name, team size, "how did you hear" (required), terms checkbox | 3 | 90 s | none | company name D, team size D, "how did you hear" D or make optional, full name D. Keep email, password (or SSO), terms |
| 3 | Email verification | 0 (open email, click link) | 2 | 120 s | email verification | Keep (security) |
| 4 | Welcome survey | 4: role, primary database, CI system, free text "what are you trying to achieve" (required) | 5 | 60 s | none | R as a gate; D to after first plan; free text optional |
| 5 | Create workspace | 3: name, slug, invite teammates (optional) | 3 | 45 s | none | F: default name and slug from company or email domain; invite D |
| 6 | Dashboard (empty) | 0; "No projects yet" | 1 | 10 s | empty screen | Replace with next action |
| 7 | New project wizard | 5: project name, repo URL, database type, production connection string, shadow connection string | 6 | 5 min | needs a production DB connection string from the DBA | R: production string not needed for a first run; F: shadow DB auto-created; D: repo URL |
| 8 | Install CLI page | 0; link to the 25 minute quickstart | 2 | 25 min | needs Go 1.21 and a self-built shadow database | R: Go build and manual shadow DB (quickstart steps 1 to 5); ship a binary or a one line installer |
| 9 | First plan and apply | 4 commands (`init`, `new`, `plan`, `apply`) | n/a | 10 min | none | F: provide a sample migration and a sample database |

## Totals
- Fields: 19 (7 + 4 + 3 + 5; includes the optional invite field and the terms checkbox).
- Clicks: 23 for steps 1 to 8 (step 9 is command line, 4 commands).
- Time as listed: 5 + 90 + 120 + 60 + 45 + 10 s + 5 min + 25 min + 10 min = about 45.5 minutes. Steps 8 and 9 may overlap with the brief's "25 minutes to first successful run", so the lower bound is about 35.5 minutes. Both are estimates.
- Walls: email verification, a production connection string from someone else, Go toolchain and self-built shadow database.
- Removable or deferrable: about 14 of the 19 fields can be deferred, defaulted or made optional (company name, team size, how-heard, full name, all 4 survey fields, workspace name, slug and invite, repo URL, production string, shadow string).
- Funnel (sample, `monthly-funnel.csv`): 2026-11 had 310 signups and 42 activated, 13.5 percent of signups (42 / 310). Per-step drop-off: **not available**. The 6-month team sample (`signup-to-paid-teams.csv`, 12 teams, tiny) shows 9 activated and 3 never activated; days to activation ranged from 1 to 20 with a median of 4 among the 9. Too small to conclude anything.

## First-run and email review
- First run (step 6): an empty "No projects yet" screen. The user does not see a next action that finishes in 10 seconds, no sample data, no checklist. Fails the 10 second check.
- Welcome email: subject "Welcome to Lattice!"; body is three paragraphs on the mission, a blog link and a docs home link; **no link to the quickstart**; sent from no-reply; no follow-up if the user has not applied a migration.
- Missing paths: no no-signup try path (the CLI works without an account, but the docs do not say so), no GitHub or Google sign-in, no CLI path that takes less than the 25 minute quickstart.

## Peer flows (public pages opened 2026-12-29; no accounts created)
- Atlas, https://atlasgo.io/getting-started : the guide says it "takes about 5 minutes" (vendor statement, not measured by us). Step 1 is a one line install (`curl -sSf https://atlasgo.sh | sh`, also Homebrew and Docker). Step 2 `atlas login` is recommended but optional: "You can continue this guide without logging in, but Pro features will be unavailable." Then define a schema file (steps 3 to 5). 6 steps in the guide, account not required to start. The signup page https://auth.atlasgo.cloud/signup is a JavaScript app: its fields were **not observed** (account not created).
- Flyway Community, https://documentation.red-gate.com/flyway/getting-started-with-flyway/quickstart-guides/quickstart-command-line : "should take you about 5 minutes"; steps: install, edit `flyway.toml` with a SQLite URL, create `V1__Create_person_table.sql`, run `flyway migrate`; no account step in the quickstart. The download page https://www.red-gate.com/products/flyway/community/download/ shows "Loading form..." (a script-rendered form): its fields were **not observed**; whether the download needs an account or email is **not verified**.
- Takeaway: Atlas states that its guide can be followed without logging in. The Flyway command-line quickstart has no account step and uses a local SQLite file database, but its download form was not observed, so an account or email requirement there is not verified. Lattice has an account wall before the CLI and a 25 minute quickstart.

## Proposed flow (6 steps) with copy
1. **Try without an account.** Docs and homepage show the install command; the CLI runs a sample migration on a built-in sample database. Copy: "Install Lattice and see a lock-risk report in under 5 minutes. No account needed."
2. **Run `lattice demo`** (to be built): creates a throwaway database, applies a sample migration and prints the plan. Copy on terminal exit: "That was a sample. Next: point Lattice at your own staging database. `lattice init`"
3. **Your own database, staging only.** `lattice init` asks for one connection string and creates the shadow database itself (to be built). Copy: "Use a staging database. We never need your production password for a first run."
4. **First real plan and apply.** `lattice plan` then `lattice apply`; success event `first_migration_applied` fires. Copy: "First migration applied. Want approvals and an audit log for your team? Create a free Lattice Cloud workspace."
5. **Sign up (only now).** Fields: work email, password or GitHub sign-in, terms checkbox. Verification email kept. Copy: "Save this run to a workspace."
6. **Invite the team.** Optional survey and workspace name afterwards. Welcome email subject: "Your first plan is saved. Next: try it on a migration your team will really ship", first link to the quickstart.

## Change list (prioritised)
| # | Change | Effort | Expected effect (hypothesis, not a promise) |
|---|---|---|---|
| 1 | Link the quickstart from the welcome email and add a day-2 nudge email if no apply happened | 3 h | More signups reach the quickstart |
| 2 | Add a "no account needed" path and a one line install to docs and the homepage | 1 day | Fewer users stop at the account wall |
| 3 | Replace the Go build and manual shadow DB steps with a binary download and an auto-created shadow DB | 1 to 2 weeks | Shortens time to first success; the biggest friction item |
| 4 | Cut signup to email, password or GitHub, terms; defer company, team size, survey | 4 h | Less friction at step 2 |
| 5 | Replace the empty dashboard with a checklist and a sample project | 1 to 2 days | Visible next action within 10 seconds |
| 6 | Drop production connection string from the project wizard | 2 h | Removes the DBA dependency from the first run |

Not removed: terms checkbox (legal), email verification (security requirement).

## Instrumentation plan
- Events: `cta_clicked`, `signup_started`, `signup_completed`, `email_verified`, `survey_completed` (if kept), `workspace_created`, `cli_installed` (anonymous opt-in ping or install script hit), `demo_run`, `project_created`, `first_plan_run`, `first_migration_applied` (activation), `welcome_email_link_clicked`.
- Report: a funnel per week with count and conversion at each event, split by source (docs, newsletter, github, reddit, conference from the CSV `source` column).
- Review point: after 100 new signups through the new flow (at the sample rate of about 300 signups a month that is roughly 10 days of traffic; verify against actual volume). Compare activation rate against the 13.5 percent baseline and note which step lost the most users. Do not decide on fewer than 100 signups.
