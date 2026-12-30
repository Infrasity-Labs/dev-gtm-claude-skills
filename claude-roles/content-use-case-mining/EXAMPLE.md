# Example run: Use-Case Mining

A recorded run of `/content-use-case-mining` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We keep brainstorming blog topics and none of them land. Mine real problems developers state in public about database migrations (Stack Overflow, GitHub issues on the tools people use instead of us, Hacker News) and give me 12 post ideas with evidence. Tell me honestly which problems Lattice cannot solve.

## The result

# Use-case mining: Lattice (FICTIONAL product, based on sample data)

Intended path: `topic-research/use-case-mining-2026-12-29.md`. Run date 2026-12-29. Window: last 12 months (2025-12-29 to 2026-12-29).

## Assumptions

- Product input: `product-brief.md` (FICTIONAL Lattice: Go CLI, PostgreSQL and MySQL, SQLite beta, plans a migration, runs it in a shadow copy, shows lock risk and estimated duration, applies with automatic rollback if checks fail; shadow run ships in 1.0). Nothing here comes from a real Lattice community.
- Sources chosen by me (none were named): Stack Overflow (database-migration, alembic, flyway, liquibase tags and keyword searches), GitHub issues of Flyway, Liquibase, Atlas, Alembic, goose and golang-migrate (counted as one source), gh-ost, and Hacker News. That is 8 sources.
- Internal sources (support tickets, sales notes, chat exports): not provided, not used.
- Reddit: blocked from this environment (HTTP 403 on the public JSON search), so no subreddit was mined. Not worked around.
- "Opened" here means fetched through a public no-login API or page: Stack Exchange API, GitHub search API, Hacker News search API (Algolia), plus 20 thread pages and bodies read directly (listed below). Read depth is shown in the log: T = title, date and metadata from the API listing only; S = the thread page (or the page it links to) was opened and its title, summary or header read; B = the first post body was read.
- Titles are verbatim except: HTML entities decoded, double spaces collapsed, and dashes inside titles written as hyphens (the repo bans dash characters).
- Selection bias: GitHub results were sorted by comment count, so they favour loud threads. Counts below say how many sampled threads share a job. They are not a rate across all developers.
- No person is named. Authors are not quoted.

## Sources opened (URL list)

- Stack Exchange API: https://api.stackexchange.com/2.3/search/advanced?order=desc&sort=creation&site=stackoverflow&pagesize=15&fromdate=1766946600&tagged=database-migration (same query with tagged=alembic, tagged=liquibase, tagged=flyway; and keyword queries q=alembic+autogenerate, q=flyway, q=zero+downtime+migration, q=migration+lock+postgres, q=liquibase+rollback, q=golang-migrate, q=goose+migration)
- Stack Exchange API with bodies: https://api.stackexchange.com/2.3/questions/79928834;79980863?site=stackoverflow&filter=withbody
- GitHub search API: https://api.github.com/search/issues?q=repo:flyway/flyway+is:issue+created:>2025-12-29 (same for liquibase/liquibase, ariga/atlas, golang-migrate/migrate, pressly/goose, github/gh-ost; plus sqlalchemy/alembic with keywords "autogenerate" and "rollback OR downgrade"; ariga/atlas with "lock OR rollback"; flyway/flyway with "undo OR rollback"; liquibase/liquibase with "rollback")
- GitHub issue pages read (first lines of body or summary): https://github.com/ariga/atlas/issues/3732, https://github.com/ariga/atlas/issues/3858, https://github.com/ariga/atlas/issues/3744, https://github.com/flyway/flyway/issues/4268, https://github.com/flyway/flyway/issues/4221, https://github.com/sqlalchemy/alembic/issues/1899, https://github.com/github/gh-ost/issues/1622, https://github.com/github/gh-ost/issues/1659, https://github.com/pressly/goose/issues/1116, https://github.com/liquibase/liquibase/issues/8008, https://github.com/liquibase/liquibase/issues/7574, https://github.com/liquibase/liquibase/issues/8078
- Stack Exchange API question bodies: https://api.stackexchange.com/2.3/questions/79911585;79893386;80019754;79864003?site=stackoverflow&filter=withbody (plus the two bodies above)
- Hacker News item records: https://hn.algolia.com/api/v1/items/46477561 (text read), https://hn.algolia.com/api/v1/items/50678252, https://hn.algolia.com/api/v1/items/51086835, https://hn.algolia.com/api/v1/items/50815602, https://hn.algolia.com/api/v1/items/48371215 (link-only posts; no text). Linked page opened: https://orf.github.io/locksmith/ (title "Locksmith - PostgreSQL Lock Inspector (WASM)", a script-driven page, nothing else read)
- Hacker News search API: https://hn.algolia.com/api/v1/search?query=database+migration&tags=story&numericFilters=created_at_i>1766946600 (also queries: schema migration, postgres migration lock, zero downtime migration, alembic, atlas migrations, flyway)
- Competitor page used for the fit notes: https://atlasgo.io/blog (listing opened; dates and titles quoted below)
- Blocked: https://www.reddit.com/r/PostgreSQL/search.json?q=migration&restrict_sr=1&limit=5 returned HTTP 403 Blocked.
- Threads with read depth T were not opened beyond the API listing entry (title, date, comment count).

