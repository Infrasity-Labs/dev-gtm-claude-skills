# Example run: Source Finder

A recorded run of `/ai-search-source-finder` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are Lattice, a database migration tool. I pasted our captured AI answers. Which exact pages do the engines use as evidence for these prompts, what do those pages say about Flyway, Liquibase, Atlas and Alembic, and which ones should we go after first?

## The result

# Source Finder: Lattice (migration tooling), 2026-12-29

Role: The Claude AI Search Lead. Brand: Lattice (FICTIONAL). Competitors: Flyway, Liquibase, Atlas, Alembic.
Prompts covered: 4 (P1 to P4), fewer than the 10 recommended, because the only captured log (`answers-log.md`, FICTIONAL, captured 2026-12-14) has 4 prompts. Tiers (Intent Tiers rule, applied by me because no tier list was given): P1 Tier 2, P2 Tier 2, P3 Tier 1, P4 Tier 1.
Two data sources, never merged: **real** = URLs cited in the pasted log (based on sample data); **proxy** = top 10 web search results for the exact prompt text (search results, not AI citations).

## Prompts
- P1 "best tool for safe postgres schema migrations"
- P2 "flyway vs liquibase vs atlas for a 60 engineer team"
- P3 "how to roll back a failed postgres migration automatically"
- P4 "what is a shadow database migration test"

## Ranked table
Ranking rule: real citations first (by prompts, then engines, then log order), then proxy rows (by prompts, then best search position, then newest visible date, then prompt number). All 9 real URLs are on fictional `.example` domains and could not be opened (not read). All 40 proxy URLs were fetched on 2026-12-29 and read (HTTP 200).

