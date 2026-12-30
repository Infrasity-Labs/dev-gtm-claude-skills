# Example run: Rival Mentions

A recorded run of `/reddit-rival-mentions` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are Lattice (fictional open-source migration CLI, see product-brief.md). Before 1.0 we want to know what Reddit really says about two of our rivals, Flyway and Atlas, so our docs and replies are fair and accurate. Run the rival mentions research and give me the brief. Default window (12 months, weighted to the last 3). Liquibase and Alembic are out of scope for this run (time); say so.

## The result

# Rival mentions brief: Flyway and Atlas (date: 2026-12-29)

Company context: Lattice is a FICTIONAL product; every statement about Lattice below is "based on sample data" (product-brief.md) and was not run. Everything about Flyway, Atlas and Reddit comes from pages opened during this run (URLs given). Rivals in scope: Flyway, Atlas. Skipped for time: Liquibase, Alembic.

## 1. Search log

| # | Query | Where | URL | Result |
|---|-------|-------|-----|--------|
| 1 | flyway | r/PostgreSQL, all time, relevance | https://www.reddit.com/r/PostgreSQL/search/?q=flyway&restrict_sr=1&sort=relevance&t=all | 7 threads listed, 2 used |
| 2 | flyway liquibase | r/devops | https://www.reddit.com/r/devops/search/?q=flyway%20liquibase&restrict_sr=1&sort=relevance&t=all | 7 listed, 5 used |
| 3 | flyway | r/java | https://www.reddit.com/r/java/search/?q=flyway&restrict_sr=1&sort=relevance&t=all | 7 listed, 3 used |
| 4 | flyway alternative | r/Database | https://www.reddit.com/r/Database/search/?q=flyway%20alternative&restrict_sr=1&sort=relevance&t=all | 1 thread used |
| 5 | atlas migrations | r/golang | https://www.reddit.com/r/golang/search/?q=atlas%20migrations&restrict_sr=1&sort=relevance&t=all | 7 listed, 6 used |
| 6 | atlas schema migration | r/dataengineering | https://www.reddit.com/r/dataengineering/search/?q=atlas%20schema%20migration&restrict_sr=1&sort=relevance&t=all | 3 used (one is Flyway only) |
| 7 | atlas vs goose | r/golang | https://www.reddit.com/r/golang/search/?q=atlas%20vs%20goose&restrict_sr=1&sort=relevance&t=all | 1 used |
| 8 | atlas ariga migrations | r/devops | https://www.reddit.com/r/devops/search/?q=atlas%20ariga%20migrations&restrict_sr=1&sort=relevance&t=all | 1 used |
| 9 | flyway vs liquibase | site-wide | https://www.reddit.com/search/?q=flyway%20vs%20liquibase&sort=relevance&t=year | fuzzy, mostly unrelated, none used |
| 10 | year-limited subreddit searches (flyway, atlas, migration tool) | 8 subreddits | same URL pattern with t=year | returned nothing, so in-window coverage is thin (see 2) |

Not verified or not run: `site:reddit.com` web searches (the search tools reported reddit.com not accessible or returned no results); Reddit JSON and RSS endpoints (HTTP 429 and 403); old.reddit.com (login wall). The query forms "<rival> migrate away" and "<rival> love" were not run site-wide; subreddit searches stood in for them.

## 2. Threads opened (all opened and read; date = page timestamp)

Window is 12 months back from 2026-12-29. Only 3 of 23 threads are inside it, so most evidence is outside the window and labelled so. This limits how current the findings are.

