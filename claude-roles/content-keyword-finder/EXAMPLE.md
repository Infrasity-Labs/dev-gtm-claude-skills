# Example run: Keyword Finder

A recorded run of `/content-keyword-finder` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are launching Lattice 1.0 in six weeks and our blog has 14 posts but no real keyword plan. Find what developers actually search for around database schema migrations, with evidence, and tell me which page to write first. We have a Search Console export for the 7 pages that already get traffic. No paid keyword tool.

## The result

# Keyword finder: Lattice (FICTIONAL product, based on sample data)

Intended path: `topic-research/keyword-finder-2026-12-29.md`. Run date 2026-12-29.

## Assumptions

- Product input is `product-brief.md`, a FICTIONAL brief for "Lattice" (Go CLI for safe PostgreSQL and MySQL migrations, SQLite beta, shadow run in 1.0). Lattice does not exist; competitor facts below come only from pages opened in this run.
- Market and language: English, global (not specified by the user).
- Seeds from the team: zero downtime postgres migration, migration rollback, flyway alternative, sqlite migrations in go, mysql online schema change. Seeds I added from the brief: category noun (schema migration tool), the job (test and preview a migration), the stack (Go, PostgreSQL, MySQL, SQLite), and each competitor (Flyway, Liquibase, Atlas, Alembic).
- Google's own results page could not be fetched here (the fetch returned only a "trouble accessing Google Search" notice). I used the web search tool's result lists instead. Rank order is that tool's order, not Google's. Autocomplete, People Also Ask and related searches: not seen.
- "Opened" in this report means the page or its extract was fetched with the web search tool, the page reader or a public no-login API in this run. No logins were used.
- Volume: the only volume-like data is the FICTIONAL Search Console export `search-console-export.csv` (7 queries, two 90-day periods). It is shown as given for matching rows. Every other row says "not available".
- Titles quoted from Stack Overflow, GitHub and Hacker News are verbatim except that dashes in titles are written as hyphens.

## Method and sources opened

Search result lists (web search tool) for: postgres zero downtime migration; flyway vs liquibase; database migration rollback best practices; alembic autogenerate pitfalls; atlas vs flyway schema migration declarative; test database migrations in CI shadow database dry run; postgres alter table lock risk add column not null default large table; mysql online schema change gh-ost vs pt-online-schema-change; golang database migration tool golang-migrate goose comparison; sqlite migrations go; postgres CREATE INDEX CONCURRENTLY failed invalid index migration; database schema migration tool comparison open source; database migration tool single binary postgres mysql sqlite alternative to flyway.

Pages and APIs opened (every evidence URL in the table is in this list):

Search-result pages and extracts
- https://codzen.com/blog/zero-downtime-database-migrations-a-practical-postgresql-guide
- https://encore.dev/articles/zero-downtime-migration
- https://wowsql.com/blog/postgres-schema-migrations-zero-downtime
- https://ramansaini.in/blog/zero-downtime-postgres-migrations
- https://aidtoolstack.com/how-it-works/zero-downtime-migrations
- https://ferdousazad.com/blog/postgres-zero-downtime-migrations
- http://coroot.com/sre-lab/postgres-alter-table-lock
- https://schemity.com/blog/postgres-add-not-null-column-large-table
- https://www.postgresql.org/docs/current/sql-altertable.html
- https://dev.to/code_with_kyryl/create-index-is-a-write-outage-in-disguise-4abo
- https://postgres.ai/blog/20260106-invalid-index-overhead
- https://atlasgo.io/guides/flyway-vs-liquibase
- https://atlasgo.io/compare/flyway-vs-atlas
- https://www.atlasgo.io/guides/atlas-vs-flyway
- https://encore.dev/articles/database-migration-tools
- https://zairalabs.ai/guide/guides/open-source-db-migration/
- https://www.bigiron.cc/guides/flyway-vs-liquibase-vs-atlas-database-schema-migration-tools
- https://schemadrawer.com/blog/alembic-autogenerate-pitfalls
- https://alembic.sqlalchemy.org/en/latest/autogenerate.html
- https://github.com/sqlalchemy/alembic/discussions/1856
- https://documentation.red-gate.com/flyway/deploying-database-changes-using-flyway/implementing-a-roll-back-strategy
- https://atlasgo.io/guides/flyway-undo-alternative
- https://encore.dev/articles/test-database-migrations
- https://www.warpbuild.com/solutions/database-migrations-github-actions
- https://postgres.ai/docs/db-migration-checker
- https://www.bytebase.com/blog/gh-ost-vs-pt-online-schema-change
- https://www.vincentschmalbach.com/choose-between-gh-ost-and-pt-online-schema-change-for-a-large-mysql-table
- https://clis.dev/compare/golang-migrate-vs-goose
- https://schemadrawer.com/blog/go-migration-tools-compared
- https://gopherforge.app/news/go-sqlite-schema-migrations-alter-table-rebuild
- https://dev.to/ouma_ouma/mastering-database-migrations-in-go-with-golang-migrate-and-sqlite-3jhb
- https://www.zero-downtime-schema.com/database-migration-fundamentals-tool-selection/migration-tool-comparison/choosing-a-migration-tool-for-go-services
- https://www.liquibase.com/blog
- https://cloudguys.io/blog/postgresql-migration-checklist-cutover-validation-rollback
- search-console-export.csv and analytics-export.csv (FICTIONAL, read as files)
- https://atlasgo.io/blog
- https://atlasgo.io/guides