## Evidence log (59 threads)

Jobs column: J1 to J13 are the jobs below; S1 to S3 are skip-list topics; none = logged but not tagged.

| ID | Source | Title (verbatim) | URL | Date | Jobs | Read |
|---|---|---|---|---|---|---|
| E01 | Stack Overflow | Is it safe to auto-generate Alembic migrations in CI/CD pipeline for a shared database? | https://stackoverflow.com/questions/79928834 | 2026-04-20 | J4 J10 J12 | B |
| E02 | Stack Overflow | How to specify schema in Alembic | https://stackoverflow.com/questions/79903295 | 2026-03-08 | S3 | T |
| E03 | Stack Overflow | Manual edits to Alembic migration file are not being implemented | https://stackoverflow.com/questions/79893386 | 2026-02-21 | J10 | B |
| E04 | Stack Overflow | Why doesn't my alembic sync to my docker database but it works in production? | https://stackoverflow.com/questions/79911585 | 2026-03-21 | J12 | B |
| E05 | Stack Overflow | Alembic Multitenant Aws | https://stackoverflow.com/questions/79881313 | 2026-02-02 | S3 | T |
| E06 | Stack Overflow | After upgrade, Flyway initialization fails with "Unknown prefix for location" | https://stackoverflow.com/questions/79864003 | 2026-01-09 | J7 S2 | B |
| E07 | Stack Overflow | Spring boot: flyway: Schema validation: missing table [products] | https://stackoverflow.com/questions/79931261 | 2026-04-24 | J12 S2 | T |
| E08 | Stack Overflow | DDL SQL Scripts - Imperative vs. Declarative Approach | https://stackoverflow.com/questions/80019754 | 2026-12-02 | J5 J9 | B |
| E09 | Stack Overflow | How to design a zero-downtime schema migration strategy for a high-traffic Laravel/MySQL application with hundred of millions rows? | https://stackoverflow.com/questions/79980863 | 2026-07-15 | J1 J6 | B |
| E10 | Stack Overflow | Why Liquibase onFail: CONTINUE not working as expected | https://stackoverflow.com/questions/79940175 | 2026-05-13 | none | T |
| E11 | Stack Overflow | Liquibase scripts for shared tables | https://stackoverflow.com/questions/79940514 | 2026-05-13 | S3 | T |
| E12 | Stack Overflow | Testcontainers init script fails on DB initialized by liquibase | https://stackoverflow.com/questions/79863183 | 2026-01-08 | J4 J12 | T |
| E13 | Stack Overflow | Drop foreign key constraint and add new columns | https://stackoverflow.com/questions/79920408 | 2026-04-05 | none | T |
| E14 | GitHub flyway/flyway | Performance: validateOnMigrate slows exponentially as the number of migration scripts increases | https://github.com/flyway/flyway/issues/4278 | 2026-09-02 | J13 | T |
| E15 | GitHub flyway/flyway | Oracle target requires manual `flyway repair` after a failed DML-only migration | https://github.com/flyway/flyway/issues/4268 | 2026-08-04 | J2 S2 | S |
| E16 | GitHub flyway/flyway | Flyway fails to detect deferred constraint violation at commit and incorrectly marks migration as successful | https://github.com/flyway/flyway/issues/4209 | 2026-02-26 | J2 | T |
| E17 | GitHub flyway/flyway | Flyway 12.2.0 breaking pipelines | https://github.com/flyway/flyway/issues/4221 | 2026-03-26 | J7 | B |
| E18 | GitHub flyway/flyway | Upgrading to v12.1.0 breaks Springboot 3 projects. | https://github.com/flyway/flyway/issues/4214 | 2026-03-10 | J7 S2 | T |
| E19 | GitHub flyway/flyway | Feature Request: Output schema name when running `flyway info` | https://github.com/flyway/flyway/issues/4289 | 2026-10-05 | none | T |
| E20 | GitHub liquibase/liquibase | Performance issue in liq 5.0.1 | https://github.com/liquibase/liquibase/issues/7544 | 2026-01-29 | J7 J13 | T |
| E21 | GitHub liquibase/liquibase | MySQL: addNotNullConstraint removes defaultValue on a column | https://github.com/liquibase/liquibase/issues/7574 | 2026-02-25 | J11 | B |
| E22 | GitHub liquibase/liquibase | addNotNullConstraint should not have side effects | https://github.com/liquibase/liquibase/issues/8078 | 2026-11-04 | J11 | B |
| E23 | GitHub liquibase/liquibase | LockException from releaseLock() is swallowed by the update/rollback command steps, so a lost change log lock cannot fail the run | https://github.com/liquibase/liquibase/issues/8008 | 2026-09-18 | J8 | B |
| E24 | GitHub liquibase/liquibase | NullPointerException in DatabaseChangeLog.ranChangeSetExists when storedChangeLog is null (MongoDB + logicalFilePath) | https://github.com/liquibase/liquibase/issues/7587 | 2026-03-05 | none | T |
| E25 | GitHub liquibase/liquibase | Diff generates a timestamp without considering the time zone | https://github.com/liquibase/liquibase/issues/7675 | 2026-04-24 | none | T |
| E26 | GitHub ariga/atlas | `atlas migrate apply --dry-run` is not read-only when `--env` + `ATLAS_TOKEN` are both set | https://github.com/ariga/atlas/issues/3732 | 2026-05-14 | J5 J4 | S |
| E27 | GitHub ariga/atlas | It cannot make simple rollback of inserted data or what? | https://github.com/ariga/atlas/issues/3744 | 2026-06-10 | J3 | B |
| E28 | GitHub ariga/atlas | migrate diff: reverse (down) file drops a column before a CHECK constraint that references it, so rollback fails on PostgreSQL | https://github.com/ariga/atlas/issues/3858 | 2026-12-23 | J3 | S |
| E29 | GitHub ariga/atlas | migrate apply panics ("invalid argument to Intn") while waiting for the advisory lock - regression in >=1.2.1 | https://github.com/ariga/atlas/issues/3759 | 2026-07-24 | J8 | T |
| E30 | GitHub ariga/atlas | `NOT VALID` is dropped in Postgres with `atlas schema apply` | https://github.com/ariga/atlas/issues/3740 | 2026-06-02 | J11 | T |
| E31 | GitHub ariga/atlas | `invalid memory address` panic on `atlas migrate diff` | https://github.com/ariga/atlas/issues/3666 | 2026-02-16 | none | T |
| E32 | GitHub sqlalchemy/alembic | Autogenerate produces no migration when a Computed column expression changes (PostgreSQL) | https://github.com/sqlalchemy/alembic/issues/1837 | 2026-07-24 | J10 | T |
| E33 | GitHub sqlalchemy/alembic | Autogenerate reports false remove_constraint for Enum/Boolean(create_constraint=True) columns | https://github.com/sqlalchemy/alembic/issues/1859 | 2026-08-24 | J10 | T |
| E34 | GitHub sqlalchemy/alembic | Failed batch_alter_table on SQLite leaves _alembic_tmp_* table behind because engine.begin() rollback undoes DROP TABLE cleanup | https://github.com/sqlalchemy/alembic/issues/1899 | 2026-12-11 | J2 | S |
| E35 | GitHub sqlalchemy/alembic | PostgreSQL compare_server_default doesn't escape single quotes in string defaults (crash, or missed diff) | https://github.com/sqlalchemy/alembic/issues/1897 | 2026-12-09 | J10 J11 | T |
| E36 | GitHub sqlalchemy/alembic | Stamp command with "base" emits a DROP if --sql mode is present and no head revisions are present | https://github.com/sqlalchemy/alembic/issues/1822 | 2026-06-24 | J5 | T |
| E37 | GitHub sqlalchemy/alembic | Ignore foreign key on partitioned table (alembic check raises an exception in 1.18) | https://github.com/sqlalchemy/alembic/issues/1787 | 2026-01-29 | J10 | T |
| E38 | GitHub pressly/goose | Add option to completely disable transactions | https://github.com/pressly/goose/issues/1047 | 2026-03-26 | J2 | T |
| E39 | GitHub pressly/goose | goose create can produce duplicate migration versions | https://github.com/pressly/goose/issues/1116 | 2026-09-02 | J8 | B |
| E40 | GitHub pressly/goose | Hardening for clickhouse non-transactional DDL | https://github.com/pressly/goose/issues/1106 | 2026-08-11 | J2 S1 | T |
| E41 | GitHub pressly/goose | Timeout while migrating on Clickhouse | https://github.com/pressly/goose/issues/1044 | 2026-03-19 | S1 | T |
| E42 | GitHub golang-migrate/migrate | ClickHouse multi-statement splitter incorrectly splits semicolons inside comments | https://github.com/golang-migrate/migrate/issues/1457 | 2026-10-23 | S1 | T |
| E43 | GitHub golang-migrate/migrate | leaked conn in pgx5.WithInstance() if err return from tableversion | https://github.com/golang-migrate/migrate/issues/1366 | 2026-03-04 | none | T |
| E44 | GitHub golang-migrate/migrate | Security Issue: Docker image v4.19.1 has 2 CRITICAL and 6 HIGH vulnerabilities | https://github.com/golang-migrate/migrate/issues/1381 | 2026-04-01 | J7 | T |
| E45 | GitHub github/gh-ost | Migration fails with "ghc table does not exist" | https://github.com/github/gh-ost/issues/1622 | 2026-01-30 | J6 | B |
| E46 | GitHub github/gh-ost | [Bug] Cut-over may self-deadlock (Error 1205) behind Cloud Proxy / ProxySQL due to session-level lock visibility inconsistency | https://github.com/github/gh-ost/issues/1659 | 2026-04-14 | J1 J6 | B |
| E47 | GitHub github/gh-ost | Why not using gh-ost to delete old/specific data | https://github.com/github/gh-ost/issues/1620 | 2026-01-30 | none | T |
| E48 | GitHub github/gh-ost | aurora rds and performance_schema.setup_instruments error | https://github.com/github/gh-ost/issues/1615 | 2026-01-16 | J6 | T |
| E49 | GitHub github/gh-ost | gh-ost is failing for database instances with performance_schema turned off | https://github.com/github/gh-ost/issues/1631 | 2026-02-20 | J6 | T |
| E50 | GitHub github/gh-ost | Slow pagination for composite primary keys | https://github.com/github/gh-ost/issues/1669 | 2026-05-06 | J6 | T |
| E51 | Hacker News | Database Schema Migrations in 2026 - Survey | https://news.ycombinator.com/item?id=47530995 | 2026-03-26 | J9 | T |
| E52 | Hacker News | Taming Production Database Migrations | https://news.ycombinator.com/item?id=48749378 | 2026-07-01 | J1 | T |
| E53 | Hacker News | Why are we still doing versioned database migrations? | https://news.ycombinator.com/item?id=49577443 | 2026-09-05 | J9 | T |
| E54 | Hacker News | Show HN: Analyze Postgres migration locks in the browser, with a real Postgres | https://news.ycombinator.com/item?id=50678252 | 2026-11-28 | J1 J4 | S |
| E55 | Hacker News | Show HN: Paste a Postgres migration, see which statements lock the table | https://news.ycombinator.com/item?id=51086835 | 2026-12-28 | J1 J4 | T |
| E56 | Hacker News | Show HN: QueryGate - Postgres migration lock, rewrite and EXPLAIN check | https://news.ycombinator.com/item?id=50815602 | 2026-12-08 | J1 | T |
| E57 | Hacker News | Fixing Alembic's Multiple Heads Problem with Git | https://news.ycombinator.com/item?id=48371215 | 2026-06-02 | J8 | T |
| E58 | Hacker News | Flyway for freeloaders, rollback implemented in Python | https://news.ycombinator.com/item?id=49437936 | 2026-08-25 | J3 | T |
| E59 | Hacker News | Show HN: Jetbase - A Python database migration tool (Alembic alternative) | https://news.ycombinator.com/item?id=46477561 | 2026-01-03 | J9 J10 | B |