Flyway (12 threads; in window: 1)
1. 2020-08-26 r/PostgreSQL https://www.reddit.com/r/PostgreSQL/comments/igq1m8/if_you_have_used_flyway_and_sqitch_can_you_share/ (outside window)
2. 2022-04-17 r/PostgreSQL https://www.reddit.com/r/PostgreSQL/comments/u5qkbr/what_migrationversioning_tool_do_you_use/ (outside)
3. 2025-09-20 r/devops https://www.reddit.com/r/devops/comments/1nlw9ug/bytebase_vs_flyway_liquibase/ (outside)
4. 2022-07-18 r/devops https://www.reddit.com/r/devops/comments/w20zms/experience_with_liquibase_and_similar_software/ (outside; Liquibase-heavy, Flyway mentioned)
5. 2025-03-04 r/devops https://www.reddit.com/r/devops/comments/1j3mdfd/what_are_your_build_and_deploy_pipelines_like_for/ (outside)
6. 2024-07-09 r/devops https://www.reddit.com/r/devops/comments/1dyygv3/flyway_for_database_migration/ (outside)
7. 2025-10-20 r/devops https://www.reddit.com/r/devops/comments/1oboc5w/flyway_help_with_deploying_specific_use_case/ (outside)
8. 2024-03-07 r/java https://www.reddit.com/r/java/comments/1b8pykc/flyway_in_2024/ (outside)
9. 2023-07-28 r/java https://www.reddit.com/r/java/comments/15ca0hn/flyway_became_closed_source/ (outside)
10. 2020-04-24 r/java https://www.reddit.com/r/java/comments/g7fge5/i_wrote_about_flyway_and_liquibase_for_database/ (outside)
11. 2026-04-22 r/Database https://www.reddit.com/r/Database/comments/1sst1ha/whats_your_favorite_system_for_managing_database/ (IN WINDOW; only the first part of the comment tree was read)
12. 2020-02-03 r/dataengineering https://www.reddit.com/r/dataengineering/comments/ey8ny6/database_versioning_and_schema_migration_tools/ (outside)

Atlas (11 threads; in window: 2)
1. 2025-03-28 r/golang https://www.reddit.com/r/golang/comments/1jlq2ch/anyone_using_atlas_to_manage_migrations_for_large/ (outside)
2. 2023-11-16 r/golang https://www.reddit.com/r/golang/comments/17whnvc/which_database_migration_tool_atlas_dbmate_goose/ (outside; a maintainer replies)
3. 2024-04-01 r/golang https://www.reddit.com/r/golang/comments/1btda6q/the_myth_of_down_migrations_introducing_atlas/ (outside; post by an Atlas team member, vendor content)
4. 2022-12-26 r/golang https://www.reddit.com/r/golang/comments/zvv54h/declarative_schema_migrations_with_atlas_an/ (outside; vendor post, user comments used)
5. 2022-05-10 r/golang https://www.reddit.com/r/golang/comments/umhvhf/safe_migrations_with_atlas_and_ent/ (outside; post by a project-side author, affiliation not stated in the post, treat as vendor-side)
6. 2023-01-25 r/golang https://www.reddit.com/r/golang/comments/10kxhh3/detecting_and_preventing_migration_conflicts_with/ (outside; vendor video post)
7. 2026-06-03 r/dataengineering https://www.reddit.com/r/dataengineering/comments/1tvojdk/db_migration_tooling/ (IN WINDOW)
8. 2023-07-19 r/dataengineering https://www.reddit.com/r/dataengineering/comments/153w8gb/bridging_the_gap_between_iac_and_schema/ (outside; vendor blog post)
9. 2023-01-11 r/golang https://www.reddit.com/r/golang/comments/1096y3k/declarative_migrations_for_sqlc_atlas_opensource/ (outside; link post, little opinion)
10. 2026-10-08 r/devops https://www.reddit.com/r/devops/comments/1x0jfvy/what_makes_you_trust_your_database_migration/ (IN WINDOW; started by the author of Ptah, a competing tool, who discloses it)
11. 2024-02-07 r/golang https://www.reddit.com/r/golang/comments/1al0mua/alembic_for_golang_atlas_is_great_but_atlas_and/ (outside)

Vendor-affiliated commenters inside Flyway threads: the same Bytebase author appears in threads 2, 5 and 8 and discloses it each time; Bytebase is a third tool and those comments are excluded from user evidence. Atlas threads 3, 4, 5, 6 and 8 are started by the Atlas side (links to atlasgo.io, or a poster who says in thread 2 he is a maintainer; thread 5 affiliation is inferred); only their user replies count as evidence.

## 3. Official pages opened for verification

- Flyway feature summary (Redgate docs, page last updated 15 December 2026): https://documentation.red-gate.com/fd/feature-summary-165740620.html
- Flyway Community product page: https://www.red-gate.com/products/flyway/community/
- Atlas pricing page: https://atlasgo.io/pricing
- Atlas GitHub README (Contributing section): https://github.com/ariga/atlas
Not opened: Flyway pricing page, Atlas /features database matrix, Atlas docs on SQLite FTS5. Claims that depend on them are "unverified".

## 4. Evidence table: Flyway

Counts are threads (of 12) in which a user commenter raised the theme. Small sample: these are counts of opinions in a few threads, not market shares.