Q and A, repos and forums
- Stack Exchange API: https://api.stackexchange.com/2.3/search/advanced?order=desc&sort=votes&q=zero%20downtime%20migration%20postgres&site=stackoverflow&pagesize=20 (also the queries "lock table migration add column postgres" and tag listings for alembic, flyway, liquibase, database-migration)
- https://stackoverflow.com/questions/49250796/will-adding-a-default-value-to-an-existing-column-or-renaming-a-column-lock-post
- https://stackoverflow.com/questions/61374034/anyway-in-gorm-to-preview-the-schema-ddl-that-will-run-during-migration-before-r
- https://stackoverflow.com/questions/79928834 (title seen via API)
- GitHub search API for issues in flyway/flyway, ariga/atlas, github/gh-ost, pressly/goose, sqlalchemy/alembic, liquibase/liquibase
- https://github.com/flyway/flyway/issues/4278
- https://github.com/ariga/atlas/issues/3732 (page opened)
- https://github.com/github/gh-ost/issues/1622
- https://github.com/pressly/goose/issues/1116
- https://github.com/sqlalchemy/alembic/issues/1837
- Hacker News search API: https://hn.algolia.com/api/v1/search?query=postgres+migration+lock&tags=story (and queries "database migration", "alembic", "flyway")
- https://news.ycombinator.com/item?id=51086835
- https://news.ycombinator.com/item?id=50678252
- https://news.ycombinator.com/item?id=48371215

Blocked or unusable: Google results page (no content returned), Reddit (HTTP 403 on its JSON search; a site: search returned nothing), so no Reddit rows.

Source types used: (1) search results (blogs, vendor guides, official docs), (2) Q and A (Stack Overflow), (3) repos (GitHub issues on Flyway, Atlas, gh-ost, goose, Alembic), (4) forums (Hacker News).

## Keyword table

Columns: intent = learn, fix, compare, choose, buy. Volume column = clicks prev 90d > last 90d, impressions prev > last, average position prev > last, from the FICTIONAL export only. "n/a" = not available.

