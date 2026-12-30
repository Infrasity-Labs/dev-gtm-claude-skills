# Example run: Post Ideas

A recorded run of `/reddit-post-ideas` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We have been answering questions in r/PostgreSQL for a while and met the gates. What original posts could we write there that add value on their own? Give us ideas from what the community already rewards and from what we really know.

## The result

# Post ideas for r/PostgreSQL (2026-12-29)

Team assets are FICTIONAL (listed in the input). Community patterns come from real pages opened 2026-12-29: https://www.reddit.com/r/PostgreSQL/top/?t=year (25 posts read) and the month listing. Rules verdict not verified (sidebar shows only "Be nice" and "Be helpful"), so every idea defaults to NO product link and to a "Commercial" flair check with the mods.

## Pattern summary (25 top-of-year posts; scores are as displayed logged out and are weak evidence, so comment counts matter)
- Titles: 7 of 25 contain a number; 9 of 25 are questions or start with how, what, why, where, is, can or should; median length 53 characters.
- Flairs: How-To 11, Help Me! 5, Projects 4, Commercial 3, Tools 2.
- Winners by engagement: question threads with a decision in the title ("Storing generated PDFs in Postgres vs object storage: where do you draw the line?", 66 comments), "Looking for a simple managed Postgres service" (67), "What would be the best Postgres backup solution in 2026?" (51), and a specific engineering write-up ("Working around Postgres locks to rebuild 20,000 tables a day without blocking reads", 26 comments).
- Vendor "Commercial" posts scored 28 but drew 1 to 12 comments.
- Posts with a measured setup in the title or body ("PostgreSQL 19 on a 256 MiB VM", 14 comments) get discussion.
Posts opened as thread pages (12 of the 25 listing rows; URL, flair, score, comments, format):
1. https://www.reddit.com/r/PostgreSQL/comments/1y6s921/storing_generated_pdfs_in_postgres_vs_object/ Projects, 27, 66, design question
2. https://www.reddit.com/r/PostgreSQL/comments/1v8uvtb/looking_for_a_simple_managed_postgres_service/ Help Me!, 25, 67, recommendation request
3. https://www.reddit.com/r/PostgreSQL/comments/1v69ku3/what_would_be_the_best_postgres_backup_solution/ Help Me!, 28, 51, recommendation request
4. https://www.reddit.com/r/PostgreSQL/comments/1q66f3v/where_to_start_learning_postgresql/ How-To, 25, 32, learning
5. https://www.reddit.com/r/PostgreSQL/comments/1wpvlwd/delete_billion_of_records_while_taking_care_of/ Help Me!, 26, 31, question with versions and sizes
6. https://www.reddit.com/r/PostgreSQL/comments/1yfz0ou/working_around_postgres_locks_to_rebuild_20000/ How-To, 26, 26, specific write-up with a number
7. https://www.reddit.com/r/PostgreSQL/comments/1u8eem7/pgschemaexporter_turn_postgresql_into_gitfriendly/ Tools, 26, 26, tool post
8. https://www.reddit.com/r/PostgreSQL/comments/1sfxklb/the_postgres_book_for_2026/ Help Me!, 25, 20, recommendation request
9. https://www.reddit.com/r/PostgreSQL/comments/1ys7jyn/postgresql_19_on_a_256_mib_vm_how_does_a/ How-To, 26, 14, measured benchmark
10. https://www.reddit.com/r/PostgreSQL/comments/1xrxnff/xata_is_joining_clickhouse/ Commercial, 28, 12, news
11. https://www.reddit.com/r/PostgreSQL/comments/1y9defp/how_to_choose_a_postgres_read_cache_redis/ How-To, 27, 9, comparison guide
12. https://www.reddit.com/r/PostgreSQL/comments/1wbnc8l/is_orioledb_still_active_after_supabase/ Projects, 27, 11, question about a project's status
The other 13 listing rows were read for title, flair and counts only (not opened), so the format is noted for the 12 opened posts. Patterns that win: a concrete number or version, a decision framed as a question, honest trade-offs. What loses: vendor news and promo with 1 to 2 comments.

