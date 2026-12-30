# Example run: Event Audit

A recorded run of `/growth-event-audit` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our dashboard numbers do not match billing and our event names are a mess. Audit our tracking and tell me what engineering should fix first.

## The result

# Event audit (based on FICTIONAL sample data), date 2026-12-29

No outside sources used. Data: `events.csv` (14 events, 30 days), cross-checked with `funnel-monthly.csv`, `signup-flow.md` and `accounts-usage.csv` (all fictional). Stack assumption: product analytics for funnel and activation, billing for revenue, CRM for pipeline; confirm.

## Metrics and required events
| Metric | Events that should produce it | Status |
|---|---|---|
| Signups | signup_completed (verified signup) | present, but SignUp and Signed Up also exist |
| Installed CLI | cli_install | present; anonymous ids only until login |
| First successful run | shadow_run_ok | present |
| Activated (shadow run within 7 days of signup) | signup_completed + shadow_run_ok joined on user id with timestamps | partial: no activated event; needs identity join |
| Retained | shadow_run_ok per period | present, depends on identity |
| Paying teams | payment_succeeded + team_created | present; units inconsistent |
| MRR | payment_succeeded.amount | unreliable: amount in cents or dollars |
| Channel attribution | signup_completed.utm_source, page_view.referrer | partial: docs page_view has no utm |

## Naming violations
Convention chosen: object_action in snake_case, action in past tense (for example `user_signed_up`).
| Current name | Count | Problem | Proposed name |
|---|---|---|---|
| SignUp | 361 | PascalCase, not snake_case | user_signed_up |
| Signed Up | 18 | spaces and capitals, legacy script | remove after migration |
| signup_completed | 310 | different verb form (completed) | user_signed_up (verified) or signup_verified |
| cli_install | 171 | present tense | cli_installed |
| migration_plan | 402 | present tense | migration_planned |
| migration_planned | 96 | duplicate of migration_plan from CLI v0.9 | merge into migration_planned |
| shadow_run_ok / shadow_run_failed | 83 / 57 | status suffix instead of action | shadow_run_succeeded / shadow_run_failed |
| page_view | 19,800 | present tense | page_viewed |

Names that already fit: migration_applied, team_created, invite_sent, checkout_started, payment_succeeded.

## Duplicates and count mismatches (evidence from the data)
- SignUp 361 versus signup_completed 310 (ratio 1.165) and Signed Up 18: SignUp fires twice for GitHub signups (the note says so), so it overcounts; SignUp + Signed Up = 379 is not comparable to the 372 submits in the signup flow either. Bug: double firing for GitHub; definition difference: SignUp is at submit, signup_completed is after email verification (310 of 372 verified in signup-flow.md).
- migration_plan 402 and migration_planned 96 are the same action from different CLI versions; total 498 planned events, split by version.
- Cross-source mismatch: accounts-usage.csv (8 accounts) shows 254 shadow runs and 108 applied migrations, while the whole product had 140 shadow run events (83 ok + 57 failed) and 61 migration_applied events in the events export. Eight accounts cannot exceed the product total, so one source counts differently or the windows differ. Not resolved; list as a bug or definition difference.
- invite_sent 22 events versus 24 invites in accounts-usage.csv (8 accounts); the `count` property may carry multiple invites per event. Check.
- shadow_run_ok 83 equals first_successful_run 83 in the funnel for Nov; an event count and a user count agree exactly, which is suspicious (deduped by user, or a coincidence). cli_install 171 equals installed_cli 171, signup_completed 310 equals signups 310, team_created 15 equals the funnel.
- checkout_started 11 and payment_succeeded 6 (54.5 percent), but the funnel shows 9 cloud trials and 6 running paid teams; payment events per team per month depend on whether pilots are billed upfront (unknown).

## Property and unit issues (high first)
1. payment_succeeded.amount sometimes in cents and sometimes in dollars: HIGH, breaks MRR and the dashboard-versus-billing gap. Fix with `amount_cents` integer plus `currency`.
2. page_view has no utm (docs pages): HIGH for channel attribution; 5,200 docs visits per month are the top of the funnel.
3. signup_completed has utm_source but not utm_medium or campaign: MEDIUM for paid reporting.
4. shadow_run_ok has lock_risk and duration_ms, while shadow_run_failed has error_code only; no env property (production versus test): MEDIUM, blocks the account alerts.
5. Null rates: not known (export has none); ask for them.