| # | Keyword | Intent | Evidence (URL, what I saw) | SERP difficulty guess | Page to publish | Volume (sample export) | Priority and reason |
|---|---|---|---|---|---|---|---|
| 1 | postgres zero downtime migration | learn | https://codzen.com/blog/zero-downtime-database-migrations-a-practical-postgresql-guide : first of 8 results, all 2026 tutorials from small vendors and blogs, no official docs in the top 8 | medium: crowded and fresh, but all non-official | refresh of existing tutorial | clicks 640 > 410, impr 18,200 > 17,900, pos 4.1 > 6.8 | high: biggest traffic page is sliding, refresh is cheaper than new |
| 2 | expand and contract migration pattern | learn | https://encore.dev/articles/zero-downtime-migration : article titled "Zero-Downtime Database Migration: Expand-Contract Pattern (2026)" with a phase table | medium | explainer | n/a | medium: supports #1 as a spoke |
| 3 | postgres lock_timeout migration | fix | https://ramansaini.in/blog/zero-downtime-postgres-migrations : shows `canceling statement due to lock timeout` and a checklist with 1 to 3 second lock_timeout | weak: single-author blog | troubleshooting | n/a | high: lock risk is the product's core job |
| 4 | postgres alter table lock | fix | http://coroot.com/sre-lab/postgres-alter-table-lock : "Postgres ALTER TABLE lock: why a fast migration blocks every read"; also official docs https://www.postgresql.org/docs/current/sql-altertable.html in the same result set | medium: official docs plus SRE vendor page | troubleshooting | n/a | high: matches shadow run lock report |
| 5 | add not null column to large table postgres | fix | https://schemity.com/blog/postgres-add-not-null-column-large-table : a table of migration choices by row value with time on 5M rows | weak to medium: vendor blogs only | tutorial | n/a | high: concrete task with a clear failure mode |
| 6 | postgres add column with default lock | learn | https://stackoverflow.com/questions/49250796/will-adding-a-default-value-to-an-existing-column-or-renaming-a-column-lock-post : title "Will adding a default value to an existing column or renaming a column lock Postgres tables?" (2018-03-13); official ALTER TABLE page notes non-volatile defaults | strong: official docs plus a long-lived SO answer | reference | n/a | low: SO and docs own it |
| 7 | create index concurrently postgres | learn | https://dev.to/code_with_kyryl/create-index-is-a-write-outage-in-disguise-4abo : "CREATE INDEX Is a Write Outage in Disguise"; https://wowsql.com/blog/postgres-schema-migrations-zero-downtime has a decision table row for it | medium | tutorial | n/a | medium |
| 8 | create index concurrently invalid index | fix | https://postgres.ai/blog/20260106-invalid-index-overhead : "The hidden cost of invalid indexes in Postgres"; extract says a failed concurrent build can leave an invalid index that is still updated on every write | weak to medium | troubleshooting | n/a | high: specific error recovery, shadow run could catch it |
| 9 | create index concurrently inside transaction migration | fix | https://dev.to/code_with_kyryl/create-index-is-a-write-outage-in-disguise-4abo : extract says most migration frameworks wrap each migration in a transaction and CONCURRENTLY errors inside one | weak | troubleshooting | n/a | medium: tool-specific angle for Lattice |
| 10 | rename column zero downtime postgres | learn | https://aidtoolstack.com/how-it-works/zero-downtime-migrations : "same rename in small steps, with both versions running" | weak | tutorial | n/a | medium |
| 11 | backfill large table postgres batches | learn | https://ferdousazad.com/blog/postgres-zero-downtime-migrations : "PostgreSQL zero-downtime migrations with resumable backfills" | weak | tutorial | n/a | medium |
| 12 | flyway vs liquibase | compare | https://atlasgo.io/guides/flyway-vs-liquibase : a competitor (Atlas) owns a neutral comparison; 8 results seen, from Atlas, Liquibase and third-party sites | strong: vendors (Atlas, Liquibase) and many 2026 pages | comparison (refresh) | clicks 520 > 260, impr 14,000 > 13,100, pos 3.9 > 7.4 | medium: traffic halved; attribution sample shows its 2 signups were both paid (sample) |
| 13 | flyway alternative | choose | https://atlasgo.io/compare/flyway-vs-atlas : "Flyway vs Atlas: Compare and Switch" | strong: vendor landing page | comparison | n/a | high: buyers searching to switch |
| 14 | liquibase alternative | choose | https://atlasgo.io/guides : guides index lists "Atlas vs Liquibase: Why teams move away from Liquibase" | strong: vendor-owned | comparison | n/a | medium |
| 15 | atlas vs flyway | compare | https://www.atlasgo.io/guides/atlas-vs-flyway : vendor page titled "Atlas as a Flyway Alternative: Why Teams Switch" | strong: owned by one side | comparison | n/a | medium: write "Lattice vs Atlas" instead |
| 16 | best database migration tools | choose | https://encore.dev/articles/database-migration-tools : "Best Database Migration Tools (2026): Flyway, Liquibase, Atlas, goose, Prisma" (citation extract) | strong: listicles | listicle-style comparison | n/a | low: listicles dominate |
| 17 | open source database migration tool single binary | choose | https://www.bigiron.cc/guides/flyway-vs-liquibase-vs-atlas-database-schema-migration-tools : extract says Atlas is a "single binary"; https://zairalabs.ai/guide/guides/open-source-db-migration/ lists dbmate and goose | medium | comparison | n/a | medium: Lattice is a single Go binary |
| 18 | alembic autogenerate | fix | https://schemadrawer.com/blog/alembic-autogenerate-pitfalls ranked first; official page https://alembic.sqlalchemy.org/en/latest/autogenerate.html is in the docs index | medium: official docs plus blogs | troubleshooting | clicks 380 > 390, impr 9,100 > 9,300, pos 5.2 > 5.0 | low: Lattice does not integrate with Alembic (brief) |
| 19 | alembic autogenerate not detecting changes | fix | https://github.com/sqlalchemy/alembic/discussions/1856 "Auto-generated migrations behavior"; https://github.com/sqlalchemy/alembic/issues/1837 "Autogenerate produces no migration when a Computed column expression changes (PostgreSQL)" (2026-07-24) | medium | troubleshooting | n/a | low: same fit issue |
| 20 | alembic multiple heads | fix | https://news.ycombinator.com/item?id=48371215 : "Fixing Alembic's Multiple Heads Problem with Git" (2026-06-02) | weak | troubleshooting | n/a | low: Python-only |
| 21 | alembic autogenerate in ci cd | choose | https://stackoverflow.com/questions/79928834 : "Is it safe to auto-generate Alembic migrations in CI/CD pipeline for a shared database?" (2026-04-20) | weak: question forum | explainer | n/a | medium: fits the "run it safely in CI" story |
| 22 | database migration rollback | learn | https://documentation.red-gate.com/flyway/deploying-database-changes-using-flyway/implementing-a-roll-back-strategy : official Flyway doc, page last updated 18 August 2026, says undo scripts are no substitute for backup and restore | strong: official docs plus cloud-provider pages | explainer (refresh) | clicks 300 > 120, impr 8,800 > 7,000, pos 5.5 > 11.2 | high: biggest position loss in the export, rollback is a Lattice feature |
| 23 | flyway undo migrations | learn | https://atlasgo.io/guides/flyway-undo-alternative : "Flyway Undo Alternative in Atlas" | medium | tutorial | n/a | medium |
| 24 | rollback vs roll forward database migration | learn | https://documentation.red-gate.com/flyway/deploying-database-changes-using-flyway/implementing-a-roll-back-strategy : section "Rolling back vs rolling forward" | medium | explainer | n/a | medium: supports #22 as a spoke |
| 25 | test database migrations in ci | learn | https://encore.dev/articles/test-database-migrations : "How to Test Database Migrations Before Production (2026 Guide)" lists replay from empty, realistic data, lock check, rollback | medium: vendor guides, no official docs | tutorial | n/a | high: product fit with shadow run |
| 26 | database migrations github actions | learn | https://www.warpbuild.com/solutions/database-migrations-github-actions : two-job pattern, test job then production apply job | medium | tutorial | n/a | medium |
| 27 | test migration against production data | learn | https://postgres.ai/docs/db-migration-checker : "DB Migration Checker" tests migrations in CI/CD | weak to medium | tutorial | n/a | high: exact job of shadow run |
| 28 | preview migration sql before running | fix | https://stackoverflow.com/questions/61374034/anyway-in-gorm-to-preview-the-schema-ddl-that-will-run-during-migration-before-r : "Anyway in GORM to preview the schema DDL that will run during migration before running it?" (2020-04-23); https://github.com/ariga/atlas/issues/3732 : "`atlas migrate apply --dry-run` is not read-only when `--env` + `ATLAS_TOKEN` are both set" (2026-05-14) | weak | tutorial | n/a | high: plan then run is Lattice's flow |
| 29 | mysql online schema change | learn | https://www.bytebase.com/blog/gh-ost-vs-pt-online-schema-change : architecture comparison; https://atlasgo.io/blog also has "MySQL Online Schema Changes with gh-ost and pt-osc" (2026-12-14) | medium to strong: vendors | tutorial | clicks 210 > 205, impr 6,400 > 6,500, pos 6.3 > 6.2 | medium: stable, keep |
| 30 | gh-ost vs pt-online-schema-change | compare | https://www.vincentschmalbach.com/choose-between-gh-ost-and-pt-online-schema-change-for-a-large-mysql-table : 2 weeks old at run time | medium | comparison | n/a | medium |
| 31 | gh-ost ghc table does not exist | fix | https://github.com/github/gh-ost/issues/1622 : "Migration fails with "ghc table does not exist"" (2026-01-30) | weak: issue tracker | troubleshooting | n/a | low: tool-specific, small |
| 32 | golang-migrate vs goose | compare | https://clis.dev/compare/golang-migrate-vs-goose : "golang-migrate vs goose: SQL Migration CLIs for Agents and CI" | medium | comparison | n/a | medium: Lattice is Go |
| 33 | go database migration tools | choose | https://schemadrawer.com/blog/go-migration-tools-compared : "Go Migration Tools: golang-migrate, goose, dbmate, Atlas" | medium | comparison | n/a | high: category the product sits in |
| 34 | sqlite migrations go | learn | https://gopherforge.app/news/go-sqlite-schema-migrations-alter-table-rebuild ; https://dev.to/ouma_ouma/mastering-database-migrations-in-go-with-golang-migrate-and-sqlite-3jhb | weak to medium | tutorial | clicks 90 > 95, impr 3,200 > 3,300, pos 8.0 > 7.8 | low: SQLite is beta in the brief |
| 35 | sqlite alter table rebuild 12 step | learn | https://gopherforge.app/news/go-sqlite-schema-migrations-alter-table-rebuild : title "Changing a SQLite schema from Go: ALTER TABLE limits, the 12-step rebuild and tested migrations" | weak | tutorial | n/a | low: beta feature |
| 36 | golang-migrate dirty database | fix | https://www.zero-downtime-schema.com/database-migration-fundamentals-tool-selection/migration-tool-comparison/choosing-a-migration-tool-for-go-services : extract says golang-migrate keeps a `schema_migrations` table with a `dirty` boolean | weak | troubleshooting | n/a | medium |
| 37 | goose create duplicate migration versions | fix | https://github.com/pressly/goose/issues/1116 : "goose create can produce duplicate migration versions" (2026-09-02) | weak | troubleshooting | n/a | low |
| 38 | flyway validateOnMigrate slow | fix | https://github.com/flyway/flyway/issues/4278 : "Performance: validateOnMigrate slows exponentially as the number of migration scripts increases" (2026-09-02) | weak | troubleshooting | n/a | low: Java ecosystem |
| 39 | postgres migration lock analysis | choose | https://news.ycombinator.com/item?id=51086835 "Show HN: Paste a Postgres migration, see which statements lock the table" (2026-12-28); https://news.ycombinator.com/item?id=50678252 "Show HN: Analyze Postgres migration locks in the browser, with a real Postgres" (2026-11-28) | unknown: little ranking evidence, new tools appearing | explainer and tool page | n/a | high: three lock-analysis Show HNs in 30 days is a demand signal for the exact feature |
| 40 | lattice migration tool | buy | `search-console-export.csv` only; no web page exists because Lattice is fictional | brand: weak competition | docs home or landing | clicks 150 > 170, impr 1,900 > 2,100, pos 2.1 > 1.9 | medium: brand query, protect |
| 41 | ai generated sql migration validation | learn | https://www.liquibase.com/blog : post "How to Validate and Govern AI-Generated SQL Before Deployment" (November 11, 2026); https://atlasgo.io/guides : AI Coding Assistants section | strong: two vendors | explainer | n/a | low: product fit unclear, brief says nothing about agents |