## Ideas table (16)
Rule risk: Low = no rule shown against it; Medium = needs a mod check (flair, Commercial label); High = likely off-topic or promotional.
| # | Working title | Format | Backing asset | Reader takeaway | Mention policy | Rule risk | Rank |
|---|---|---|---|---|---|---|---|
| 1 | How we add a NOT NULL column to a 200M-row table without a 90-second lock: exact steps and lock modes | How-To | S1 | A tested step sequence and the lock each step takes | none | Low | 1 |
| 2 | Estimate vs actual: timing migrations on a shadow copy before running them | Data post | S2 (numbers pending the real file) | How close an estimate gets and when it fails | none (the method, not the tool) | Medium | 2 |
| 3 | The 90-second lock postmortem: what we changed | Story | S1 | A blameless incident timeline and fixes | none | Low | 3 |
| 4 | Which lock does each ALTER TABLE form take? A table with versions | Guide | A3 (lock knowledge) | Quick lock-mode reference | none | Low | 4 |
| 5 | lock_timeout and retry loops for migrations: a small pattern | How-To | S1 | A retry wrapper idea | none | Low | 5 |
| 6 | Why a restored dump is not a rollback | Lesson | A3 (rollback design) | Rollback means forward-fix or compensation | none | Low | 6 |
| 7 | Migrations that pass on staging and lock production: a checklist | Checklist | S1 | Ten checks before merge | none | Low | 7 |
| 8 | Online index builds and idle transactions: measured on a 10M-row table | Benchmark | A3 test setup (numbers pending) | When an idle session breaks a build | none | Medium | 8 |
| 9 | PostgreSQL first, MySQL second: a rollback decision we regret | Lesson | S3 | Order of support affects design | none | Medium (mentions the product's history) | 9 |
| 10 | Where do you draw the line: running a migration in a transaction or in steps? | Question | S1 | Opens the discussion the sub rewards | none | Low | 10 |
| 11 | What a 25-minute quickstart teaches about migration tooling onboarding | Build log | A1, A4 | Where tool onboarding stalls | none | Medium (reads as product) | 11 |
| 12 | Single static binary for database tooling: trade-offs | Tool teardown | A5 | Pros and cons of Go single binaries | none | Medium | 12 |
| 13 | Testing a migration on a copy: recipes that work at 200M rows | Guide | A3 | Cloning, timing, comparing plans | none; product only as a disclosed footnote if rules allow | Medium | 13 |
| 14 | Funnel numbers of a seed open-source CLI: 5,200 docs visits to 6 paying teams | Data | A2 | A startup funnel | none | High (off-topic for the sub) | 14 |
| 15 | Fixing our unmaintained examples repo | Build log | A4 | Repo maintenance lessons | none | High (low value) | 15 |
| 16 | What 11 design partners ask in week one | Feedback summary | A1, A4 (real answers needed) | Common migration questions | none | High (reads as marketing; needs consent) | 16 |

## Removed or restructured because they only make sense with the product
- "Why shadow runs beat staging tests" and "Lattice vs Flyway benchmark" were dropped: they need the product to make sense, and a competitor comparison has no method or source.
- Idea 13 was restructured into general knowledge with the product as a disclosed footnote only if the rules allow it.

## Top three outlines
**1. NOT NULL on 200M rows without a lock** (asset S1)
- The incident: a Postgres 15 table of 200M rows, a migration that held a lock for 90 seconds, an on-call page (labelled as a story from a design partner, with permission).
- The step sequence: add nullable, backfill in batches, add a CHECK as NOT VALID, validate, set NOT NULL (docs: https://www.postgresql.org/docs/15/sql-altertable.html , opened 2026-12-29).
- The lock each step takes and why lock_timeout matters (https://www.postgresql.org/docs/15/runtime-config-client.html).
- What can still go wrong: long transactions, replicas, ORMs that wrap steps in one transaction.
- Questions for readers: how do you split migrations in Flyway or other runners?
Disclosure line: "Disclosure: I work on Lattice, an open-source (Apache-2.0) migration tool. The tool is not part of this post." Flair: ask the mods whether it needs Commercial.

**2. Estimate vs actual on a shadow copy** (asset S2)
- Method: how the test migrations and the shadow copy were configured (versions, row counts, hardware); needs the real file before writing.
- Results table with units, min, median, worst cases.
- Where the estimate failed and why.
- Limitations: small sample, one hardware setup.
- Invite corrections and ask for others' methods.
Disclosure line: "Disclosure: I work on Lattice; the measurements come from our own test migrations and were not run by a third party."

**3. The 90-second lock postmortem** (asset S1)
- Timeline in UTC with the lock wait visible in the activity view.
- Contributing factors (not a person).
- What was changed: the sequence above, lock_timeout, review checklist.
- What was not fixed.
- A question: what do you check before merging a migration?
Disclosure line: "Disclosure: I work on Lattice, and this incident is why we built a feature for it; the post links to nothing."

## Sources
https://www.reddit.com/r/PostgreSQL/top/?t=year , https://www.reddit.com/r/PostgreSQL/top/?t=month , the 12 post URLs above, https://www.postgresql.org/docs/15/sql-altertable.html , https://www.postgresql.org/docs/15/runtime-config-client.html (all opened 2026-12-29).