Counts per source: Stack Overflow 13, Flyway 6, Liquibase 6, Atlas 6, Alembic 6, goose and golang-migrate 7, gh-ost 6, Hacker News 9. Stack Overflow had only 13 relevant questions in the window across these tags, so tag volume there is low in 2026 (not verified why).

## Jobs to be done

Each job is tagged to threads from the log. A thread can show more than one job. Strong means three or more separate sources. Pain: H = outage, error or blocked work; M = friction or surprise; L = curiosity. Fit: Yes, Partly, No, judged only against the FICTIONAL brief.

| Job | When I ... I want to ... so that ... | Threads | Sources | Pain | Fit | Strength and note |
|---|---|---|---|---|---|---|
| J1 | When I add a column or constraint to a large Postgres table, I want to know which lock it takes and for how long before I run it, so that I do not block production writes. | 6 (E09, E46, E52, E54, E55, E56) | 3 (Stack Overflow, gh-ost, Hacker News) | H | Yes | strong. Brief: shadow run reports lock type and estimated duration. E52 judged by title only; E46 and E09 bodies read. |
| J2 | When a migration fails halfway, I want the database back in a known state, so that I can fix it and retry without manual repair. | 5 (E15, E16, E34, E38, E40) | 3 (Flyway, Alembic, goose) | H | Partly | strong. Brief says automatic rollback if checks fail; it does not say how non-transactional DDL (MySQL, ClickHouse) is handled. |
| J3 | When a deploy goes wrong, I want a down migration that works, so that I can roll back without surprises. | 3 (E27, E28, E58) | 2 (Atlas, Hacker News) | H | Partly | not strong, only 2 sources. Brief covers automatic rollback, not running down files in CI. |
| J4 | When I test migrations in CI, I want them to run against realistic data in a throwaway database, so that surprises show up before production. | 5 (E01, E12, E26, E54, E55) | 3 (Stack Overflow, Atlas, Hacker News) | M | Yes | strong. Brief: runs in a shadow copy. |
| J5 | When I run a migration command, I want a dry run that cannot change the database, so that I can review what would happen. | 3 (E08, E26, E36) | 3 (Stack Overflow, Atlas, Alembic) | M | Partly | strong by count but thin. Brief says "plans a migration"; it does not promise the plan is read-only. |
| J6 | When I change a column on a MySQL table with hundreds of millions of rows, I want writes to stay open, so that there is no downtime. | 6 (E09, E45, E46, E48, E49, E50) | 2 (Stack Overflow, gh-ost) | H | Partly | not strong, 2 sources. Lattice supports MySQL and shows lock risk; the brief does not say it runs online schema change. |
| J7 | When my migration tool releases a new version, I want my pipeline not to break, so that deploys keep working. | 5 (E06, E17, E18, E20, E44) | 4 (Stack Overflow, Flyway, Liquibase, golang-migrate) | H | No | strong, but it is about other tools' releases. |
| J8 | When two branches or deploys add migrations at once, I want conflicts caught early, so that history stays linear and one runner holds the lock. | 4 (E23, E29, E39, E57) | 4 (Liquibase, Atlas, goose, Hacker News) | M | Partly | strong. Brief is silent on version conflicts. |
| J9 | When I pick a migration approach, I want to understand versioned versus declarative, so that I choose once. | 4 (E08, E51, E53, E59) | 2 (Stack Overflow, Hacker News) | L | Partly | not strong. E51 and E53 judged by title only. |
| J10 | When my tool generates migrations from models, I want to know what it misses, so that I do not ship a wrong schema. | 7 (E01, E03, E32, E33, E35, E37, E59) | 3 (Stack Overflow, Alembic, Hacker News) | M | No | strong count, but one ecosystem (Alembic). Brief mentions no model-to-schema generation. |
| J11 | When a migration touches defaults or constraints, I want the result to match what I wrote, so that the tool does not change them silently. | 4 (E21, E22, E30, E35) | 3 (Liquibase, Atlas, Alembic) | M | Partly | strong. Workaround: compare schema dumps before and after in the shadow copy; the brief does not state this. |
| J12 | When migrations pass in local Docker but fail in the real environment, I want to find the difference, so that I can trust CI. | 4 (E01, E04, E07, E12) | 1 (Stack Overflow) | M | Partly | weak: one source. Treat as a hypothesis, not a trend. |
| J13 | When my migration history grows, I want validation to stay fast. | 2 (E14, E20) | 2 (Flyway, Liquibase) | M | No | below the cut: two threads. Not a trend. |

