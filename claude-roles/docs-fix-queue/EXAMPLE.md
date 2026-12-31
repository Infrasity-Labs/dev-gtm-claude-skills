# Example run: Fix Queue

A recorded run of `/docs-fix-queue` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Build the docs fix queue. Raw signals are in data/ and signals/; capacity and priorities are in signals/team.md; the docs are in docs/.

## The result

# Docs fix queue, 2026-12-30

> Lattice and all data here are made up (sample project). Scores come from the sample files in `data/` and `signals/`; effort hours are my estimates, not measurements.

Source files: `data/docs-analytics.csv`, `data/docs-search-queries.csv`, `data/page-feedback.csv`, `data/support-tickets.csv`, `signals/team.md`, plus `signals/support-tickets-previous-90-days.csv`, `signals/search-queries-previous-30-days.csv`, `signals/docs-changes-shipped.csv`, `release/commits.md` and the pages in `docs/`.

## Formula

`priority = (reach score + severity x signal count + launch) / effort hours`

- **Reach score**: monthly page views (existing page) or monthly searches (missing topic). Items sorted by reach: bottom third = 1, middle third = 2, top third = 3 (18 items, 6 per band).
- **Severity**: blocks first success 3, slows 2, cosmetic 1.
- **Signal count**: distinct signal types among ratings, tickets, search (zero results or under 30% click rate), drop-off (exit rate over 40%).
- **Launch**: 1 if tied to a feature or breaking change in `release/commits.md` (v1.0.0-rc1), else 0.
- **Effort**: estimated writing hours (estimate). Engineering review hours are listed separately and counted only against the 4 h/week review budget.
- Ties (Q3, Q6, Q12 at 5.33) are ordered by severity, then reach. To change a weight, recompute with the components in the table.

## Scored queue
Merged by page; topics with no page are keyed by topic. Rank is by priority.

| Rank | ID | Item | Page / topic | Reach (raw) | Reach score | Severity | Signals (types) | Signal count | Launch | Effort h (est.) | Eng review h (est.) | Priority | Flag |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Q7 | MySQL page: 8.0 stable, not 5.7 | /docs/mysql | 210 | 2 | 2 | ratings, tickets, search, drop-off | 4 | 1 | 0.4 | 0.25 | (2 + 2x4 + 1) / 0.4 = **27.50** | Quick win |
| 2 | Q5 | Config reference: document apply.timeout | /docs/reference/config | 640 | 3 | 2 | ratings, tickets, search | 3 | 1 | 0.4 | 0.25 | (3 + 2x3 + 1) / 0.4 = **25.00** | Quick win |
| 3 | Q9 | Rollback: note partial index fixed in #505 | /docs/rollback | 402 | 3 | 2 | ratings, tickets | 2 | 1 | 0.4 | 0.25 | (3 + 2x2 + 1) / 0.4 = **20.00** | Quick win |
| 4 | Q13 | Approvals: how approvers are notified | /docs/cloud/approvals | 180 | 2 | 2 | ratings, tickets, search, drop-off | 4 | 1 | 0.75 | 0.25 | (2 + 2x4 + 1) / 0.75 = **14.67** |  |
| 5 | Q2 | Install: arm64 Mac binary instructions | /docs/install | 2400 | 3 | 3 | ratings, tickets, search | 3 | 1 | 1.0 | 0.5 | (3 + 3x3 + 1) / 1.0 = **13.00** |  |
| 6 | Q8 | SQLite: say what beta means for production | /docs/sqlite | 150 | 2 | 2 | ratings, tickets, drop-off | 3 | 0 | 0.75 | 0.5 | (2 + 2x3 + 0) / 0.75 = **10.67** |  |
| 7 | Q14 | Audit log: document CSV/JSON export, SOC 2 | /docs/cloud/audit-log | 95 | 1 | 2 | tickets, search, drop-off | 3 | 1 | 1.0 | 0.5 | (1 + 2x3 + 1) / 1.0 = **8.00** |  |
| 8 | Q1 | Quickstart: remove --driver, toml->yaml, connection string step | /docs/quickstart | 3100 | 3 | 3 | ratings, tickets, search | 3 | 1 | 2.0 | 1.0 | (3 + 3x3 + 1) / 2.0 = **6.50** | Big bet (writer + engineer) |
| 9 | Q10 | Lock risk: add thresholds and what to do | /docs/lock-risk | 205 | 2 | 2 | ratings, tickets (prev 90d), search, drop-off | 4 | 1 | 2.0 | 1.0 | (2 + 2x4 + 1) / 2.0 = **5.50** |  |
| 10 | Q6 | Exit codes: add E1042 | /docs/reference/exit-codes | 120 | 2 | 2 | tickets, search, drop-off | 3 | 0 | 1.5 | 1.0 | (2 + 2x3 + 0) / 1.5 = **5.33** |  |
| 11 | Q3 | New Docker page (ghcr image) | topic: docker image | 73 | 1 | 2 | tickets, search (zero results) | 3 | 1 | 1.5 | 0.5 | (1 + 2x3 + 1) / 1.5 = **5.33** |  |
| 12 | Q12 | Document dry-run deprecation (use plan) | /docs/reference/cli | 61 | 1 | 2 | search | 1 | 1 | 0.75 | 0.25 | (1 + 2x1 + 1) / 0.75 = **5.33** |  |
| 13 | Q18 | Write-migration: investigate 44% exit | /docs/write-migration | 1180 | 3 | 2 | drop-off | 1 | 0 | 1.0 | 0.0 | (3 + 2x1 + 0) / 1.0 = **5.00** |  |
| 14 | Q11 | Document 'lattice shadow run' command | /docs/concepts/shadow-copy + cli | 330 | 3 | 2 | tickets, search | 2 | 1 | 2.0 | 1.0 | (3 + 2x2 + 1) / 2.0 = **4.00** |  |
| 15 | Q15 | New 0.9 to 1.0 upgrade guide (absorbs changelog) | topic: upgrade 0.9 to 1.0 | 24 | 1 | 3 | tickets, search, drop-off | 3 | 1 | 4.0 | 1.5 | (1 + 3x3 + 1) / 4.0 = **2.75** | Big bet (writer + engineer) |
| 16 | Q17 | One DATABASE_URL page, retire MYSQL_URL/LATTICE_DB | /docs/postgres, init, mysql, env | 22 | 1 | 2 | tickets | 1 | 1 | 1.5 | 0.5 | (1 + 2x1 + 1) / 1.5 = **2.67** |  |
| 17 | Q16 | Flyway baseline guide (migrating + faq) | topic: flyway/baseline | 84 | 1 | 2 | tickets, search, drop-off | 3 | 0 | 3.0 | 1.0 | (1 + 2x3 + 0) / 3.0 = **2.33** | Big bet (writer + engineer) |
| 18 | Q4 | New GitHub Actions / CI page | topic: github actions + ci | 141 | 2 | 2 | tickets, search | 2 | 0 | 3.0 | 1.0 | (2 + 2x2 + 0) / 3.0 = **2.00** | Big bet (writer + engineer) |