## Identity issues
- cli_install carries an anonymous id only until login (note): the 171 installs cannot be joined to signups without a merge; the merge time and loss are unknown. Install-to-signup joins undercount.
- No account id on shadow_run_ok, migration_applied or payment_succeeded in the properties seen: team-level metrics (paying teams, retention per account) need an account id. Properties seen list db_type, seats, amount but no account_id.
- Consent and cross-domain handling: not stated in the export; check that the docs domain and app domain share the anonymous id and respect cookie consent.

## Coverage by funnel stage
| Stage | Event | Coverage |
|---|---|---|
| Visit | page_view | partial (no utm) |
| Signup | signup_completed | present (duplicates exist) |
| Install | cli_install | partial (anonymous) |
| First run | shadow_run_ok / failed | present |
| Activation | derived | partial (no activated event, no signup date join) |
| Team | team_created, invite_sent | present |
| Trial / checkout | checkout_started | present; no cloud_trial_started event even though the funnel has cloud_trials (9) |
| Paid | payment_succeeded | partial (units) |
| Cancel / churn | none | missing |
| Upgrade / seat change | none | missing |

## Ranked tickets with acceptance tests
1. Normalise payment amounts (decision: revenue). Where: payment_succeeded emitter. Acceptance: all events carry `amount_cents` integer; sum over last 30 days equals the billing export total within 1 percent.
2. Add account_id and user_id to cli_install after login and to all product events (decision: team-level activation and retention). Acceptance: 95 percent of cli_install events from the last 7 days join to a user id within 24 hours.
3. Stop double firing of SignUp for GitHub (decision: signup counts and CAC). Acceptance: one signup event per signup for GitHub and email in a sample run of 10 each; SignUp count within 2 percent of signup attempts logged by the server.
4. Capture utm and referrer on docs page_view (decision: channel attribution). Acceptance: 90 percent of docs sessions from a tagged link carry utm_source.
5. Add checkout_completed or cloud_trial_started and cancel events (decision: signup-to-paid and churn). Acceptance: events visible for a test account through trial, payment and cancellation.
6. Migrate legacy names (Signed Up, migration_plan versus migration_planned) with dashboards updated first; legacy events are kept until dashboards move.
7. Reconcile accounts export to events (254 versus 140 shadow runs). Acceptance: both sources agree within 5 percent for the same window.

## Clean tracking spec
| Event | Trigger | Properties (type) | Owner |
|---|---|---|---|
| user_signed_up | email verified | user_id (string), method (enum: github, email), plan (string), utm_source, utm_medium, utm_campaign (string, nullable) | growth engineer |
| cli_installed | first CLI run | anonymous_id, user_id (nullable until login), os, version, install_method | CLI engineer |
| migration_planned | plan command | user_id, account_id, db_type, statement_count (int) | CLI engineer |
| shadow_run_succeeded | shadow run ok | user_id, account_id, db_type, duration_ms (int), lock_risk (enum), env (enum) | CLI engineer |
| shadow_run_failed | shadow run fails | user_id, account_id, db_type, error_code, env | CLI engineer |
| migration_applied | apply command | user_id, account_id, db_type, rolled_back (bool) | CLI engineer |
| team_created | workspace team created | user_id, account_id, seats (int) | web engineer |
| invite_sent | invite sent | user_id, account_id, invitee_count (int) | web engineer |
| checkout_started | checkout opened | account_id, plan, seats | billing engineer |
| payment_succeeded | payment event from billing | account_id, plan, seats, amount_cents (int), currency | billing engineer |
| subscription_canceled | cancel | account_id, reason (enum) | billing engineer |
| page_viewed | page load | anonymous_id, path, referrer, utm_source, utm_medium, utm_campaign | web engineer |

Legacy events stay live until dashboards and alerts are moved; then retire them.
Cross-check numbers printed by code:
```
shadow_runs 254
migrations_applied 108
invites_sent 24
users_30d 52
SignUp+Signed Up 379 signup_completed 310 ratio SignUp/signup_completed 1.165
shadow ok+failed 140 ok share 0.593
plan events total 498
checkout->payment 0.5454545454545454
applied/ok 0.73
rows 14
```
