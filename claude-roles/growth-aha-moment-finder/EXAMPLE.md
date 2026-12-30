# Example run: Aha Moment Finder

A recorded run of `/growth-aha-moment-finder` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Find our aha moment. Which early action predicts that a team pays? I want a proper activation definition, and tell me honestly how strong the evidence is.

## The result

# Aha moment analysis: Lattice (output of growth-aha-moment-finder)

**NOTE: all data is FICTIONAL sample data. Conclusions describe the sample only.** Date: 2026-12-29.

## Data used and caveats
- accounts-usage.csv: 8 accounts, last 30 days. Outcome used: plan is `paid` or `pilot` (converted = 2: Quill Analytics pilot, Tilework paid; 6 are free). Account-level, not user-level.
- events.csv has event counts only (no user id, no timestamps), so it cannot be joined to outcomes.
- **No timestamps per action**, so the 24 hour and 7 day windows cannot be computed. Counts below are over the 30 day export.
- Reverse causation risk: `used_approvals_trial` and pricing views can happen after or because of paying.
- The "gmail.com cluster" is 1 personal-domain row with 11 users; kept in the table (it never converts) and noted.

## Candidate action table (computed in Python)

n_did / converted_did = accounts that did the action and how many of them converted; n_not / converted_not = those that did not.

| Candidate action | Reach (of 8) | n_did | converted_did | n_not | converted_not | Fisher exact p |
|------------------|--------------|-------|---------------|-------|---------------|-------|
| >= 1 shadow run | 8 of 8 | 8 | 2 | 0 | 0 | not computable |
| >= 20 shadow runs | 4 of 8 | 4 | 2 | 4 | 0 | 0.43 |
| >= 1 applied migration | 7 of 8 | 7 | 2 | 1 | 0 | not computable |
| >= 10 applied migrations | 4 of 8 | 4 | 2 | 4 | 0 | 0.43 |
| >= 1 invite sent | 5 of 8 | 5 | 2 | 3 | 0 | 0.46 |
| Used approvals trial | 3 of 8 | 3 | 2 | 5 | 0 | 0.11 |
| >= 1 pricing page view | 5 of 8 | 5 | 2 | 3 | 0 | not run (same split as invites) |
| >= 2 teams | 3 of 8 | 3 | 2 | 5 | 0 | 0.11 |

Reach of the current activation definition (funnel, Nov): 42 activated of 310 signups = 13.5 percent; first successful run 83 of 310 = 26.8 percent.

## Small samples
Every cell above has fewer than 30 accounts (the whole dataset has 8 and 2 conversions). **All findings are directional only.** No p-value reaches 0.05. Nothing is chosen on these numbers alone.

## Confounding check
Accounts that do many things do everything: all four accounts with >= 20 shadow runs also sent invites; three of them used the approvals trial. Holding shadow runs fixed (>= 20, n = 4): approvals trial yes 3 accounts, 2 converted (Quill, Tilework); no 1 account (Harbor Health), 0 converted. Among the 4 accounts under 20 shadow runs none used approvals and none converted, so approvals cannot be separated from usage depth. With n = 4 this cannot be tested; it is stated as a limit, not a finding. Note Northwind Freight (88 shadow runs, 41 migrations, approvals trial, 6 pricing views) is on the free plan: the strongest usage signal sits on an account that has not paid, a sales lead, not a counterexample proof.

## Proposed activation definition
Keep the team's current definition as the base and tighten it: **at least 1 applied migration that follows a successful shadow run, within 7 days of signup.** Reasoning: every converted account applied migrations (24 and 19), the action is the product's value moment, and the 7 day window matches today's definition. This is a hypothesis built from the product, supported only directionally by the data. Reach cannot be computed exactly (events are counts, not users): `migration_applied` has 61 events in 30 days against 310 signups, so at most about 20 percent of signups can have applied one; this is above the 10 percent reach floor. A threshold of "2 shadow runs" was considered and not chosen: all 8 accounts ran at least one, so it does not discriminate here.

## Evidence strength
**Hypothesis to directional.** Not strong. Do not claim causation: the data are 8 accounts, correlational, no timestamps.

## Interventions (and which skill output covers them)
1. Checklist that ends at the first applied migration after a shadow run (growth-checklist-copy).
2. Sample migration and a useful first dashboard state (growth-empty-states, growth-onboarding-audit).
3. Behaviour email after the first shadow run asking for the apply step (growth-onboarding-emails).

## Instrumentation and re-test plan
Add user id, account id and timestamp to `shadow_run_ok`, `migration_applied` and `invite_sent`; add a named `activated` event; export 90 days of at least 100 signups with outcome (paid at 60 days, retained at week 4). Re-test on 2027-02-15, or after 100 accounts with an outcome exist, whichever is later. For the query: per signup cohort, flag each action within 24h and 7d, then compare conversion with and without it, stratified by number of other actions.