Head terms such as "database migration" were dropped on purpose: the results mix schema migration with moving data between servers (for example https://cloudguys.io/blog/postgresql-migration-checklist-cutover-validation-rollback was in the rollback results), which Lattice does not do.

## Top 10 opportunities

Ranked by intent, weak SERP and product fit.

1. postgres alter table lock (#4): intent fix, official docs are reference-style, blog results explain the problem without a pre-run check. Fit: shadow run reports lock type and duration.
2. test migration against production data (#27) and test database migrations in ci (#25): the brief's shadow run does exactly this; results are vendor guides.
3. postgres migration lock analysis (#39): fresh Show HN launches in Nov and Dec 2026 show demand; ranking evidence is thin, so check again before investing.
4. add not null column to large table postgres (#5): concrete task, only blog results seen.
5. create index concurrently invalid index (#8): specific recovery article, weak results.
6. database migration rollback (#22): refresh, position fell from 5.5 to 11.2 in the sample export.
7. postgres zero downtime migration (#1): refresh, 640 to 410 clicks in the sample export.
8. flyway alternative (#13): buyer intent, but vendor pages are strong; needs an honest "when Lattice is not the answer" angle.
9. preview migration sql before running (#28): fits plan-then-apply.
10. go database migration tools (#33): Lattice's own category in its own language.

First page to write: "How to see what an ALTER TABLE will lock before you run it on production" (targets #4 and #27, supports #5, #8, #25). Reason: it is the use case of the shadow run feature that ships with Lattice 1.0 in six weeks, so the post can be ready for launch. Competitor note: Atlas v1.4 lists a profiler that measures locks, rewrites and space of migrations, marked "in preview" on https://atlasgo.io/blog, so the post must be specific about Lattice's flow and must not claim the idea is unique.

## Not verified

- Search volume and difficulty for every row except the 7 export queries (no paid tool; the export is a FICTIONAL sample).
- Google rankings: the order seen is the search tool's order. Autocomplete, People Also Ask and related searches were not seen.
- Page bodies: most pages were read as search extracts, not end to end. Claims about a page are limited to what the extract or title showed.
- Reddit: blocked (HTTP 403); no Reddit keywords are included.
- Whether the "SERP difficulty" guesses hold in Google. They are judgement from page owners and types seen.
- All Lattice facts are from the FICTIONAL brief.
