# Example run: Series Plan

A recorded run of `/devrel-series-plan` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Lattice 1.0 ships in about six weeks with the new shadow run feature. I have 8 hours a week for content. Plan a series that helps the launch and fixes what developers keep asking.

## The result

# Series plan: Lattice 1.0 run-up (based on sample data, all fictional)

Date: 2026-12-29. Release assumed about 2027-02-09 (six weeks from today). Evidence ids: F01-F15 (feedback-items.md), DC (community-export.md, handle plus day), INT-1/2/3 (interview-notes.md), M (devrel-metrics.csv).

## Theme and goals

Theme: "Get to a first safe migration fast, and trust the rollback" (reduce time to first success and make the shadow run the 1.0 story). Developer outcome: first successful run in about 15 minutes instead of the 25 minutes reported in the brief. Business goal: activation before the 1.0 launch (baseline: 42 activated of 310 signups in the sample month, about 13.5 percent) and a launch post in the week before release.

## Content inventory

| Piece | Type | Date | Status | Sample result (M) |
|---|---|---|---|---|
| Post: Safer Postgres migrations | blog | 2026-11-04 | live, not stale yet | 1,400 visits, 52 signups, 9 activated, 1 paying |
| Tutorial: Lattice with GitHub Actions | docs | 2026-11-12 | live, yet users still ask for a sample (F08, DC ruth_ops) so discoverability is weak | 980 visits, 61 signups, 14 activated, 2 paying |
| Post: Migration lock explainer | blog | 2026-11-19 | live; unanswered question about HIGH on nullable column (DC omar_r, F06) | 2,100 visits, 40 signups, 4 activated, 0 paying |
| Video: 5 minute shadow run demo | YouTube | 2026-11-24 | live; shadow run will change in 1.0 (assumption, check with product) | 600 visits, 33 signups, 8 activated, 1 paying |
| Docs quickstart | docs | undated | stale: 25 minutes and fails at config step (F15, F01, INT-3) | not in M |
| Examples repo | repo | undated | unmaintained (brief) | not in M |
| Other 12 blog posts | blog | unknown | not inventoried: titles and URLs were not supplied | unknown |

## Scored candidates (1 to 3 each: demand evidence, product fit, effort where 3 is easiest)

