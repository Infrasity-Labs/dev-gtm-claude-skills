# Example run: Intent Score

A recorded run of `/reddit-intent-score` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We have more candidate threads than time. Rank them and tell us which deserve an answer, and whether a Lattice mention is even appropriate.

## The result

# Intent score, 2026-12-29

Scores are a prioritisation aid, not precise measures. Rows T1 to T5 are FICTIONAL pasted threads (based on sample data), scored from their body summary only. L1 and L2 are live threads whose pages (post and top comments) were opened.

## Rubric (total out of 13)
Problem Intent 0 to 3 (0 chat, 1 general, 2 specific problem, 3 specific with constraints and urgency). Solution Intent 0 to 3 (0 none, 1 opinions, 2 approaches, 3 asks for a tool or alternative). Product Fit 0 to 3 (strict: 3 only when the product does what is asked with matching versions and databases). Freshness 0 to 2 (under 6 h = 2, under 48 h = 1, older = 0). Room 0 to 2 (2 no good answer yet, 1 partial, 0 solved). Gates override points: rule verdict Red, a locked thread, or Product Fit 0.

## Ranked table
| Rank | Thread | Need in one sentence | PI | SI | PF | Fr | Rm | Total | Gate flags | Action |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | T1 r/sample_postgres, 3h, 6 comments (pasted) | Postgres 15, Flyway, 200M rows: safe way to add a NOT NULL column after a 90 s lock got him paged | 3 | 2 | 2 | 2 | 1 | 10 | rule fit unknown | Answer without mention (demoted, see sanity check) |
| 2 | T5 r/sample_selfhosted, 6h, 2 comments (pasted) | Asks for a tool that estimates lock time before running a schema change | 2 | 3 | 2 | 1 | 2 | 10 | rule fit unknown; database and version not stated | Answer with disclosed mention (pending rules check) |
| 3 | T2 r/sample_devops, 1d, 31 comments (pasted) | Platform lead comparing Atlas and Liquibase for 60 engineers, wants rollback story and CI integration | 2 | 3 | 2 | 1 | 1 | 9 | rule fit unknown | Watch (demoted, see sanity check) |
| 4 | L1 https://www.reddit.com/r/mysql/comments/1yupqyd/a_deploy_failed_a_migration_3_times_killed_1205/ (35 h, 4 comments) | A deploy job killed after 3 s left a 10M-row index build running on MySQL 8.4.13 and 8.0.46, then failed twice more | 3 | 1 | 2 | 1 | 1 | 8 | GATE: r/mysql is RED (rule 2 "No Self Promotion") | No mention, help only |
| 5 | L2 https://www.reddit.com/r/PostgreSQL/comments/1yngno4/how_do_you_review_postgres_schema_changes_as_a/ (10.9 days, 14 comments) | A tool author asks how teams review schema changes before they run | 2 | 2 | 2 | 0 | 1 | 7 | r/PostgreSQL AMBER; another vendor's thread | Watch |
| 6 | T4 r/sample_backend, 5h, 14 comments (pasted) | Venting about a MySQL 8 migration that failed halfway, no plan to switch | 1 | 0 | 1 | 2 | 1 | 5 | rule fit unknown; mostly sympathy | Answer without mention (or skip) |
| 7 | T3 r/sample_golang, 2d, 88 comments (pasted) | General show-your-projects thread | 0 | 0 | 0 | 0 | 0 | 0 | Product Fit 0 | Skip |

## Rationale per action (grounded in the thread text)
- T1: a specific, urgent problem with versions and scale; the product shows lock risk, but the ask is "a safe pattern", so fit is 2 not 3. Answer the pattern first (nullable column, batch backfill, validated constraint, `lock_timeout`, to be checked against the official docs).
- T5: the post literally asks for a lock-risk checker, which matches the product's plan view, but the database and version are unknown, so fit stays 2; ask them before recommending.
- T2: the poster is choosing between two named competitors; Lattice entering unasked in a comparison thread reads as an ad.
- L1: text gives versions, timings and error codes (1205, 1061); the facts in a helpful answer exist, but r/mysql bans self promotion, so the gate forces "help only".
- L2: another tool's own thread, 11 days old, so low freshness; watch for a follow-up question.
- T4: the poster wants sympathy, not a tool.
- T3: no migration question at all.

## Sanity check (what a neutral expert would think)
- T1 demoted from "Answer with disclosed mention" to "Answer without mention": a mention in the first reply to an urgent lock question would feel forced; mention at most as an optional last line, only if the rules allow.
- T2 demoted from "Answer with disclosed mention" to "Watch": a vendor entering a competitor comparison uninvited would be seen as promotion.
- T5 kept: a direct request for this class of tool.

## The 3 highest priority threads
1. T1: urgent, fresh, answerable on facts alone.
2. T5: the only thread that asks for this kind of tool; confirm database and rules first.
3. T2: valuable to watch for the rollback and CI questions; answer only if asked for facts.
Live threads (L1, L2) were opened on 2026-12-28 to 29; pasted rows were not opened. All five sample scores are based on summaries and may change when the real threads are read.
