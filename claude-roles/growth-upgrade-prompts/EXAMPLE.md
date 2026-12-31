# Example run: Upgrade Prompts

A recorded run of `/growth-upgrade-prompts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write our in-app upgrade prompts. Few free teams convert and I don't want to nag developers. Tell me when to ask, what to say, and when never to ask.

## The result

# Upgrade prompts: Lattice (output of growth-upgrade-prompts)

**NOTE: Lattice, its prices and its data are FICTIONAL sample files. Limits (8 users, 1 team) come from the proposed usage-limits hypotheses, not from shipped product rules. Prices used: Cloud 40 USD per seat per month, pilot 3 months at a flat 600 USD (product brief); SAML SSO price: custom, not stated.** Date: 2026-12-29.

## Trigger inventory
Priority basis: the user has already felt the problem and reached value (a prompt before value is nagging). Value reached = at least one `shadow_run_ok` and one `migration_applied`.
| Id | Moment | Event and threshold | Event exists? |
|----|--------|---------------------|---------------|
| T1 | Teammate invited near the free user limit | `invite_sent` when the workspace would exceed 7 of 8 users | exists (`invite_sent`, property count) |
| T2 | Second team created | `team_created` where the workspace already has 1 team | exists (`team_created`) |
| T3 | Approvals clicked | user opens the Approvals screen, free plan, value reached | missing: `approvals_opened` |
| T4 | Audit log clicked | user opens the Audit log, free plan | missing: `audit_log_opened` |
| T5 | Heavy repeated use | 20 or more `shadow_run_ok` in 30 days and at least 1 `migration_applied` (sample: the 2 paying accounts both have 40 or more runs; 20 is a hypothesis) | exists |
| T6 | Security review interest | 3 or more security or SSO page views in 30 days by a company account (`page_view`, path) | exists, path needed |

## Prompt table
| Trigger | Headline | Reason | Price line | Primary button | Dismiss |
|---------|----------|--------|-----------|----------------|---------|
| T1 | Add the 8th teammate? | Free workspaces have up to 8 users. Cloud has no user cap and adds approvals so teammates can review changes. | Cloud is 40 USD per seat per month. | See Cloud plans | Not now |
| T2 | Second team needs Cloud | Free covers one team. Cloud lets each team have its own dashboard and approvals. | Cloud is 40 USD per seat per month, or a 3 month pilot at 600 USD flat. | Start a pilot | Keep one team |
| T3 | Review migrations as a team | Approvals let a teammate sign off before a migration is applied. You can try approvals; running them for the team is part of Cloud. | Cloud is 40 USD per seat per month. | Try approvals | Maybe later |
| T4 | Keep a record of every change | The audit log shows who applied what and when. It is part of Cloud. | Cloud is 40 USD per seat per month. | Compare plans | Not now |
| T5 | You ran 20 shadow runs this month | If your team shares this work, Cloud adds hosted dashboards, approvals and an audit log. The CLI stays free. | Cloud: 40 USD per seat per month; 3 month pilot: 600 USD flat. | Start a pilot | Dismiss |
| T6 | Need SAML SSO? | SAML SSO is available on the custom plan, with the audit log. | Price: custom (not published). | Talk to us | Not now |

## Request-to-admin message (for a developer who is not the buyer)
Subject: Request: Lattice Cloud for our migrations
"Hi <admin name>, we run database migrations with Lattice. Cloud adds approvals (a teammate signs off before a migration runs), an audit log and hosted dashboards. It costs 40 USD per seat per month; for <number of seats> seats that is <seats x 40> USD a month. There is also a 3 month pilot at a flat 600 USD. The open source CLI we use today stays free. Details: <pricing page link>. Could we try the pilot? <your name>"
Facts only; the seat count is filled by the sender.

## Frequency and suppression rules
- At most one prompt per session.
- After a dismiss, wait 7 days before the same prompt; after 3 dismisses of the same prompt, stop it for 90 days.
- Never during an error, a failed shadow run or a running migration; show it only after the command finishes successfully.
- Never to accounts on a paid plan or active pilot.
- Never show team-feature prompts (T1 to T4) to personal email domains; T6 only to company domains.
- No guilt, countdowns or scarcity; no prompt before value is reached.

## Test and guardrails
- Control: no prompt (hold out 50 percent of eligible free accounts). Variant: the prompt for its trigger.
- Primary: pilot or Cloud start per exposed account within 30 days.
- Guardrails: 7 day activation, support tickets, uninstalls, dismiss rate, and any reported annoyance from replies.
- Feasibility: sample volume is 8 accounts and 6 payments a month, so a significance test is not feasible; run it as a monitored rollout, read counts and talk to dismissers.

## Events needed
`prompt_shown`, `prompt_clicked`, `prompt_dismissed`, `upgrade_started` (each with trigger id and account id), plus the missing `approvals_opened` and `audit_log_opened`. Existing events used: `invite_sent`, `team_created`, `shadow_run_ok`, `migration_applied`, `page_view`, `checkout_started`.
