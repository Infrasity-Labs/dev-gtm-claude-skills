# Example run: Repo Roadmap

A recorded run of `/github-repo-roadmap` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Plan our GitHub work for the next quarter. Lattice 1.0 ships in six weeks and we want the repos ready for it. What should we ship in our repos and in what order?

## The result

# Repo roadmap: Lattice, next 90 days (run date 2026-12-29)

Lattice is fictional. Every number below is "based on sample data" or an explicit estimate. The live repo github.com/lattice-sample/lattice was not opened (not verified); no outside pages were needed for this plan.

## Assumptions
- Shortened audit derived from sample files (not a full audit): core repo `lattice` README is "A tool for database stuff." with install and usage but no demo or value statement (`sample-readme.md`); examples repo is unmaintained (`product-brief.md`); docs snippets are out of date for 1.0: they pin v0.8.0, use `db_url` (renamed to `database.url`) and `lattice run` (renamed to `lattice apply`) per `sample-release-diff.md` and `sample-snippets.md`.
- Shortened use-case gaps from `sample-issues.md`: shadow run in CI (#421, duplicate #441), Django example (#450, 8 thumbs), quickstart pain (#430, 9 thumbs; typo #425), Windows asset (#445, 4 thumbs), SQLite status (#447, 7 thumbs).
- Capacity: maintainer 8 h/week, DevRel 6 h/week (given). A block is 4 weeks. Available per block = (8 + 6) x 4 = 56 h; usable = 56 x 0.8 = 44.8 h (maintainer 25.6, DevRel 19.2).
- Anchor: Lattice 1.0 ships at the end of week 6 (inside block 2). The rc1 change list already exists, so release docs can start early.
- Effort and impact are estimates. Impact is 1 to 5. S under 4 h, M 4 to 16 h, L over 16 h. No item is L.

## Ranked item table
Rank = impact divided by hours, then anchor items are pulled forward (flag "anchor"). Scheduling follows the blocks below, not the raw rank.

| Rank | Item | Effort | Impact | Impact/h | Metric it moves | Owner | Dependency | Flag |
|---|---|---|---|---|---|---|---|---|
| 1 | A1 Capture baseline: clone-to-first-run (unique cloners / unique visitors) and time to first run | S 3 h | 3 | 1.00 | clone to first run | DevRel | none | first task |
| 2 | A10 Awesome-list submissions (targets chosen at the time; not researched here) | S 3 h | 3 | 1.00 | referral visits | Maintainer | 1.0 released | post-launch |
| 3 | A14 Post-1.0 retro against targets | S 2 h | 2 | 1.00 | all targets | DevRel | A1, A11 | end |
| 4 | A6 1.0 release notes and release checklist (confirm Windows asset, #445) | M 5 h | 4 | 0.80 | referral visits, stars per week | DevRel | A5, rc1 changes | anchor |
| 5 | A11 Timed quickstart test with 3 new users, fix findings | M 4 h | 3 | 0.75 | clone to first run | DevRel | A3 | |
| 6 | A5 Upgrade guide 0.9.x to 1.0 (config key rename, Go 1.22, run to apply) | M 6 h | 4 | 0.67 | activated users | DevRel | rc1 change list | anchor |
| 7 | A9 Label good first issues, close duplicate #441 | S 3 h | 2 | 0.67 | first-time contributors per month | Maintainer | none | |
| 8 | A12 SQLite beta status page (#447) | S 3 h | 2 | 0.67 | activated users | DevRel | 1.0 released | |
| 9 | A2 README rewrite: one-line promise, demo of plan and shadow run, install, topics | M 8 h | 5 | 0.63 | stars per week, clone to first run | DevRel | A1 | anchor |
| 10 | A3 Quickstart fix: DB URL format, Docker step, typo #425, target under 10 min | M 8 h | 5 | 0.63 | clone to first run, time to first run | Maintainer | none | anchor |
| 11 | A4 Snippet tests in CI so docs snippets cannot go stale | M 8 h | 4 | 0.50 | clone to first run | Maintainer | A3 | anchor |
| 12 | A7 Revive examples repo as `lattice-examples` with a shadow-run-in-GitHub-Actions example (#421) | M 10 h | 4 | 0.40 | activated users, referral visits | Maintainer | A4 (tested snippets), shadow run in rc1 | anchor |
| 13 | A8 Django example (#450) | M 12 h | 3 | 0.25 | referral visits | DevRel | A7 repo exists | |
| 14 | A13 Contributor setup: CONTRIBUTING, dev container | M 8 h | 2 | 0.25 | first-time contributors per month | Maintainer | A9 | |

## Three 30-day blocks (4 weeks each)

### Block 1, weeks 1-4 (before launch)
| Item | Owner | Hours |
|---|---|---|
| A1 Baseline | DevRel | 3 |
| A2 README rewrite | DevRel | 8 |
| A5 Upgrade guide | DevRel | 6 |
| A3 Quickstart fix | Maintainer | 8 |
| A4 Snippet tests in CI | Maintainer | 8 |
| A9 Good first issues | Maintainer | 3 |

Arithmetic: DevRel 3 + 8 + 6 = 17 h of 19.2 usable. Maintainer 8 + 8 + 3 = 19 h of 25.6 usable. Total 36 h of 44.8 usable (available 56). Large items per person: 0.

### Block 2, weeks 5-8 (launch at end of week 6)
| Item | Owner | Hours | Timing |
|---|---|---|---|
| A7 `lattice-examples` with shadow run CI example | Maintainer | 10 | weeks 5-6, before launch |
| A6 Release notes and checklist | DevRel | 5 | week 6, before launch |
| A10 Awesome-list submissions | Maintainer | 3 | weeks 7-8, after launch |
| A12 SQLite status page | DevRel | 3 | weeks 7-8 |

Arithmetic: Maintainer 10 + 3 = 13 h of 25.6. DevRel 5 + 3 = 8 h of 19.2. Total 21 h of 44.8. Pre-launch check, weeks 5-6 only: maintainer 10 h against 12.8 usable (16 raw); DevRel 5 h against 9.6 usable (12 raw). Passes.

### Block 3, weeks 9-12 (post-launch)
| Item | Owner | Hours |
|---|---|---|
| A8 Django example | DevRel | 12 |
| A11 Timed quickstart test | DevRel | 4 |
| A14 Retro | DevRel | 2 |
| A13 Contributor setup | Maintainer | 8 |

Arithmetic: DevRel 12 + 4 + 2 = 18 h of 19.2. Maintainer 8 h of 25.6. Total 26 h of 44.8. Unallocated usable hours (18.8) are held for post-1.0 bug and issue load.

Anchor check: A2, A3, A4, A5 land in weeks 1-4; A7 and A6 land in weeks 5-6, all before the end of week 6.

## Targets and baselines (all hypotheses, not promises)
- Block 1: time to first run from 25 minutes (`product-brief.md`) to 15 minutes or less after A3. Baseline for README conversion: unique cloners / unique visitors = 97 / 715 = 13.6 percent in the week of 2026-11-30 (`sample-metrics.csv`); hypothesis: 15 percent or more in the weeks after A2. A1 re-checks both numbers first, since a single week is thin.
- Block 2: attributed signups per week. Baseline: mean of the 6 sample weeks = (22 + 31 + 25 + 34 + 28 + 30) / 6 = 28.3. Hypothesis: the two weeks after launch beat the sample high of 34.
- Block 3: activation rate. Baseline: 42 activated / 310 signups = 13.5 percent monthly (`product-brief.md`). Hypothesis: 16 percent or more by the end of week 12. Stars per week baseline: (1900 - 1790) / 5 = 22 per week over the sample weeks; track it, no target set.

## Not doing
- CockroachDB support (#412, 14 thumbs) and a Terraform provider (#440, 6 thumbs): product engineering, not repo work; pass to product.
- Slack notification hook (#433): feature request, same reason.
- Fixing the large-table plan hang (#418) and the MySQL rollback default bug (#437): fixed in the rc1 change list already, so only the release note mentions them (A6).
- Blog posts and Reddit: other roles' scope.
- Awesome-list target research: not done here; A10 starts with it.

## Risks
- The 1.0 date may slip; A6 and A7 move with it and everything before them stays valid.
- Sample metrics are six weeks; baselines are noisy, so A1 re-measures.
- DevRel has 6 h a week; any launch-week support work eats slack first.
- No audit of the live repo was possible (fictional); real first-screen README issues may differ.