| # | URL | Source | Type | Prompts | Engines | Date on page | Brands named | Stance toward us | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 1 | devtoolsweekly.example/best-migration-tools | real (log) | comparison or listicle (from URL) | P1 | ChatGPT, Perplexity | not read | not read | not read; Lattice unknown | Not read. Brands the engine answer named: Flyway, Liquibase, Atlas, Alembic named in ChatGPT answer; Atlas, Flyway, Lattice in Perplexity answer. P1 both engines. |
| 2 | stackcompare.example/flyway-vs-liquibase | real (log) | comparison or listicle (from URL) | P2 | ChatGPT, Perplexity | not read | not read | not read; Lattice unknown | Not read. Brands the engine answer named: ChatGPT answer names Flyway, Liquibase, Atlas; Perplexity adds Lattice as 'an alternative', no link. P2 both engines. |
| 3 | lattice-sample.example/blog/auto-rollback | real (log) | vendor blog (from URL), OWN page | P3 | ChatGPT, Perplexity | not read | not read | not read; Lattice is the page owner | Not read. Brands the engine answer named: ChatGPT names Lattice as an example; Perplexity cites it but does not name Lattice. P3 both engines. |
| 4 | flyway-docs.example/postgres | real (log) | vendor docs (from URL) | P1 | ChatGPT | not read | not read | not read; Lattice unknown | Not read. Brands the engine answer named: ChatGPT answer names Flyway, Liquibase, Atlas, Alembic. P1 ChatGPT. |
| 5 | reddit.example/r/devops/thread-a1 | real (log) | community thread (from URL) | P1 | Perplexity | not read | not read | not read; Lattice unknown | Not read. Brands the engine answer named: Perplexity answer names Atlas, Flyway, Lattice. P1 Perplexity. |
| 6 | lattice-sample.example/docs/shadow-run | real (log) | vendor docs (from URL), OWN page | P1 | Perplexity | not read | not read | not read; Lattice is the page owner | Not read. Brands the engine answer named: Perplexity answer names Lattice third, one line. P1 Perplexity. |
| 7 | reddit.example/r/golang/thread-b7 | real (log) | community thread (from URL) | P2 | Perplexity | not read | not read | not read; Lattice unknown | Not read. Brands the engine answer named: Perplexity answer names Flyway, Liquibase, Atlas, Lattice. P2 Perplexity. |
| 8 | flyway-docs.example/undo | real (log) | vendor docs (from URL) | P3 | ChatGPT | not read | not read | not read; Lattice unknown | Not read. Brands the engine answer named: ChatGPT answer names Flyway, Atlas, Lattice. P3 ChatGPT. |
| 9 | atlas-docs.example/rollback | real (log) | vendor docs (from URL) | P3 | Perplexity | not read | not read | not read; Lattice unknown | Not read. Brands the engine answer named: Perplexity answer names Atlas, Flyway. P3 Perplexity. |
| 10 | https://andrew.ooo/answers/flyway-vs-liquibase-vs-atlas-vs-dbmate-database-migrations-2026 | proxy (search position 1 for P2) | independent blog | P2 | web search (proxy) | Published December 28, 2026 | Flyway, Liquibase, Atlas, dbmate (each recommended for a use case) | Lattice not named | Quote: "JVM teams, most databases, Apache 2.0: Flyway." Short-answer page with a version table; names dbmate as a fourth option. |
| 11 | https://stitchdb.com/blog/postgres-migration-tools | proxy (search position 1 for P1) | vendor blog (hosted Postgres vendor) | P1 | web search (proxy) | none visible | Flyway, Liquibase, Atlas, Alembic (neutral; also pgroll, dbmate, Sqitch) | Lattice not named | Quote: "Redgate's Flyway is one of the most widely used migration tools" Comparison table of tools; no competitor of the four is criticised. |
| 12 | https://db-migrate.readthedocs.io/en/stable/Guides/failures%20and%20recovery | proxy (search position 1 for P3) | vendor docs | P3 | web search (proxy) | none visible | none of the four (db-migrate) | Lattice not named | Quote: "When a migration fails, db-migrate tells you what failed and exits with code 1" Has an 'Automatic rollback (v2)' section; Node tool, not Postgres-specific. |
| 13 | https://www.scrydata.com/docs/shadow-database-testing | proxy (search position 1 for P4) | vendor docs | P4 | web search (proxy) | none visible | none of the four | Lattice not named | Defines shadow database testing as a synced replica technique. |
| 14 | https://documentation.red-gate.com/flyway/deploying-database-changes-using-flyway/implementing-a-roll-back-strategy | proxy (search position 2 for P3) | vendor docs (Redgate Flyway) | P3 | web search (proxy) | Page last updated 18 August 2026 | Flyway (recommended, own docs) | Lattice not named | Discusses undo and automating rollback pipelines. |
| 15 | https://github.com/dsecurity49/safe-migrate | proxy (search position 2 for P1) | repository | P1 | web search (proxy) | none visible | Flyway (neutral, supported input format) | Lattice not named | Lock-risk checker for .sql files; same promise area as Lattice lock risk. |
| 16 | https://varcore.dev/blog/database-schema-migrations-atlas-flyway-and-liquibase-compared | proxy (search position 2 for P2) | independent blog | P2 | web search (proxy) | none visible | Flyway, Liquibase, Atlas (neutral) | Lattice not named | Quote: "Flyway is simple SQL-first; Liquibase offers database-agnostic changesets and rollbacks; Atlas adds diffing and CI linting." Has Postgres-specific safety rules section. |
| 17 | https://www.scrydata.com/guides/database-migration-testing | proxy (search position 2 for P4) | vendor blog (guide) | P4 | web search (proxy) | none visible | Flyway, Liquibase, Alembic (one mention each, neutral) | Lattice not named | Migration testing guide. |
| 18 | https://documentation.red-gate.com/flyway/flyway-concepts/environments/shadow-and-build-environments | proxy (search position 3 for P4) | vendor docs (Redgate Flyway) | P4 | web search (proxy) | Page last updated 06 August 2026 | Flyway (recommended, own docs) | Lattice not named | Defines the shadow database as a dev-only disposable database. |
| 19 | https://techtalks.community/blogs/postgresql-schema-management-tools-guide | proxy (search position 3 for P1) | comparison or listicle | P1 | web search (proxy) | none visible | Flyway, Liquibase, Atlas, Alembic (neutral); Bytebase (recommended by author) | Lattice not named | Quote: "Describe the schema and let a tool write the SQL: Atlas." Author picks Bytebase for the worked example and says paid editions hold Flyway and Liquibase safety checks. |
| 20 | https://badilhost.com/open-source-database-migration-tools-for-startups-compared-on-cost | proxy (search position 3 for P2) | comparison or listicle (cost) | P2 | web search (proxy) | none visible | Atlas, Liquibase, Flyway (neutral); pgroll, Skeema | Lattice not named | Quote: "Atlas: per-seat pricing with a usage meter on top" Pricing and seat-count table for 5 and 25 developers; no 60-engineer row. |
| 21 | https://atlasgo.io/versioned/down | proxy (search position 3 for P3) | vendor docs (Atlas) | P3 | web search (proxy) | none visible | Atlas (recommended); Flyway, Liquibase named 4 times each | Lattice not named | Quote: "Unlike the traditional approach, where down files are "pre-planned," Atlas computes a migration plan" Directly answers automatic rollback with a command. |
| 22 | https://gregale.dev/docs/rollback-with-database | proxy (search position 4 for P3) | vendor docs (Gregale deploy tool) | P3 | web search (proxy) | 2026-10-15 | none of the four | Lattice not named | Code plus database rollback in a deploy tool. |
| 23 | https://github.com/postgres-migration-planner/pgmp | proxy (search position 4 for P1) | repository | P1 | web search (proxy) | none visible | none of the four (names pg-schema-diff) | Lattice not named | Planner that names migration hazards; a direct product-category rival to Lattice. |
| 24 | https://butlermindhub.com/blogs/atlas-vs-flyway-vs-liquibase | proxy (search position 4 for P2) | comparison or listicle | P2 | web search (proxy) | none visible | Atlas, Flyway, Liquibase (neutral) | Lattice not named | Quote: "Atlas lets you declare the schema you want and generates the migration for you." Quick-comparison table; notes 2025 licence changes. |
| 25 | https://www.red-gate.com/blog/streamlining-flyway-setup-with-the-guided-shadow-configuration | proxy (search position 4 for P4) | vendor blog (guest post) | P4 | web search (proxy) | none visible | Flyway (recommended, own blog) | Lattice not named | Quote: "A Shadow Database is a disposable, 'sandbox' database that Flyway uses" Explains the same term the prompt asks about. |
| 26 | https://neon.com/guides/pgroll | proxy (search position 5 for P1) | vendor docs (Neon guide) | P1 | web search (proxy) | 2026-09-24 (search snippet; not seen in fetched text) | none of the four (pgroll recommended; Prisma, Drizzle named) | Lattice not named | Quote: "Traditional migration tools can lock tables, cause downtime, and make rollbacks difficult" Frames existing tools as risky: the same pain Lattice sells against. |
| 27 | http://www.bigiron.cc/guides/flyway-vs-liquibase-vs-atlas-database-schema-migration-tools | proxy (search position 5 for P2) | comparison or listicle | P2 | web search (proxy) | 2026-06-04 | Flyway, Liquibase, Atlas (each recommended for a case) | Lattice not named | Has a 'When X is the obvious pick' section per tool. |
| 28 | https://neon.com/faqs/postgres-instant-rollback-tools | proxy (search position 5 for P3) | Q and A (vendor FAQ) | P3 | web search (proxy) | 2026-04-25 | none of the four (Neon, Supabase) | Lattice not named | Instant restore to a timestamp, no downgrade scripts. |
| 29 | https://dylansummerville.com/blog/shadow-writes-nightly-compare | proxy (search position 5 for P4) | independent blog | P4 | web search (proxy) | none visible | none of the four | Lattice not named | Different meaning: shadow writes in a SQLite to Postgres move. |
| 30 | https://migrax.org/guides/rollbacks-and-recovery | proxy (search position 6 for P3) | vendor docs (Migrax) | P3 | web search (proxy) | 2026-10-08 | Flyway, Liquibase (one mention each) | Lattice not named | Rollback options table with --steps and --dry-run. |
| 31 | https://github.com/technical-turtle/pg-migration-guard | proxy (search position 6 for P1) | repository | P1 | web search (proxy) | none visible | Flyway, Liquibase (neutral, supported inputs) | Lattice not named | Static lock checker with GitHub Action. |
| 32 | https://revisit.tech/blog/schema-migrations-in-2026-revisit-atlas-flyway-and-liquibase-before-you-ship-another-alter | proxy (search position 6 for P2) | independent blog | P2 | web search (proxy) | none visible | Flyway, Liquibase, Atlas (neutral) | Lattice not named | Quote: "A service with years of applied migrations usually keeps its history tool" Long guide (about 48k characters); advises on keeping an existing tool. |
| 33 | https://www.prisma.io/docs/orm/v7/prisma-migrate/understanding-prisma-migrate/shadow-database | proxy (search position 6 for P4) | vendor docs (Prisma) | P4 | web search (proxy) | none visible | none of the four (Prisma) | Lattice not named | Shadow database used to detect schema drift. |
| 34 | https://dev.to/hpoyrazk/roll-back-a-bad-migration-code-and-database-together-5c7a | proxy (search position 7 for P3) | independent blog (community platform post) | P3 | web search (proxy) | 2026-10-15 | Liquibase, Alembic (neutral) | Lattice not named | Fetched title differs from the search title: 'Undo a database migration: rollback commands for 12 tools'. Flyway not named in fetched text. |
| 35 | https://pgfence.com/ | proxy (search position 7 for P1) | vendor site | P1 | web search (proxy) | none visible | none of the four | Lattice not named | Quote: "open-source Postgres migration safety CLI" Product homepage, lock modes per DDL statement. |
| 36 | https://atlasgo.io/guides/atlas-vs-liquibase | proxy (search position 7 for P2) | vendor docs (Atlas guide) | P2 | web search (proxy) | none visible | Atlas (recommended), Liquibase (criticised: migration-based only) | Lattice not named | Quote: "Migration-based only; ordered changesets" Own comparison page by the Atlas vendor, with a stated disclosure. |
| 37 | https://hexdiv.com/blog/testing-migrations-on-a-copy-of-production | proxy (search position 7 for P4) | independent blog | P4 | web search (proxy) | none visible | none of the four | Lattice not named | Four ways to get a production copy for migration tests. |
| 38 | https://armordb.org/blog/postgresql-schema-migration-tools-comparison | proxy (search position 8 for P1) | vendor blog | P1 | web search (proxy) | Updated Jul 18, 2026 | Flyway, Liquibase, Atlas (neutral) | Lattice not named | Four-models table (versioned SQL, declarative, etc.). |
| 39 | https://documentation.red-gate.com/sca/developing-databases/concepts/verifying-projects | proxy (search position 8 for P4) | vendor docs (Redgate SQL Change Automation) | P4 | web search (proxy) | Page last updated 21 August 2020 | none of the four (Redgate SCA) | Lattice not named | Old page (2020). |
| 40 | https://atlasgo.io/guides/atlas-vs-flyway | proxy (search position 8 for P2) | vendor docs (Atlas guide) | P2 | web search (proxy) | none visible (verified September 2026 per page) | Atlas (recommended), Flyway (neutral to critical) | Lattice not named | Quote: "Flyway is a traditional migration runner that executes SQL scripts in order." Disclosure says maintained by the Atlas team. |
| 41 | https://atlasgo.io/guides/flyway-undo-alternative | proxy (search position 8 for P3) | vendor docs (Atlas guide) | P3 | web search (proxy) | none visible | Atlas (recommended), Flyway (criticised: needs pre-written undo files) | Lattice not named | Targets the exact question 'how to roll back like Flyway undo'. |
| 42 | https://github.com/Tochemey/mig | proxy (search position 9 for P1) | repository | P1 | web search (proxy) | 2026-07-29 | none of the four | Lattice not named | Go Postgres migration CLI/library. |
| 43 | https://atlasgo.io/guides/flyway-vs-liquibase | proxy (search position 9 for P2) | vendor docs (Atlas guide) | P2 | web search (proxy) | none visible (verified September 2026 per page) | Flyway, Liquibase (neutral); Atlas as a 'third option' | Lattice not named | Quote: "Both tools limit rollback in ways worth understanding before you commit." Vendor page that frames a Flyway vs Liquibase question and adds Atlas. |
| 44 | https://github.com/nhost/nhost/blob/main/internal/lib/pgmigrate/RECOVERY.md | proxy (search position 9 for P3) | repository | P3 | web search (proxy) | none visible | none of the four | Lattice not named | Manual recovery steps for a failed migration. |
| 45 | https://www.heap.io/blog/testing-database-changes-right-way | proxy (search position 9 for P4) | vendor blog (Heap engineering) | P4 | web search (proxy) | none visible | none of the four | Lattice not named | Describes 'shadow prod'; title tag empty in fetched HTML. |
| 46 | https://cloudinfraweekly.com/compare/flyway-vs-liquibase | proxy (search position 10 for P2) | comparison or listicle | P2 | web search (proxy) | Updated December 20, 2026 | Flyway, Liquibase (neutral); Atlas not named | Lattice not named | Quote: "Flyway is the simpler choice: name a file V5__add_orders.sql" Two-tool comparison; ignores Atlas. |
| 47 | https://keepcalculator.com/database-migration-when-dual-writes-and-shadow-tests-are-safe.php | proxy (search position 10 for P4) | independent blog | P4 | web search (proxy) | Updated 4 November 2026 | none of the four | Lattice not named | About dual writes and shadow tests. |
| 48 | https://github.com/robert-sjoblom/pg-migration-lint | proxy (search position 10 for P1) | repository | P1 | web search (proxy) | none visible | Liquibase (neutral, supported input) | Lattice not named | Linter for migration files. |
| 49 | https://developer.harness.io/database-devops/use-db-devops/deployment-pipeline-configuration/rollback-and-failure-strategies/rollback-matrix-deployments | proxy (search position 10 for P3) | vendor docs (Harness) | P3 | web search (proxy) | none visible (page says updated 5 days ago) | Liquibase (neutral, 4 mentions) | Lattice not named | CI/CD rollback stage design. |

