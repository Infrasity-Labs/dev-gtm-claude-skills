# Example run: Onboarding Emails

A recorded run of `/growth-onboarding-emails` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write our onboarding email sequence for new signups. It must be triggered by what people do in the product, not a calendar drip. We send through an ESP that can trigger on events.

## The result

# Onboarding email sequence: Lattice (output of growth-onboarding-emails)

**NOTE: Lattice and its data are FICTIONAL sample files. Commands and links are placeholders in angle brackets (the sample files give no syntax). Error codes are not in the data, so the failed-run email uses a token and the causes below are inferred, not measured.** Date: 2026-12-29.

## State map and goals
Chosen 6 states where an email helps most: verified without install, installed without a first run, failed run, first success not applied, activated team behaviour, and a check-in. Dropped: "signed up, not verified" (a transactional code resend, not an onboarding email) and "activated, no teammate" (covered by E5).

## Sequence table
| Id | State | Trigger | Delay | Exit rule | Goal |
|----|-------|---------|-------|-----------|------|
| E1 | Verified, CLI not installed | signup_completed, and no cli_install | 24 h | cli_install (or first shadow_run_ok) | Install the CLI |
| E2 | Installed, no first successful run | cli_install, and no shadow_run_ok | 24 h | shadow_run_ok | Get one successful shadow run |
| E3 | First run failed | shadow_run_failed, and no shadow_run_ok after 2 h | 2 h | shadow_run_ok | Fix the failed shadow run |
| E4 | First success, migration not applied | shadow_run_ok, and no migration_applied | 48 h | migration_applied | Apply the first migration |
| E5 | Activated, team behaviour | migration_applied, and (invite_sent or team_created) in the last 7 days | 24 h | checkout_started or approvals trial started | Learn what Cloud adds for teams |
| E6 | Check-in: no activation after 14 days | signup_completed 14 days ago, no migration_applied | 14 d | any reply, or migration_applied | Learn why they stopped |

Each email has one call to action (the command or the single link named). Help links in the body are fallbacks.

## Emails
### E1: Verified, CLI not installed
Trigger: signup_completed, and no cli_install; delay 24 h; exit: cli_install (or first shadow_run_ok); goal: Install the CLI.
Subject (30 characters): Install Lattice in one command
Preview (31 characters): One command, then a shadow run.
Body (61 words rendered with example values):
```
Hi {first_name|there},

You verified your Lattice account yesterday, but the CLI is not installed yet.

Install it with this command:

{install_command|<install command from docs>}

After that, run a migration on a shadow copy. Lattice shows the lock risk and the estimated duration before it touches {database_type|your database}.

Stuck on the install? Reply with your OS and the error and I will look at it.

{sender_first_name|The Lattice team}
```
Token fallbacks: first_name: there; database_type: your database; install_command: link to the install page.

### E2: Installed, no first successful run
Trigger: cli_install, and no shadow_run_ok; delay 24 h; exit: shadow_run_ok; goal: Get one successful shadow run.
Subject (41 characters): Your first shadow run is one command away
Preview (45 characters): Test a migration without touching production.
Body (71 words rendered with example values):
```
Hi {first_name|there},

The CLI is installed. The next step is a shadow run, which tests your migration on a copy first:

{shadow_run_command|<shadow run command from docs>}

When it works you will see the lock risk, the estimated duration and a pass or fail result. Nothing changes in your real database.

No migration ready? The quickstart walks you through writing one: {quickstart_link|<quickstart link>}

If the command prints an error, reply with it and I will help.

{sender_first_name|The Lattice team}
```
Token fallbacks: first_name: there; shadow_run_command: link to the quickstart.

### E3: First run failed
Trigger: shadow_run_failed, and no shadow_run_ok after 2 h; delay 2 h; exit: shadow_run_ok; goal: Fix the failed shadow run.
Subject (39 characters): Your shadow run failed: here is the fix
Preview (35 characters): The error code and the usual cause.
Body (72 words rendered with example values):
```
Hi {first_name|there},

Your last shadow run on {database_type|your database} failed with error {error_code|<error_code>}.

A failed shadow run is normal: it is the reason to run one before production, and your real database was not changed.

The usual cause and fix for this error: {error_fix|<fix from the error code doc>}

Then run it again:

{shadow_run_command|<shadow run command from docs>}

The full list of errors is here: {error_docs_link|<link to the error codes doc>}

If it still fails, reply with the output and I will help.

{sender_first_name|The Lattice team}
```
Token fallbacks: error_code: omit the sentence and link the error list; error_fix: link only.