Quick win = under 30 minutes and severity 2 or higher (Q5, Q7, Q9). Big bets: Q1 (needs Engineering to verify the new flow), Q15, Q16, Q4 (writer plus engineer review).

### Merges and signal notes
- Q1: tickets 1 and 7, ratings (2026-11-02, 11-05, 11-18), search "lattice.toml" (19 searches, 4 clicks), github #402 and #409, first-run timings p2, p5 (p1 stuck at connection string). Quickstart exit rate 38% is under the 40% bar, so drop-off is not counted.
- Q2: install exit rate 12%, not counted. Tickets 11 (Apple silicon) and 8 (docker, counted under Q3) came from this page. Search "arm64 mac" 28 zero results.
- Q3: docker tickets 8, 104, 115 (visited /docs/install) are counted here, not under Q2; search "docker image" 73 zero results; github #444.
- Q4: tickets 2 and 16, search "github actions" 77 zero results and "ci" 64 searches with 10 clicks (reach 141); github #433.
- Q6: tickets 5 and 17, search "error E1042" 33 zero results, exit 70%; github #425.
- Q10: tickets 100, 103, 106, 113 (previous 90 days; no new ones in the last 30 days), search "lock risk" 121 searches, 30 clicks (25%), exit 41%. `signals/docs-changes-shipped.csv` says the 2026-10-05 rewrite did not add thresholds.
- Q11: `lattice shadow run` is not in `docs/reference/cli.md` (grep found no "shadow"). Search "shadow run" 188 searches, 40 clicks (21%). Tickets 105, 117 (117 is dated after the 2026-10-05 rewrite). Older shadow-copy tickets 101, 102, 107, 112 were about permissions and data copying, which the rewrite targeted, so they are not counted.
- Q13: ticket 13, rating 2026-11-15, search "approver notification" 9 zero results, exit 52%; github #447.
- Q14: ticket 9, searches "audit log export" 47 and "soc 2 audit log" 11 (zero results), exit 61%.
- Q15: absorbs /docs/changelog (exit 71%, 210 views, ticket 15 came from there) and search "upgrade 0.9 to 1.0" 24 zero results. Reach uses the 24 searches, which understates it.
- Q16: ticket 6, search "flyway migrate" 39 zero results and "baseline existing database" 45 searches, 9 clicks (reach 84); /docs/migrating exit 58% and /docs/faq exit 49%.
- Q17: ticket 12 only. No page views exist for /docs/postgres, so reach uses the 22 "DATABASE_URL" searches; reach is probably understated.
- Q18: drop-off only (44% exit on 1,180 views). Cause unknown: severity 2 is an assumption, and the first task is to find the cause.
- Q12: search "dry run" 61 zero results (44 in the previous 30 days); `lattice dry-run` removal in 1.2 (#502).

## Weekly batches
Capacity: 12 h/week writing, 4 h/week engineering review (`signals/team.md`). Batches keep spare room for rework and review delays. Business order from `signals/team.md`: quickstart first success first, then Cloud approvals. The formula ranks Q1 8th because its effort is 2 h; I did not change its score. I placed it in week 1 as a big bet and its fixes sit alongside the quick wins.

### Week 1 (writing 6.70 of 12 h, engineering review 3.50 of 4 h). Bigger item: Q1

| Order | ID | Item | Owner | Writing h | Eng h |
|---|---|---|---|---|---|
| 1 | Q7 | MySQL page: 8.0 stable, not 5.7 | Docs | 0.4 | 0.25 |
| 2 | Q5 | Config reference: document apply.timeout | Docs | 0.4 | 0.25 |
| 3 | Q9 | Rollback: note partial index fixed in #505 | Docs | 0.4 | 0.25 |
| 4 | Q13 | Approvals: how approvers are notified | Docs | 0.75 | 0.25 |
| 5 | Q2 | Install: arm64 Mac binary instructions | Docs; Engineering reviews | 1.0 | 0.5 |
| 6 | Q8 | SQLite: say what beta means for production | Docs; Product answers | 0.75 | 0.5 |
| 7 | Q14 | Audit log: document CSV/JSON export, SOC 2 | Docs; Engineering reviews | 1.0 | 0.5 |
| 8 | Q1 | Quickstart: remove --driver, toml->yaml, connection string step | Docs; Engineering reviews | 2.0 | 1.0 |

### Week 2 (writing 7.50 of 12 h, engineering review 3.50 of 4 h). Bigger item: Q15

| Order | ID | Item | Owner | Writing h | Eng h |
|---|---|---|---|---|---|
| 1 | Q10 | Lock risk: add thresholds and what to do | Docs; Engineering reviews | 2.0 | 1.0 |
| 2 | Q6 | Exit codes: add E1042 | Docs; Engineering reviews | 1.5 | 1.0 |
| 3 | Q15 | New 0.9 to 1.0 upgrade guide (absorbs changelog) | Docs; Engineering reviews | 4.0 | 1.5 |

### Week 3 (writing 9.75 of 12 h, engineering review 3.25 of 4 h). Bigger item: Q16

| Order | ID | Item | Owner | Writing h | Eng h |
|---|---|---|---|---|---|
| 1 | Q11 | Document 'lattice shadow run' command | Docs; Engineering reviews | 2.0 | 1.0 |
| 2 | Q3 | New Docker page (ghcr image) | Docs; Engineering reviews | 1.5 | 0.5 |
| 3 | Q12 | Document dry-run deprecation (use plan) | Docs | 0.75 | 0.25 |
| 4 | Q17 | One DATABASE_URL page, retire MYSQL_URL/LATTICE_DB | Docs; Engineering reviews | 1.5 | 0.5 |
| 5 | Q18 | Write-migration: investigate 44% exit | Docs; Product answers | 1.0 | 0.0 |
| 6 | Q16 | Flyway baseline guide (migrating + faq) | Docs; Engineering reviews | 3.0 | 1.0 |

Week 4 and later (not scheduled): Q4 GitHub Actions page (3 h writing, 1 h review), the lowest score. It is rescheduled at the review.

17 of 18 items are scheduled across weeks 1 to 3.

## Done criteria
Check dates are for the next review, 2027-01-20, using the same CSV exports.

| ID | Observable change | How to check |
|---|---|---|
| Q1 | Quickstart uses `lattice init` with no `--driver`, shows `lattice.yaml`, and explains the `DATABASE_URL` connection string; a fresh run reaches first apply | Follow it on 0.9.2 and rc1 (Engineering); no new "flag" or "toml" ratings/tickets; "lattice.toml" searches fall; first-run time under 20 min |
| Q2 | Install has an Apple silicon (arm64) section with the correct binary | No ticket like 11; "arm64 mac" returns a result; no arm64 ratings |
| Q3 | A Docker page exists with the `ghcr.io/lattice-demo/lattice` image | "docker image" has zero_results 0 and clicks above 0; no new docker tickets |
| Q4 | (Deferred) GitHub Actions page exists | "github actions" zero_results 0 |
| Q5 | `apply.timeout` described with default 30s and per-statement behaviour | No timeout rating/ticket; "timeout" click rate above 50% |
| Q6 | E1042 listed in exit codes with cause and fix | "error E1042" zero_results 0; exit rate under 40%; no E1042 tickets |
| Q7 | MySQL page says 8.0 stable; 5.7 wording corrected | No "is 8.0 supported" rating/ticket; "mysql 8 support" click rate above 50% |
| Q8 | SQLite page states what beta means for production | No beta ticket; exit rate below 50% |
| Q9 | Rollback page notes partial indexes are dropped since rc1 (#505) | No "left an index" rating/ticket |
| Q10 | Lock risk page has number thresholds and next steps | No lock-risk tickets in 30 days; "lock risk" click rate above 50%; exit rate under 40% |
| Q11 | `lattice shadow run` is in the CLI reference and on the shadow copy page | "shadow run" click rate above 50%; no shadow-run tickets |
| Q12 | CLI reference and a note say `dry-run` is deprecated, use `plan` (removal in 1.2) | "dry run" zero_results 0 |
| Q13 | Approvals page says approvers are notified by email and Slack | No notification rating/ticket; "approver notification" zero_results 0 |
| Q14 | Audit log page documents CSV/JSON export and SOC 2 use | "audit log export" and "soc 2 audit log" zero_results 0; no ticket like 9 |
| Q15 | Upgrade guide 0.9 to 1.0 covers `lattice config migrate`, the `--driver` removal and env vars; linked from changelog | "upgrade 0.9 to 1.0" zero_results 0; changelog exit under 50%; no ticket like 15 |
| Q16 | Flyway baseline guide linked from migrating and faq | "flyway migrate" zero_results 0; "baseline existing database" click rate above 50% |
| Q17 | One page owns `DATABASE_URL`; others link to it; old variables noted as removed | No "three pages say different things" ticket |
| Q18 | Cause of the 44% exit found and written up (action then follows) | A note naming the cause; exit rate lower on next export |

## Deliberately not fixed (review 2027-01-20)
- **Q4 GitHub Actions page**: lowest priority score (2.00) with no launch tie. It is scheduled for review, not abandoned.
- **Windows install instructions**: only first-run participant p4 (`signals/first-run-timings.csv`); no ratings, tickets or search signal and no page views to estimate reach. Re-check when more data exists.
- **Cloud API auth and Python SDK pages** (AI questions 19, 20): written by the team, with no ticket, rating or search signal. `signals/ai-questions.md` says Q11-20 are not from real users.
- **Shadow copy permissions and data copy** (tickets 101, 102, 107, 112): the 2026-10-05 rewrite targeted them and no new ones appeared. Rating is "up". Leave as is.
- **/docs/init, /docs/install, /docs/concepts/shadow-copy page edits**: exit rates 31%, 12% and 35% are below the bar and have no other signals.
- **Support-cost and funnel files**: used as context only. Cost per ticket (14 USD, a team estimate) is not in the formula.
- **Signals recorded but not counted in signal count**: github issues, first-run timings, product events, AI questions. They corroborate Q1-Q4, Q6, Q7 and Q13 but are not one of the four signal types in the formula.

## Assumptions
- Capacity is 12 h/week writing and 4 h/week engineering review, from `signals/team.md`.
- Launch is `v1.0.0-rc1` in `release/commits.md`; 1.0 ships in six weeks, so 3 weeks are planned and the rest is reserved.
- Effort hours are my estimates. Review hours are not in the formula.
- Reach mixes page views and search counts, as the skill says; missing-topic items are understated against page views.
- Search counts as a signal when zero results or click rate under 30%.
- Tickets from the previous 90 days count for Q10 only because the current 30-day sample has none for lock risk. All current tickets (18) are assigned: 1,7 Q1; 11 Q2; 8 Q3; 2,16 Q4; 4 Q5; 5,17 Q6; 3,18 Q7; 14 Q8; 10 Q9; 13 Q13; 9 Q14; 15 Q15; 6 Q16; 12 Q17.
