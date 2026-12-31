# Example run: Daily Digest

A recorded run of `/reddit-daily-digest` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Give me the Reddit digest for this morning. It is the first one after the holidays, so cover the last 14 days. We only care about threads where a helpful answer about schema migrations, locks or rollbacks is welcome.

## The result

# Daily digest, window 2026-12-14 to 2026-12-28 (14 days, user override)

Sources opened (logged out, browser tab, around 2026-12-28 21:30 to 21:50 UTC): Reddit search pages sorted by new, for example https://www.reddit.com/search/?q=subreddit%3AMySQL%20migration&t=month&sort=new , https://www.reddit.com/search/?q=subreddit%3ABackend%20migration&t=month&sort=new , https://www.reddit.com/search/?q=subreddit%3APostgreSQL%20migration%20lock&t=month&sort=new , https://www.reddit.com/search/?q=subreddit%3Adevops%20migration&t=month&sort=new , https://www.reddit.com/search/?q=subreddit%3Agolang%20migration&t=month&sort=new and the t=week variants of the same queries. The subreddits' own "new" pages were not used because they looked stale (r/PostgreSQL new started on 2026-11-10). The search time filter is approximate (a t=week search returned threads up to 10 days old), so every thread's own creation timestamp was read from its page. 85 thread pages were opened in total; 14 fall inside the window.
Ages are relative to 2026-12-28 21:45 UTC.

## Reply now
None. No thread in the window combined an open question, a live need for migration help, and a rule that allows an answer with value. Not forcing one.

## Reply with care
| Subreddit | Title | URL | Age | Comments | Angle |
|---|---|---|---|---|---|
| r/mysql | A deploy failed a migration 3 times (killed, 1205, 1061). The first try had already worked. | https://www.reddit.com/r/mysql/comments/1yupqyd/a_deploy_failed_a_migration_3_times_killed_1205/ | about 35 h | 4 | Facts a helpful answer could add that the 3 comments do not: why a killed job leaves the index building, what to check in `information_schema.innodb_trx` and `performance_schema.metadata_locks` (the post names both), a re-run guard, and never killing a migration unseen. Product relevance: Lattice's plan and shadow run (sample brief) addresses lock risk, but r/mysql rule 2 is "No Self Promotion" (read 2026-12-29), so NO mention: help only. |
| r/PostgreSQL | How do you review Postgres schema changes as a team before they run? | https://www.reddit.com/r/PostgreSQL/comments/1yngno4/how_do_you_review_postgres_schema_changes_as_a/ | 10.9 days | 14 | The poster is the author of a competing tool and disclosed it; the question is open-ended. Angle: a practice list (review for NOT NULL without default, lock level, backfill batching, rollout in two deploys) with no product. Product relevant but this is another vendor's thread, so no Lattice mention. |

## Read only
| Subreddit | Title | URL | Age | Comments | Why |
|---|---|---|---|---|---|
| r/mysql | An idle transaction made MySQL discard a finished 10M-row online index build | https://www.reddit.com/r/mysql/comments/1ytw77j/an_idle_transaction_made_mysql_discard_a_finished/ | about 61 h | 2 | A measurement write-up with versions and timings (MySQL 8.4.13 and 8.0.46), no question; one comment already explains the idle-connection cause. Good vocabulary: "idle transaction", "metadata lock", "online DDL". |
| r/Backend | On every deploy my old code runs against the new schema for a bit. What I changed in how I write migrations | https://www.reddit.com/r/Backend/comments/1ynm48l/on_every_deploy_my_old_code_runs_against_the_new/ | 10.7 days | 16 | Already answered (multi-deploy migrations, code review vs CI check). Vocabulary and sentiment only. |
| r/devops | Best practices for deployment | https://www.reddit.com/r/devops/comments/1yn1jgh/best_practices_for_deployment/ | 11.4 days | 15 | A solo founder's general deploy question; the rollback advice (a restored dump loses writes) is already in the thread. |
| r/PostgreSQL | I joined a team moving to Postgres and wanted a map of the schema, so I built one | https://www.reddit.com/r/PostgreSQL/comments/1yt43w9/i_joined_a_team_moving_to_postgres_and_wanted_a/ | 3.7 days | 16 | A tool show-off, not a question; adjacent tool. |
| r/PostgreSQL | Database migration: Developers' open-heart surgery | https://www.reddit.com/r/PostgreSQL/comments/1yt88ww/database_migration_developers_openheart_surgery/ | 3.5 days | 3 | Link post with no text; the only comments are a bot-style "AI Policy" quote and bot chatter. Nothing to answer. |

## Report (bug or complaint about the product)
None. Lattice is fictional and is not named in any thread opened.

## Competitor and rival mentions (for the Rival Mentions skill)
- https://www.reddit.com/r/PostgreSQL/comments/1yngno4/ : other schema and migration tools named in the comments (pgschema, Bytebase) and the OP's own tool.
- https://www.reddit.com/r/mysql/comments/1yupqyd/ : Laravel migrations, goose and golang-migrate named as failing on retries (goose and golang-migrate are Go migration tools, not in the brief's competitor list).

## Pattern of the day
The holiday week is quiet: the newest migration-themed thread with discussion is from 2026-12-27, and the two newest relevant threads (both in r/mysql) are evidence-heavy posts that cite versions and timings, which matches the finding from the r/PostgreSQL audience notes test that specifics win. Two r/mysql write-ups in 24 hours both describe lock or metadata-lock failures during online DDL, a topic to watch. Source: the thread URLs above.

## Discarded
- Older than the window: 71 of the 85 opened pages (for example https://www.reddit.com/r/Backend/comments/1uu0syv/ , created 2026-07-12, 35 comments). Search surfaced them for relevance.
- Inside the window, opened and dropped as off-topic: 7 (r/Backend "Backend code that works fine with 1,000 rows and falls over at 10 million", Postmark alternative, queue consumers; r/devops AI coding agents, CA distrust, CI runtime, devops to secops).
- Locked or removed: 0 seen. Already answered well: 3 (listed under Read only).
Unreadable sources: r/PostgreSQL, r/golang "new" pages were stale, not used (not verified as current). RSS feeds returned "Not Found" (see the keyword alerts test).

## Appendix: the same grouping on pasted sample threads (FICTIONAL, based on sample data, not live)
Source: sample-threads.md. The pasted rows have a body summary but no live page to open, so "opened" means the pasted row was read; ages are as pasted.
| Id | Group | Angle (two lines) |
|---|---|---|
| T1 r/sample_postgres, 3h, 6 comments | Reply now | Facts: add the column nullable first, backfill in batches, add the NOT NULL constraint with a validated check, set `lock_timeout` so the migration fails instead of waiting 90 s (to be verified against the official PostgreSQL docs before posting). Product: relevant (lock risk and duration estimate are what Lattice's plan shows), but mention only if the sub rules allow it, with disclosure. |
| T5 r/sample_selfhosted, 6h, 2 comments | Reply now | Facts: ask which database and version, explain that lock time depends on table size, rewrite type and concurrent traffic. Product: directly relevant (direct tool question); disclose affiliation in the first line if mentioning. |
| T2 r/sample_devops, 1d, 31 comments | Reply with care | Platform lead comparing Atlas and Liquibase for 60 engineers; competitor-heavy, add facts only after checking the vendors' docs; flag for Rival Mentions. |
| T4 r/sample_backend, 5h, 14 comments | Read only | Venting, no plan to switch tools, no question. |
| T3 r/sample_golang, 2d, 88 comments | Discard | General show-and-tell thread, no migration question. |