### E4: First success, migration not applied
Trigger: shadow_run_ok, and no migration_applied; delay 48 h; exit: migration_applied; goal: Apply the first migration.
Subject (33 characters): Your shadow run passed. Apply it?
Preview (47 characters): One command applies it with automatic rollback.
Body (67 words rendered with example values):
```
Hi {first_name|there},

Your shadow run passed. That means Lattice found no failing checks on the copy.

You can apply the same migration with one command:

{apply_command|<apply command from docs>}

If a check fails during the apply, Lattice rolls the change back automatically.

Your real database has not been touched so far. The plan output lists the lock risk if you want to read it once more before you apply.

{sender_first_name|The Lattice team}
```
Token fallbacks: first_name: there; apply_command: link to the apply doc.

### E5: Activated, team behaviour
Trigger: migration_applied, and (invite_sent or team_created) in the last 7 days; delay 24 h; exit: checkout_started or approvals trial started; goal: Learn what Cloud adds for teams.
Subject (27 characters): Review migrations as a team
Preview (45 characters): Approvals and an audit log, in Lattice Cloud.
Body (72 words rendered with example values):
```
Hi {first_name|there},

You applied a migration and brought your team in, so here is what the paid plan adds for teams.

Lattice Cloud has hosted dashboards, approvals and an audit log. Approvals let a teammate sign off before a migration is applied. Cloud is 40 USD per seat per month, with a 3 month pilot at a flat 600 USD.

The open source CLI stays free.

Details and the pilot: {pricing_link|<pricing page link>}

{sender_first_name|The Lattice team}
```
Token fallbacks: first_name: there; pricing_link: link to the pricing page.

### E6: Check-in: no activation after 14 days
Trigger: signup_completed 14 days ago, no migration_applied; delay 14 d; exit: any reply, or migration_applied; goal: Learn why they stopped.
Subject (20 characters): What got in the way?
Preview (44 characters): One question, and a person reads the answer.
Body (64 words rendered with example values):
```
Hi {first_name|there},

You signed up for Lattice two weeks ago and have not applied a migration yet.

One question: what got in the way? A reply like "no time", "the install failed" or "not the right tool" is enough.

I read the replies and use them to fix the quickstart. If you want help with something specific, say so and I will answer.

{sender_first_name|The Lattice team}
```
Token fallbacks: first_name: there.


## Inferred failure causes for E3 (hypotheses, no error data provided)
Sample: 57 `shadow_run_failed` vs 83 `shadow_run_ok` events in 30 days (events.csv). The `error_code` property exists but its values were not provided. Candidate causes to confirm against the real error list before sending: connection or permission failure to the database, a migration with a syntax error, an unsupported database version. All inferred.

## Suppression rules (global)
1. Stop every email in the sequence the moment the state advances (an exit event arrives); cancel queued sends.
2. No more than 1 sequence email in 24 hours and at most 6 in total per user.
3. Exclude paying teams and active pilots from E1 to E4 and E6; E5 goes to company email domains only.
4. Exclude unsubscribed addresses and bounced addresses; every email carries an unsubscribe or preference link and the sender postal address in the footer (what the law requires for these emails needs a legal check, not done here).
5. `cli_install` is anonymous until login, so E1 and E2 may fire at users who did install; use the first CLI login or `shadow_run_ok` as the exit event too.

## Metrics and holdout plan
- Delivery rate, click rate on the call to action, step completion within 48 hours of the send (the success measure), unsubscribe rate, spam complaint rate. Open rate is noisy and directional only.
- Holdout: 20 percent of new signups receive no sequence for 2 months. At about 310 verified signups a month that is about 62 per month in the holdout, so only large differences in 7 day activation (13.5 percent baseline) will be visible; results are directional.

## Instrumentation needed
Tie `cli_install` to the account; error_code values on `shadow_run_failed`; team_id on `migration_applied`; a named `activated` event; an ESP event for each exit rule; E6 requires a person to read replies.