## Target pages (top 10 third-party URLs)
Own pages are excluded (see next section). Seven are real citations that could not be read; their reasons rest on counts only and are marked "content unverified". The last three are proxy rows and are NOT AI citations.

| # | URL | Reason |
|---|---|---|
| 1 | devtoolsweekly.example/best-migration-tools | Cited by ChatGPT and Perplexity for P1, the only third-party page seen on two engines for the Tier 2 "best tool" prompt. Content unverified. |
| 2 | stackcompare.example/flyway-vs-liquibase | Cited by ChatGPT and Perplexity for P2, the competitor-comparison prompt; Perplexity gave Lattice only an unlinked mention. Content unverified. |
| 3 | flyway-docs.example/postgres | Cited by ChatGPT for P1; competitor vendor docs, likely why Flyway is named first. Content unverified. |
| 4 | reddit.example/r/devops/thread-a1 | Cited by Perplexity for P1, a Perplexity run where Lattice was named (third, one line); community source. Content unverified. |
| 5 | reddit.example/r/golang/thread-b7 | Cited by Perplexity for P2 alongside a Lattice mention. Content unverified. |
| 6 | flyway-docs.example/undo | Cited by ChatGPT for P3. Content unverified. |
| 7 | atlas-docs.example/rollback | Cited by Perplexity for P3, the answer that did not name Lattice. Content unverified. |
| 8 | https://andrew.ooo/answers/flyway-vs-liquibase-vs-atlas-vs-dbmate-database-migrations-2026 | Proxy top rank for P2, newest visible date (Published December 28, 2026); directly answers the 60-engineer comparison question by use case. Proxy only. |
| 9 | https://stitchdb.com/blog/postgres-migration-tools | Proxy top rank for P1; a vendor blog comparing all four named tools. Proxy only. |
| 10 | https://db-migrate.readthedocs.io/en/stable/Guides/failures%20and%20recovery | Proxy top rank for P3; has an "Automatic rollback" section, so it answers the prompt directly, but it names none of the four competitors. Proxy only, weak competitive value. |

