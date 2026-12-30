# Example run: Funnel Map

A recorded run of `/growth-funnel-map` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> I'm the founder of Lattice. Map our funnel for me. Where do we lose people and what are our conversion rates? I want one agreed picture before we set targets.

## The result

# Funnel map: Lattice (output of growth-funnel-map)

**NOTE: all inputs are FICTIONAL test sample files. Every number below is based on sample data, not a real product.**
Date: 2026-12-29. Files used: funnel-monthly.csv, product-brief.md, signup-flow.md, events.csv.

## Stage definitions

| # | Stage | Definition | Entry event / source column |
|---|-------|------------|-----------------------------|
| 1 | Docs visit | A visit to the docs site (visits, not unique people) | `page_view` / `docs_visits` |
| 2 | Signup | A verified signup (6 digit code confirmed). Note: 372 people submitted the form in the last 30 days but 310 verified; the monthly file counts the 310 | `signup_completed` / `signups` |
| 3 | Installed CLI | A CLI install reported | `cli_install` / `installed_cli` |
| 4 | First successful run | First `shadow_run_ok` | `shadow_run_ok` / `first_successful_run` |
| 5 | Activated (7d) | Ran a migration against a shadow copy within 7 days of signup (the team's internal definition) | `activated_7d` (no single named event in events.csv; derived) |
| 6 | Team created | Workspace with a team | `team_created` / `team_created` |
| 7 | Paid team | Team with a successful payment | `payment_succeeded` / `paid_teams` |

## Monthly table (counts, step %, cumulative % of docs visits)

Step % = count(N+1) / count(N) x 100. Cumulative % = count / docs_visits x 100. Computed in Python from the CSV.

| Month | Visits | Signups | Installed | First run | Activated | Team | Paid |
|-------|--------|---------|-----------|-----------|-----------|------|------|
| 2026-07 | 3900 | 214 | 121 | 58 | 29 | 9 | 3 |
| 2026-08 | 4300 | 238 | 133 | 66 | 33 | 11 | 4 |
| 2026-09 | 4700 | 266 | 150 | 74 | 36 | 12 | 4 |
| 2026-10 | 5000 | 291 | 160 | 79 | 39 | 14 | 5 |
| 2026-11 | 5200 | 310 | 171 | 83 | 42 | 15 | 6 |

Step conversion % (visit>signup, signup>install, install>first run, first run>activated, activated>team, team>paid):

| Month | v>s | s>i | i>r | r>a | a>t | t>p |
|-------|-----|-----|-----|-----|-----|-----|
| 2026-07 | 5.5 | 56.5 | 47.9 | 50.0 | 31.0 | 33.3 |
| 2026-08 | 5.5 | 55.9 | 49.6 | 50.0 | 33.3 | 36.4 |
| 2026-09 | 5.7 | 56.4 | 49.3 | 48.6 | 33.3 | 33.3 |
| 2026-10 | 5.8 | 55.0 | 49.4 | 49.4 | 35.9 | 35.7 |
| 2026-11 | 6.0 | 55.2 | 48.5 | 50.6 | 35.7 | 40.0 |

Cumulative % of visits (Nov): signups 5.96, installed 3.29, first run 1.60, activated 0.81, team 0.29, paid 0.12.
Arithmetic example (Nov): 310 / 5200 = 5.96 percent; 171 / 310 = 55.2 percent; 83 / 171 = 48.5 percent; 42 / 83 = 50.6 percent; 15 / 42 = 35.7 percent; 6 / 15 = 40.0 percent; 6 / 5200 = 0.115 percent (0.12 rounded to two decimals).
Trend: visits +33.3 percent Jul to Nov (3900 to 5200); paid teams 3 to 6; step rates are flat within about 1 to 2 points except visit to signup (5.5 to 6.0) and team to paid (33.3 to 40.0, tiny counts).

## Measurement status

| Stage | Status | What is missing |
|-------|--------|-----------------|
| Docs visit | partly measured | `page_view` has no UTM on docs pages; counts are visits, not people |
| Signup | measured, with a quirk | events.csv: `SignUp` fires twice for GitHub signups (361), legacy `Signed Up` (18); use `signup_completed` (310) |
| Installed | partly measured | `cli_install` is anonymous until login, so some installs cannot be tied to an account |
| First run | measured | `shadow_run_ok` 83 matches the monthly count |
| Activated | partly measured | no `activated` event; the 7 day window is derived |
| Team created | measured | `team_created` is 15 |
| Paid | partly measured | `payment_succeeded` amount sometimes cents, sometimes dollars (revenue not trustworthy from events) |
| Lag between stages | not measured except one value | only the median signup to first run (25 minutes, for those who succeed) is known |

## Populations

Not measurable from this data: the files do not split individual developers, teams and companies with a buyer at the funnel level. accounts-usage.csv (8 accounts) shows a personal "gmail.com cluster" with 11 users and 0 teams, which hints that free personal use never reaches billing, but 8 rows are too few to size it. Listed as a data gap.

## Biggest leaks (ranked by absolute users lost, Nov 2026)

Users lost per step (Nov): visit>signup 5200-310 = 4890; signup>install 310-171 = 139; install>first run 171-83 = 88; first run>activated 83-42 = 41; activated>team 42-15 = 27; team>paid 15-6 = 9.

1. **Visit to signup (4890 lost, 6.0 percent step).** Biggest by absolute count, but visits include docs readers with no intent to sign up, so the count overstates the opportunity. Hypothesis: the docs pages have no clear signup prompt and the signup page has no pricing or security note. Evidence to confirm or kill: pageview to signup-page click-through by docs path (needs UTM/path data). Metric: docs-to-signup-page click rate.
2. **Signup to installed CLI (139 lost, 55.2 percent step).** Hypothesis: install docs offer three methods with no copy buttons and the dashboard is blank ("No projects yet"). Evidence: the quickstart-copy-button A/B in experiment-results.csv (control 205/610 = 33.6 percent, variant 231/598 = 38.6 percent; not tested for significance in this skill) points the same way; confirm with install page click and copy events. Metric: signup to install within 24 hours.
3. **Installed to first successful run (88 lost, 48.5 percent step).** Hypothesis: users must hand-write a migration from the docs; 25 minute median even for those who succeed; `shadow_run_failed` is 57 against `shadow_run_ok` 83 in events.csv. Evidence: error_code breakdown of the 57 failures, sample-migration test. Metric: installed to first successful run within 24 hours.

Also noted: first run (83) to activated (42) loses 41 because activation needs a shadow run within 7 days of signup; the two numbers are different definitions and must not be merged.

## Data gaps to close
1. Docs visits by path and source (UTM on docs pages).
2. Stage lags (signup to install, first run to team, trial to paid).
3. A named `activated` event.
4. Person-level splits: individual, team, company with buyer.
5. Install events tied to accounts.
6. Funnel "signups" is verified signups (310) while form submits are 372; decide which is the signup stage for all future reports.

## Sources
- No external benchmark verified. No benchmark is quoted in this file; no conversion norms are claimed.
- Input files: funnel-monthly.csv, signup-flow.md, events.csv, product-brief.md. All fictional.