| Theme | Threads | Representative quote (under 25 words) | URL | Verification |
|-------|---------|--------------------------------------|-----|--------------|
| Licence and paid features (open core) | 4 (1, 3, 8, 9) | "Flyway is very popular but some of its features are only available in its commercial version." | https://www.reddit.com/r/PostgreSQL/comments/igq1m8/if_you_have_used_flyway_and_sqitch_can_you_share/ | confirmed: feature summary shows Community lacks undo migrations, dry run script, drift detection |
| Motive claim: features "deliberately patched out" | 1 (9) | "There is an open source edition (Apache 2.0) where critical feature (e.g. dry-run, rollback) were deliberately patched out" | https://www.reddit.com/r/java/comments/15ca0hn/flyway_became_closed_source/ | feature gap confirmed (same page), motive and the squashed-history claim unverified |
| Rollback and undo is paid | 3 (3, 8, 9) | "Rollback, for one. Paid version of flyway will let you rollback schema changes automatically." | https://www.reddit.com/r/java/comments/1b8pykc/flyway_in_2024/ | confirmed in part: Undo is Teams and Enterprise; generating undo scripts is Enterprise only (feature summary). "Automatically" is only true for generated scripts on Enterprise |
| Community edition is enough (counter view) | 2 (8, 9) | "We use the community edition in all our applications and don't miss a feature (yet)." | https://www.reddit.com/r/java/comments/1b8pykc/flyway_in_2024/ | unverified (opinion), not verifiable |
| Version number collisions in teams | 2 (1, 10) | "I hate sequential single-change sql files in Flyway that is nightmare for team work" | https://www.reddit.com/r/java/comments/g7fge5/i_wrote_about_flyway_and_liquibase_for_database/ | unverified (docs not checked); thread is from 2020 so may be outdated |
| Simplicity and "just works" (praise) | 7 (7, 12, 3, 5, 8, 9, 1) | "i prefer the simplicity and less bloated nature of Flyway" | https://www.reddit.com/r/devops/comments/1oboc5w/flyway_help_with_deploying_specific_use_case/ | unverified (opinion); vendor page confirms it markets plain SQL migrations and 60+ databases (Community page) |
| Cost and price opacity | 2 (3, 1) | "I had a hard time and failed convincing my manager to buy a license for our team." | https://www.reddit.com/r/PostgreSQL/comments/igq1m8/if_you_have_used_flyway_and_sqitch_can_you_share/ | unverified: Flyway pricing page not opened. The docs feature summary still shows a Teams column; the Community page only upsells Enterprise |
| Switching to another tool | 1 (2) | "sqitch gets my vote over flyway, liquibase." | https://www.reddit.com/r/PostgreSQL/comments/u5qkbr/what_migrationversioning_tool_do_you_use/ | unverified (opinion) |
| Fit for non-SQL steps | 1 (11) | "I’d look at Flyway or Liquibase" (for migrations that must call external code) | https://www.reddit.com/r/Database/comments/1sst1ha/whats_your_favorite_system_for_managing_database/ | confirmed: Community page lists Java, shell and Python script migrations |

## 5. Evidence table: Atlas

Counts are threads (of 11) with a user (non-vendor) comment on the theme.

