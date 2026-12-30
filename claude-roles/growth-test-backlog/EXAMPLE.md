# Example run: Test Backlog

A recorded run of `/growth-test-backlog` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are a 3 person team with a founder doing sales. Build a prioritised experiment backlog for the next 6 weeks from our funnel and signup flow. Lattice 1.0 launches in six weeks.

## The result

# Test backlog (based on FICTIONAL sample data), date 2026-12-29

## Sources
- `funnel-monthly.csv` and `signup-flow.md` (fictional). Last 30 days: 1,240 visitors to signup page, 372 submits, 310 verified, 244 workspace done, 171 installed, 83 first run, 42 activated, 6 paying.
- Past tests `experiment-results.csv`: signup-headline +1.12 pp (not significant), quickstart-copy-button +5.0 pp (p = 0.069), pricing-annual-toggle +0.4 pp on 17 and 21 conversions.
- Competitor page opened: https://atlasgo.io/ (accessed 2026-12-29). Its hero says "Atlas plans, lints, tests, and deploys migrations" and offers "Get started" and "Book a demo" as two CTAs, which suggests a clear getting-started path to match; not verified beyond the home page.
- Idea list from the team: none provided; ideas generated from the flow audit. Capacity assumption (flagged): 1 engineer-day per week, no A/B platform assumed beyond feature flags.

## Stage sizes and traffic (30 days, 4.29 weeks)
| Stage | Users in | Lost | Weekly users in |
|---|---|---|---|
| Signup page | 1,240 | 868 (70%) | 289 |
| Email verify | 372 | 62 (17%) | 87 |
| Workspace | 310 | 66 (21%) | 72 |
| Install | 244 | 73 (30%) | 57 |
| First run | 171 | 88 (51%) | 40 |

## Backlog table
Sizing code (scipy, 80 percent power, 5 percent two-sided) printed this actual output:
```
B1 signup form shorter: p1=0.300 weekly=289 MDE=20% n/arm=963 weeks=7
B2 signup page add Google+pricing note: p1=0.300 weekly=289 MDE=20% n/arm=963 weeks=7
B3 verification: magic link: p1=0.833 weekly=87 MDE=10% n/arm=247 weeks=6
B4 workspace sample project: p1=0.787 weekly=72 MDE=15% n/arm=146 weeks=5
B5 install page copy buttons: p1=0.701 weekly=57 MDE=15% n/arm=263 weeks=10
B6 starter migration generator (first run): p1=0.485 weekly=40 MDE=20% n/arm=414 weeks=21
B7 welcome email rewrite -> activation: p1=0.135 weekly=72 MDE=30% n/arm=1249 weeks=35
B8 docs CTA headline (docs visit->signup): p1=0.060 weekly=1213 MDE=30% n/arm=3133 weeks=6
B9 pricing annual toggle: p1=0.019 weekly=1781 MDE=20% n/arm=21871 weeks=25
gap sizes 62 66 73 88 868
```
(The B-numbers are explained in the table below. The weeks column uses the traffic above and an MDE named in the table; MDEs were set to what is plausible for the change, then checked against the 8 week limit.)