## Post ideas (top 12 jobs)

Order is by evidence strength and fit. Evidence threads are IDs from the log; every one was fetched in this run (read depth in the log).

1. **J1** Working title: "What will this ALTER TABLE lock? Check it before you run it on Postgres". Reader: backend engineer about to ship a migration to a big table. Task finished: run the migration on a production-shaped copy and read the lock type and duration. Type: tutorial. Evidence: E09, E46, E54, E55, E56. Note: three lock-analysis Show HNs between 2026-11-28 and 2026-12-28 suggest a live need and are also competition (E54's linked tool page was opened; E55 and E56 were judged by title).
2. **J2** "A migration died halfway: get back to a known state". Reader: engineer on call. Task: inspect, repair, retry. Type: troubleshooting. Evidence: E15, E16, E34, E38, E40. Note: write it tool-neutral first, then show Lattice's automatic rollback only where the brief supports it.
3. **J4** "Test migrations in CI against production-shaped data". Reader: platform lead. Task: add a CI job that applies pending migrations to a throwaway database with sample data. Type: tutorial. Evidence: E01, E12, E26, E54, E55.
4. **J6** "Changing a column on a table with a hundred million rows (MySQL)". Reader: engineer with a MySQL table the app cannot stop writing to. Task: pick between native online DDL, gh-ost and pt-osc, and check lock risk first. Type: tutorial. Evidence: E09, E45, E46, E48, E49. Fit is partial, so the post must say what Lattice does not do.
5. **J3** "Down migrations you have never run are not a rollback plan". Reader: tech lead. Task: run every down migration in CI once. Type: tutorial. Evidence: E27, E28, E58. Only 2 sources, so frame it as a practice guide, not a trend piece.
6. **J5** "Dry run: a plan that cannot touch your database". Reader: engineer reviewing a migration PR. Task: produce and read a plan without write access. Type: explainer. Evidence: E08, E26, E36. Includes an honest note that a dry run flag is not always read-only (E26).
7. **J8** "Two branches, one migration number: stop version conflicts". Reader: team of 5 to 30 engineers. Task: add a CI check for duplicate or forked migration history. Type: troubleshooting. Evidence: E23, E29, E39, E57.
8. **J11** "Check the schema after the migration, not only the SQL". Reader: engineer using any tool. Task: diff schema dumps before and after in a scratch database. Type: tutorial. Evidence: E21, E22, E30, E35.
9. **J9** "Versioned or declarative migrations: how to choose". Reader: head of platform evaluating tools. Task: decide for one team with a short checklist. Type: comparison. Evidence: E08, E51, E53, E59. Weak sources, keep it short.
10. **J12** "Passes in Docker, fails in production: find the migration difference". Reader: engineer debugging CI. Task: compare schema and extension versions across environments. Type: troubleshooting. Evidence: E01, E04, E07, E12. Single source: publish only after one more source confirms.
11. **J10** "When not to trust autogenerated migrations". Reader: Python or ORM user. Task: review a generated migration with a checklist. Type: explainer. Evidence: E01, E03, E32, E33, E37. Honest "when not to use" content: Lattice does not claim model-to-schema generation in the brief, so this post is educational and must not pitch the product.
12. **J7** "Pin and test your migration tool version before upgrading". Reader: platform engineer. Task: add a version pin and an upgrade test job. Type: explainer. Evidence: E06, E17, E18, E44. No product fit; write it tool-neutral or skip.

## Skip list

- S1 ClickHouse migrations (E40, E41, E42; goose and golang-migrate repos): Lattice supports PostgreSQL, MySQL and SQLite only per the brief. Skip. Do not write "works with ClickHouse".
- S2 Spring Boot, Oracle and Flyway Java configuration (E06, E07, E15, E18): Lattice is a Go binary and the brief lists no Oracle or JVM support. Skip, or write "when Flyway is the better choice" content with care.
- S3 Multi-tenant or multi-schema migrations (E02, E05, E11; all Stack Overflow): one source and no brief coverage. Skip until more evidence.
- J13 slow validation with long history (E14, E20): two threads, not a trend.
- J10 and J7 are kept only as honest, tool-neutral posts because the brief gives no fit.

## Not verified

- Thread bodies: 20 of 59 threads were opened and read (15 B, 5 S); the other 39 (read depth T) rest on the title only. Every post idea cites at least two threads of depth B or S.
- Whether any thread author is a Lattice buyer (the product is FICTIONAL).
- Hacker News items E51, E52, E53 are tagged by title; the discussions were not read.
- Reddit and any private community: not mined.
- Competitor features beyond titles and the Atlas blog listing: not verified. The Atlas v1.4 post (2026-11-17) lists a testing profiler that measures locks, rewrites and space, marked "In preview" on https://atlasgo.io/blog. Post idea 1 must account for that.
- Trend over time: the log is a snapshot of one year, not a time series.