| Theme | Threads | Representative quote | URL | Verification |
|-------|---------|----------------------|-----|--------------|
| Paid tiers and login wall | 3 (2, 7, 10) | "Your tool's login-only wall limits its potential, so I went back to using sql-migrate as usual" | https://www.reddit.com/r/golang/comments/17whnvc/which_database_migration_tool_atlas_dbmate_goose/ | confirmed in part: pricing page shows free Starter (MySQL, MariaDB, PostgreSQL, SQLite only), Pro 9 USD per developer per month, Pro "All" engines; trial via sign-up. Thread is 2023, so the tiers may have changed since |
| SQL Server needs the paid plan | 1 (7) | "we’re a sql server team, and you have to pay for that in atlas" | https://www.reddit.com/r/dataengineering/comments/1tvojdk/db_migration_tooling/ | confirmed in part: Starter engine list on the pricing page excludes SQL Server; the per-engine matrix was not opened |
| Paid but affordable | 1 (7) | "yes it's a paid tool, but it's affordable IMO." | https://www.reddit.com/r/dataengineering/comments/1tvojdk/db_migration_tooling/ | price confirmed (9 USD per developer per month plus usage-based pricing for CI/CD pipelines and databases); "affordable" is opinion |
| Community PRs closed | 1 (10) | "they closed PRs for the community (only collaborators can submit a PR)" | https://www.reddit.com/r/devops/comments/1x0jfvy/what_makes_you_trust_your_database_migration/ | confirmed: repo README says it does not accept public pull requests. Source of the claim is a competitor's author, so quote it only with the README link |
| Strong praise from long-term users | 3 (4, 7, 11) | "Could not recommend Atlas more highly. Been using it in production for 2 years, 20+ developers" | https://www.reddit.com/r/golang/comments/zvv54h/declarative_schema_migrations_with_atlas_an/ | unverified (opinion), not verifiable |
| Distrust of declarative changes on big databases | 2 (5, 4) | "I wouldn't trust them for production though especially on huge databases" | https://www.reddit.com/r/golang/comments/umhvhf/safe_migrations_with_atlas_and_ent/ | unverified (opinion); the vendor reply in the thread says SQL files can be generated, not checked against docs |
| Declarative idea is not new | 1 (4) | "State-based/declarative database schema management tools are not new." | https://www.reddit.com/r/golang/comments/zvv54h/declarative_schema_migrations_with_atlas_an/ | unverified (opinion) |
| Down migrations are not useful | 1 (3) | "down migration is rarely useful in a real world scenario" | https://www.reddit.com/r/golang/comments/1btda6q/the_myth_of_down_migrations_introducing_atlas/ | unverified (opinion), in a vendor-started thread |
| Missing database feature | 1 (2) | "lack of fts5 support for sqlite is very disappointing" | https://www.reddit.com/r/golang/comments/17whnvc/which_database_migration_tool_atlas_dbmate_goose/ | unverified (Atlas docs not opened) |
| Unclear how it fits a plain-SQL workflow | 1 (1) | "atlas just helps you generate the sql migration files more easily" | https://www.reddit.com/r/golang/comments/1jlq2ch/anyone_using_atlas_to_manage_migrations_for_large/ | unverified, answer given by a user |

## 6. Honest openings for Lattice (based on sample data, not run)

- Flyway users complain that undo and dry run are paid. Lattice core is Apache-2.0 and plans, runs in a shadow copy and rolls back automatically (product brief). Say this only after the team confirms the features work in the open source core.
- Atlas threads show unease about login and paid walls. Lattice core has no login requirement (brief), but Lattice Cloud is 40 USD per seat per month, so do not frame this as "cheaper".
- Several users want to see what a migration will do before it runs. Lattice's lock-risk and duration estimate targets that (brief).

## 7. Where the rivals are better (all from pages opened)

- Flyway supports "60+ database platforms" and has been in development since 2010 (Community page); Lattice supports 2, plus SQLite in beta (brief).
- Flyway can run Java, shell and Python script migrations (Community page); the brief does not say Lattice can.
- Atlas ships "50+ safety analyzers", including table locks and table rewrites, so lock detection is not unique to Lattice (README), plus 16 ORM loaders and a long database list (README).
- Atlas Pro lists at 9 USD per developer per month plus usage-based charges (pricing page) versus Lattice Cloud at 40 USD per seat (brief, sample). Usage charges make this not a like-for-like comparison.
- Long-term Atlas users report production use with 20+ developers (thread above, opinion).

## 8. Usage rules

1. Mention a rival only when a user asks for a comparison. Never inject Lattice into threads that praise a rival.
2. Share only facts labelled "confirmed" above, with the official page link. Do not repeat the Flyway "deliberately patched out" or "hidden history" claims, or the FTS5 claim.
3. Disclose affiliation in every reply ("I work on Lattice").
4. No attacks, sarcasm or screenshots of individuals. Do not quote users by name or open profiles.
5. Old threads (2020 to 2023) describe older versions; check current docs before citing.
6. Vendor-started threads are marketing, not user evidence.

## 9. Three content ideas from the evidence

1. A fair "Lattice vs Flyway" page with the Flyway Community, Teams and Enterprise table linked to Redgate's own page, stating where Flyway is ahead (databases, years in market).
2. A "What is free in Lattice" page that answers the pricing confusion (the sample mention M5 asks the same thing): CLI free under Apache-2.0, Cloud priced per seat.
3. A "Lock risk and rollback, explained" docs page with a worked shadow-run example, and a section "How Atlas lints for locks", written fairly.

## 10. Limits

Sample is small (23 threads), mostly older than the window, collected through subreddit search only. Counts show how many sampled threads raised a theme; they do not measure community opinion.