| id | Hypothesis (Because evidence, changing X for segment will increase metric) | Surface | Primary metric | I | C | E | ICE (mean) | Testable by A/B? |
|---|---|---|---|---|---|---|---|---|
| B6 | Because only 49% (83 of 171) of installers reach a first run and users must hand-write a migration, a `lattice init --demo` starter migration will increase install to first successful run | CLI and quickstart | first successful run per install | 9 | 6 | 5 | 6.7 | No: 21 weeks at 40 per week (20% MDE). Ship and measure before and after, plus 5 user sessions |
| B1 | Because 868 of 1,240 visitors (70%) leave the signup page and it has a required free-text "How did you hear" and a phone field, removing both will increase signup submit rate | Signup page | submit rate | 8 | 6 | 9 | 7.7 | Yes: 7 weeks at 289 per week, 20% MDE (963 per arm) |
| B2 | Because the page shows no pricing or security note and has no Google or SSO option, adding a one line security and pricing note will increase submit rate for company visitors | Signup page | submit rate | 7 | 5 | 8 | 6.7 | Yes, 7 weeks, but same surface as B1 so it runs after B1 |
| B8 | Because docs visits convert to signup at 6.0% (310 of 5,200) and the earlier headline test was too small to read, a bolder docs CTA (run the shadow demo) will increase docs visit to signup rate | Docs pages CTA | visit to signup | 7 | 4 | 8 | 6.3 | Yes: 6 weeks at 1,213 per week, 30% MDE (3,133 per arm) |
| B4 | Because 66 of 310 verified users (21%) leave at workspace setup that ends in a blank "No projects yet" dashboard, preloading a sample project will increase setup completion | Workspace setup | setup completion | 6 | 6 | 6 | 6.0 | Yes: 5 weeks at 72 per week, 15% MDE |
| B3 | Because 62 of 372 (17%) do not verify the 6 digit code which expires in 10 minutes, a magic link plus 30 minute expiry will increase verification | Email verification | verified rate | 5 | 5 | 6 | 5.3 | Yes: 6 weeks at 87 per week, 10% MDE; baseline already 83% so the ceiling is low |
| B5 | Because 73 of 244 (30%) do not report an install and the page has three install methods and no copy buttons, copy buttons plus one default method will increase installs (the quickstart copy button test gave +5.0 pp, p = 0.069) | Install docs | install reported | 6 | 7 | 9 | 7.3 | No: 10 weeks at 57 per week. Ship and measure |
| B7 | Because the welcome email is plain text with one link, a three step quickstart email will increase 7 day activation | Welcome email | activation | 4 | 3 | 8 | 5.0 | No: 35 weeks at 72 per week (30% MDE). Ship and measure |

Impact reasons (tie to stage sizes): B6 loses the most users in absolute terms (88 per month) after the largest drop-off rate (51%); B1 acts on the biggest stage (868 lost) but most of those are not company leads; B5 loses 73; B4 66; B3 62. Confidence reasons: B5 has a prior positive signal on a sister page (quickstart-copy-button); B1 has no prior test but removes friction in a known leak; B6 is a larger product change, so effect size is uncertain; B8 has the earlier headline test which was not significant, so confidence is low; B7 has no evidence beyond the plain text email.

Sort order (ICE, tie-break earlier funnel and cheaper first): B1 7.7, B5 7.3, B6 6.7 and B2 6.7, B8 6.3, B4 6.0, B3 5.3, B7 5.0. Bundling: B1 (signup page), B8 (docs page) and B4 (workspace setup) touch separate surfaces so they can run in parallel.

## Run order (6 weeks, week 1 starts 2027-01-04; capacity 1 engineer day per week; Lattice 1.0 in about 6 weeks)
Rule: one test per surface at a time, at most one new build per week.
| Week | Action | Owner (role) | Readout |
|---|---|---|---|
| 1 | Build and launch B1 (signup page) | Engineer + growth lead | 2027-02-22 (7 weeks) |
| 2 | Build and launch B8 (docs CTA) | Engineer + growth lead | 2027-02-22 (6 weeks) |
| 3 | Build and launch B4 (workspace sample project) | Engineer + growth lead | 2027-02-22 (5 weeks) |
| 3 | Ship B5 copy buttons and default install; measure install rate before and after | Engineer | 2027-02-15 |
| 4 to 5 | Build B6 `init --demo` as part of 1.0 prep, ship with the 1.0 launch; 5 user sessions | Founder + engineer | before and after on first run, 4 weeks after launch |
| 6 | B2 queued; starts after B1 ends | Growth lead | later |

Warning: the 1.0 launch lands inside these tests and will change the traffic mix. Mark the launch date in every test log and treat results read across the launch as at risk; keep B1 and B4 running through it only if the traffic split stays 50/50 and SRM is clean. The readouts for B1, B8 and B4 all fall on 2027-02-22, after week 6, so the 6 week window contains launches and a ship-and-measure read, not test decisions.

## Parking lot
- B3 magic link: testable but low ceiling and no free build slot in the window; revisit after B4.
- B7 welcome email: not testable at 72 per week; ship the rewrite with before and after.
- Pricing annual toggle re-test: 17 and 21 conversions in the earlier test; 25 weeks needed at 1,781 per week (20% MDE); not testable.
- Phone and role dropdown changes: folded into B1.
- SSO on a custom plan messaging: no evidence of volume (2 of 8 sample accounts, Northwind Freight and Harbor Health, viewed the SSO page); parked until more data.

## Log template
| id | hypothesis | start / end | result (rates, CI, p) | decision | learning | next test |