| # | Candidate | Demand evidence | D | F | E | Total |
|---|---|---|---|---|---|---|
| C1 | Quickstart rewrite: first safe migration in 15 minutes | F01, F15, DC kai_dev, INT-3 (3 people) | 3 | 3 | 2 | 8 |
| C2 | Roll back a migration after checks pass | F03, DC li_wen, DC sam_b, INT-2 (3 people) | 3 | 2 | 2 | 7 |
| C3 | Post the plan to an approval bot (plan as JSON) | F02, F13, DC li_wen | 3 | 1 | 1 | 5 |
| C4 | Refresh GitHub Actions tutorial and make it findable | F08, DC ruth_ops, M row 2 | 2 | 3 | 3 | 8 |
| C5 | Shadow run on large tables: disk and expectations | F05, F07, DC sam_b (1 person, flagged) | 1 | 3 | 3 | 7 |
| C6 | Lattice alongside Flyway, Liquibase, Atlas, Alembic | F12, INT-3 | 2 | 3 | 1 | 6 |
| C7 | Refresh lock explainer, address HIGH on nullable column | DC omar_r, F06, M row 3 | 2 | 2 | 3 | 7 |
| C8 | Add a column to a huge Postgres table without locking | INT-1, DC omar_r | 2 | 3 | 2 | 7 |
| C9 | SQLite beta: what "beta" means | F11, DC kai_dev (1 person) | 1 | 1 | 3 | 5 |
| C10 | Approvals and audit log with a Cloud pilot | INT-2, F04 (likely 1 person) | 1 | 3 | 2 | 6 |
| C11 | Moving from Alembic to Lattice (curate dana_k's post) | DC Wed 16:45, INT-3 | 1 | 2 | 3 | 6 |
| C12 | 1.0 launch post: shadow run | INT-1 (staging copies useless), F05, F07; brief names shadow run as the 1.0 feature | 2 | 3 | 1 | 6 |
| C13 | Windows line endings note | F10, F14 | 2 | 1 | 3 | 6 (a bug fix, handled by product, not a series piece) |

Kept: C1, C2, C4, C5, C7, C8, C12 (7 pieces). Ordering rule: higher total first, with C12 fixed in the week before release regardless of score.

## Final series table

| Order | Piece | Format | Reader | Funnel stage | Promise | Key question |
|---|---|---|---|---|---|---|
| 1 | Quickstart rewrite (C1) | tutorial | backend engineer new to Lattice | activation | First safe migration in about 15 minutes | "lattice init config not found" |
| 2 | Roll back after checks pass (C2) | how-to | engineer, platform lead | production trust | What you can undo and how | "How do I roll back a migration that already passed checks?" |
| 3 | Lock explainer refresh (C7) | refreshed post | engineer | evaluation | Why lock risk reads HIGH or LOW | "Is HIGH for a nullable column a bug?" |
| 4 | Add a column to a huge table (C8) | use-case post | engineer found via search | discovery | Safe add-column patterns, rehearse first | "add column postgres without locking" |
| 5 | Shadow run on large tables (C5) | guide | engineer with a big table | adoption | Disk and time expectations | "Is there a size limit for shadow run?" |
| 6 | GitHub Actions tutorial refresh (C4) | refreshed tutorial plus sample | platform engineer | team rollout | Plan in CI on every pull request | "Anyone using Lattice with GitHub Actions?" |
| 7 | Lattice 1.0 and the shadow run (C12) | launch post | all personas | awareness | What 1.0 adds | "What is new in 1.0?" |

## Per piece: channels, links and success measure

| Piece | Distribution | Internal links | Success measure (baseline) |
|---|---|---|---|
| 1 | docs, Discord #start-here, newsletter not available | quickstart, config reference | activated divided by signups with utm=quickstart (baseline 42/310 in M, about 13.5 percent, all sources) |
| 2 | docs, answer DC li_wen and sam_b threads, GitHub issue replies | 1, 5 | docs visits (baseline unknown, measure first 2 weeks) |
| 3 | blog refresh, reply to F06 on GitHub, X and LinkedIn | 4 | visits and signups with utm (baseline from M row 3: 2,100 visits, 40 signups) |
| 4 | blog, search, Discord reply to DC omar_r | 3, 5 | signups with utm=usecase (baseline unknown) |
| 5 | docs, reply to F05 and F07 threads | 4 | docs visits (baseline unknown) |
| 6 | docs, Discord reply to ruth_ops, outreach to the F08 prospect | 1 | signups with utm=gha (baseline from M row 2: 61 signups, 14 activated) |
| 7 | blog, X, LinkedIn, Discord, GitHub release notes | all | signups with utm=launch (baseline unknown; no numeric target set) |

## Weekly calendar (capacity 8 hours a week, 40 hours over 5 weeks; today is week 0)

Hours per piece use the sample hours as a guide (M: tutorial 14h, posts 8h to 10h, video 12h) and are estimates.

| Week (Monday) | Piece | Owner | Hours | Due | Review step |
|---|---|---|---|---|---|
| W1 2027-01-04 | 1 Quickstart rewrite | DevRel | 8 | Fri 2027-01-08 | Engineer runs it on a clean machine (about 1 hour of engineer time) |
| W2 2027-01-11 | 2 Roll back after checks | DevRel | 5 | Wed 2027-01-13 | Engineer confirms the capability exists first |
| W2 2027-01-11 | 3 Lock explainer refresh | DevRel | 3 | Fri 2027-01-15 | Engineer reproduces F06 |
| W3 2027-01-18 | 4 Add a column post | DevRel | 8 | Fri 2027-01-22 | Engineer checks the SQL |
| W4 2027-01-25 | 5 Shadow run guide | DevRel | 4 | Wed 2027-01-27 | Engineer confirms the 2x disk rule |
| W4 2027-01-25 | 6 GitHub Actions refresh | DevRel | 4 | Fri 2027-01-29 | Engineer runs the workflow |
| W5 2027-02-01 | 7 Launch post | DevRel | 8 | Fri 2027-02-05 | Founder and engineer review; release about 2027-02-09 |

Refresh rule: every post and tutorial is re-checked after each product release and at least every 3 months; mark it stale if a command fails.

## Capacity check

Total planned: 40 hours of 40 available. Cut or moved to after launch: C6 (comparison, 8h or more, needs competitor facts read from each tool's docs), C10 (approvals page), C11 (Alembic migration curation), C3 (needs the JSON plan feature first), C9 (one person asked), C13 (bug, product owns). Engineer review time is extra and not counted in the 8 hours.

## Measurement plan

Tag every link with a utm per piece (utm=quickstart, usecase, gha, launch). Read docs visits, signups and activated per piece monthly from the same sheet as M. Baselines marked unknown are measured for the first two weeks after publication; no numeric target is set for them.