Pattern worth acting on (from pages I read): vendor-owned comparison pages rank for the proxy of P2 and P3. Three Atlas guides rank in the P2 top 10 (atlasgo.io/guides/atlas-vs-liquibase, atlas-vs-flyway, flyway-vs-liquibase) and two in P3 (atlasgo.io/versioned/down, flyway-undo-alternative). None names Lattice. This is proxy evidence, not proof of what AI engines cite.

## Own pages cited (Lattice, real log)
- lattice-sample.example/blog/auto-rollback: P3, ChatGPT (names Lattice) and Perplexity (cites it, does not name Lattice). Not read.
- lattice-sample.example/docs/shadow-run: P1, Perplexity. Not read.

## Not read
All nine real URLs, because the domains are fictional placeholders. Error seen on a fetch attempt for every one: `getaddrinfo ENOTFOUND flyway-docs.example` (DNS lookup failed). Same failure for `lattice-sample.example/sitemap.xml`.
- devtoolsweekly.example/best-migration-tools
- stackcompare.example/flyway-vs-liquibase
- lattice-sample.example/blog/auto-rollback
- flyway-docs.example/postgres
- reddit.example/r/devops/thread-a1
- lattice-sample.example/docs/shadow-run
- reddit.example/r/golang/thread-b7
- flyway-docs.example/undo
- atlas-docs.example/rollback
- Claude answers for P1 and P4 show no citations ("none shown, no web access in this session"): no URLs to record, 2 of 8 captured answers.

## Method note
- Real data: 8 captured answers (3 prompts x ChatGPT/Perplexity/Claude where present, P4 Claude only) from a fictional pasted log; 6 of them cite 9 distinct URLs. Based on sample data. I did not query any AI engine live.
- Proxy data: top 10 web search results per prompt (40 distinct URLs, no overlap across prompts), each opened with an HTTP fetch and its text inspected for brands, dates and a short quote (every quote above was checked to appear verbatim in the fetched text and is under 20 words). Search engine and date: web search tool, 2026-12-29.
- "Stance toward us" is "Lattice not named" for all 40 proxy pages: none mentions Lattice (checked by text search).
- Dates marked "none visible" mean no date was found in the fetched text; I did not guess from search snippets, except one flagged case (neon.com/guides/pgroll).
