# Example run: Gap Finder

A recorded run of `/content-gap-finder` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Run a content gap analysis for Lattice against Flyway, Liquibase, Atlas and Alembic. What are they publishing that we are not? Give me the top 10 things to write, with an angle each, and tell me what you could not check.

## The result

# Gap finder: Lattice vs Flyway, Liquibase, Atlas, Alembic (FICTIONAL product, based on sample data)

Intended path: `topic-research/gap-finder-2026-12-29.md`. Run date 2026-12-29.

## Method and sources opened

- Product input: `product-brief.md` (FICTIONAL Lattice; competitors Flyway, Liquibase, Atlas, Alembic named in the brief; 4 competitors reviewed, the default). Lattice facts come only from that brief.
- Own site: `lattice-sample.example` is fictional and cannot be opened. The inventory below is therefore partial, built from the FICTIONAL exports `search-console-export.csv` and `analytics-export.csv` and the sample `draft-post.md`. Every "our status" below therefore reads "none in known inventory", not "we have none".
- Competitor indexes opened (read in full or in their first screens): https://atlasgo.io/guides, https://atlasgo.io/blog, https://www.liquibase.com/blog, https://documentation.red-gate.com/flyway, https://documentation.red-gate.com/flyway/flyway-blog, https://www.red-gate.com/hub/product-learning/flyway/, https://alembic.sqlalchemy.org/en/latest/.
- Competitor sitemaps: https://atlasgo.io/sitemap.xml opened (the page list covers blog 2021 to 2026, changelog, faq, guides, use-cases; pages found there only are marked L and take their date from the URL path); https://www.liquibase.com/sitemap.xml opened (first screen only, homepage lastmod 2026-12-23); https://alembic.sqlalchemy.org/en/latest/sitemap.xml returned nothing; the Redgate sitemap was not opened. A "site search" was approximated with web search queries on the competitor's topic plus reading each index above.
- Demand checks used result lists from the web search tool (Google's own page is not fetchable here) and the Stack Exchange, GitHub and Hacker News public APIs. Page read depth: P = page opened and read from the top, L = entry read inside an opened index, X = extract returned by web search.
- No paid tool and no export beyond the FICTIONAL ones. No search volumes are given anywhere.

## Own inventory summary (partial, based on sample data)

The brief says the blog has 14 posts. 7 blog URLs are known from the sample files; the other 7 are unknown and not listed. Dates are unknown unless stated.

| Known URL | Type | Date / signal (sample) |
|---|---|---|
| /blog/postgres-zero-downtime-migrations | tutorial | `draft-post.md` ("How to run a zero-downtime Postgres migration") looks like this post: published 2024-02-10, updated never (not confirmed). Export: 640 to 410 clicks, position 4.1 to 6.8 |
| /blog/flyway-vs-liquibase | comparison | export: 520 to 260 clicks, position 3.9 to 7.4 |
| /blog/migration-rollback-guide | explainer | export: 300 to 120 clicks, position 5.5 to 11.2 |
| /blog/alembic-autogenerate-pitfalls | troubleshooting | export: 380 to 390 clicks |
| /blog/mysql-online-schema-change | tutorial | export: 210 to 205 clicks |
| /blog/sqlite-migrations-go | tutorial | export: 90 to 95 clicks |
| /blog/lattice-quickstart | docs-style tutorial | export: brand query, position 2.1 to 1.9 |
| /docs/quickstart, /pricing, / | docs, pricing, home | attribution export (last-touch pages) |

## Competitor pages opened (28 rows, 31 pages)

| # | Competitor | Page | Type | Date on page | Depth |
|---|---|---|---|---|---|
| 1 | Atlas | https://atlasgo.io/guides | guides index | not visible | P |
| 2 | Atlas | https://atlasgo.io/blog | blog index | posts dated 2026-11-16 to 2026-12-23 | P |
| 3 | Atlas | https://atlasgo.io/guides/flyway-undo-alternative | comparison guide | date not visible | P |
| 4 | Atlas | https://atlasgo.io/guides/testing/data-migrations | guide (Atlas Pro feature) | date not visible | P |
| 5 | Atlas | https://atlasgo.io/guides/migration-tools/goose-import | migration guide | date not visible | P |
| 6 | Atlas | https://atlasgo.io/guides/migrate-flyway-to-atlas | migration guide | date not visible | P |
| 7 | Atlas | https://atlasgo.io/guides/ci-platforms/github-versioned | CI/CD guide | date not visible | P |
| 8 | Atlas | https://atlasgo.io/guides/testing/github-actions | integration test guide | date not visible | P |
| 9 | Atlas | https://atlasgo.io/guides/drift-detection | guide | date not visible | P |
| 10 | Atlas | https://atlasgo.io/guides/reviewed-approved-migrations | compliance guide | date not visible | P |
| 11 | Atlas | https://atlasgo.io/guides/database-per-tenant/intro | multi-tenant guide | date not visible | P |
| 12 | Atlas | https://atlasgo.io/blog/2026/11/19/software-factory-database | blog | 2026-11-19 | P |
| 13 | Atlas | https://atlasgo.io/blog/2026/12/14/mysql-online-schema-changes | blog | 2026-12-14 | L, X |
| 14 | Atlas | https://atlasgo.io/blog/2026/11/17/atlas-v1-4 | release post | 2026-11-17 | L |
| 15 | Atlas | https://www.atlasgo.io/guides/atlas-vs-flyway | comparison | not visible | X |
| 16 | Atlas | https://atlasgo.io/guides/flyway-vs-liquibase | neutral comparison | not visible | X |
| 17 | Liquibase | https://www.liquibase.com/blog | blog index | posts dated 2026-09-01 to 2026-12-24 | P |
| 18 | Liquibase | https://docs.liquibase.com/community/user-guide-5-0-4/what-automatic-rollbacks-does-liquibase-support | docs | 2026-08-21 | P |
| 19 | Liquibase | https://www.liquibase.com/blog/how-to-validate-and-govern-ai-generated-sql-before-deployment | blog | 2026-11-11 (page fetch returned empty; date from index) | L |
| 20 | Liquibase | https://www.liquibase.com/blog/found-a-cve-in-liquibase-community | blog | 2026-12-09 | L |
| 21 | Liquibase | https://www.liquibase.com/technical-glossary/rollback | glossary | not visible | X |
| 22 | Flyway | https://documentation.red-gate.com/flyway | docs home | 2026-06-26 | P |
| 23 | Flyway | https://documentation.red-gate.com/flyway/flyway-blog | blog index | updated 2025-12-09 | P |
| 24 | Flyway | https://documentation.red-gate.com/flyway/deploying-database-changes-using-flyway/implementing-a-roll-back-strategy | docs | 2026-08-18 | P |
| 25 | Flyway | https://documentation.red-gate.com/flyway/reference/commands/undo | docs (Flyway Teams command) | 2026-12-16 | P |
| 26 | Flyway | https://www.red-gate.com/hub/product-learning/flyway/ | article hub index | not visible | P |
| 27 | Flyway | https://www.red-gate.com/hub/product-learning/flyway/shared-database-blue-green-deployments-in-practice/ | article | date not visible | L |
| 28 | Alembic | https://alembic.sqlalchemy.org/en/latest/ , /cookbook.html , /batch.html , /branches.html | docs (home, cookbook, batch, branches) | version 1.20.1, no date visible | P |

## Gap table

Priority: H, M, L. Effort: S (under a day), M (1 to 3 days), L (more). Demand: visible = at least one result list or public thread in this run shows people asking or publishing on it; weak = one or two signals; unknown = nothing checked. No volumes.

| # | Topic | Competitor and their URL | Their date | Our status | Demand evidence | Effort | Priority |
|---|---|---|---|---|---|---|---|
| G1 | Test migrations in CI (GitHub Actions) | Atlas https://atlasgo.io/guides/testing/github-actions and https://atlasgo.io/guides/ci-platforms/github-versioned | not visible | none in known inventory | visible: result list for "test database migrations in CI" showed https://encore.dev/articles/test-database-migrations, https://www.warpbuild.com/solutions/database-migrations-github-actions, https://postgres.ai/docs/db-migration-checker | M | H |
| G2 | Measure lock cost on production-shaped data before deploy | Atlas https://atlasgo.io/blog/2026/11/19/software-factory-database ; v1.4 profiler listing https://atlasgo.io/blog/2026/11/17/atlas-v1-4 ("In preview"); sitemap entry https://atlasgo.io/changelog/mysql-blocking-changes-checks (L, title only) | 2026-11-19; 2026-11-17; not visible | none in known inventory (shadow run ships in 1.0 per brief) | visible: Show HN items https://news.ycombinator.com/item?id=50678252 (2026-11-28, linked tool page https://orf.github.io/locksmith/ opened), https://news.ycombinator.com/item?id=51086835 (2026-12-28), https://news.ycombinator.com/item?id=50815602 (2026-12-08); Stack Overflow https://stackoverflow.com/questions/79980863 | M | H |
| G3 | Rollback, undo and roll-forward | Flyway https://documentation.red-gate.com/flyway/deploying-database-changes-using-flyway/implementing-a-roll-back-strategy ; Flyway undo https://documentation.red-gate.com/flyway/reference/commands/undo ; Liquibase https://docs.liquibase.com/community/user-guide-5-0-4/what-automatic-rollbacks-does-liquibase-support ; Atlas https://atlasgo.io/guides/flyway-undo-alternative ; Atlas sitemap entry https://atlasgo.io/blog/2024/11/14/the-hard-truth-about-gitops-and-db-rollbacks (L) | 2026-08-18; 2026-12-16; 2026-08-21; not visible; 2024-11-14 (from URL path) | weakness: /blog/migration-rollback-guide exists, position 5.5 to 11.2 in the export | visible: results for "database migration rollback best practices" are dominated by official docs; GitHub issues https://github.com/ariga/atlas/issues/3744 and https://github.com/ariga/atlas/issues/3858 | S | H |
| G4 | Expand and contract with a shared database (blue-green) | Flyway article https://www.red-gate.com/hub/product-learning/flyway/shared-database-blue-green-deployments-in-practice/ | date not visible | none in known inventory (the draft post sample does not mention it) | visible: "postgres zero downtime migration" results include https://encore.dev/articles/zero-downtime-migration and https://aidtoolstack.com/how-it-works/zero-downtime-migrations | M | H |
| G5 | Lattice vs Atlas (and vs Flyway, Liquibase, Alembic) comparison pages | Atlas https://www.atlasgo.io/guides/atlas-vs-flyway ; https://atlasgo.io/guides/flyway-vs-liquibase ; sitemap entries https://atlasgo.io/guides/atlas-vs-alembic and https://atlasgo.io/guides/atlas-vs-liquibase (L) | not visible | partial: /blog/flyway-vs-liquibase exists (traffic halved in the export); no Lattice comparison in known inventory | visible: "flyway alternative" results list tools including Atlas and goose (https://encore.dev/articles/database-migration-tools) | M | H |
| G6 | Backfills and data migrations | Alembic https://alembic.sqlalchemy.org/en/latest/cookbook.html section "Data Migrations - General Techniques"; Atlas https://atlasgo.io/guides/testing/data-migrations | no date visible | none in known inventory | visible: https://ferdousazad.com/blog/postgres-zero-downtime-migrations ("resumable backfills") ranked in the zero-downtime results | M | M |
| G7 | MySQL online schema change with gh-ost and pt-osc | Atlas https://atlasgo.io/blog/2026/12/14/mysql-online-schema-changes ; sitemap entry https://atlasgo.io/changelog/mysql-online-schema-changes (L) | 2026-12-14; not visible | weakness: /blog/mysql-online-schema-change exists, date unknown, stable clicks | visible: results for "gh-ost vs pt-online-schema-change" and https://stackoverflow.com/questions/79980863 | S | M |
| G8 | Checking AI or agent-written migrations | Atlas https://atlasgo.io/blog/2026/11/19/software-factory-database ; Liquibase https://www.liquibase.com/blog/how-to-validate-and-govern-ai-generated-sql-before-deployment ; Flyway hub (title "Safe Database Change at Scale with Flyway Enterprise" on https://www.red-gate.com/hub/product-learning/flyway/) | 2026-11-19; 2026-11-11; not visible | none in known inventory | weak: three of four competitors publish on it, but no search result or thread asking for it was checked | M | M |
| G9 | Review, approval and audit for migrations | Atlas https://atlasgo.io/guides/reviewed-approved-migrations ; Liquibase blog listing "It's Audit Season. Database Audits Shouldn't Test Your Memory." | not visible; 2026-10-27 | none in known inventory (brief says Lattice Cloud has approvals and an audit log) | unknown | M | M |
| G10 | Migrating from golang-migrate, goose or Flyway | Atlas https://atlasgo.io/guides/migration-tools/goose-import ; https://atlasgo.io/guides/migrate-flyway-to-atlas | not visible | none in known inventory | weak: result lists show alternatives pages, no "how to migrate" demand checked. Gated: the brief does not say Lattice has an import path | M | M |
| G11 | Migration version conflicts (multiple heads, duplicate versions) | Alembic https://alembic.sqlalchemy.org/en/latest/branches.html ; Atlas sitemap entry https://atlasgo.io/faq/out-of-order-migrations (L) | no date visible | none in known inventory | weak: https://news.ycombinator.com/item?id=48371215 and https://github.com/pressly/goose/issues/1116 (body read) | S | L |
| G12 | CI guides per platform (GitLab, CircleCI, Jenkins, Bitbucket) | Atlas https://atlasgo.io/guides (CI/CD Platforms section lists 10 guides) | not visible | none in known inventory | unknown | S each | L |
| G13 | Open-source licence comparison | Liquibase blog listing "When Liquibase Community Becomes Critical Infrastructure" (https://www.liquibase.com/blog) | 2026-12-22 | none in known inventory (brief: Lattice core is Apache-2.0) | weak: a search extract says Liquibase Community is under the Functional Source License from 5.0 (https://www.jusdb.com/blog/database-schema-migration-tools); licence text not opened | S | L |

Not counted as gaps (product cannot honestly cover, per the brief):
- Schema drift detection: Atlas https://atlasgo.io/guides/drift-detection and Flyway blog listing "Got Drift? Redgate Flyway now helps you resolve it quicker". The brief lists no drift feature.
- Database-per-tenant rollouts: Atlas https://atlasgo.io/guides/database-per-tenant/intro and the Alembic cookbook multi-tenancy section. Not in the brief.
- Kubernetes and GitOps deploys (Atlas guides index). Not in the brief.
- ClickHouse, Snowflake, Oracle and SQL Server guides. The brief lists PostgreSQL, MySQL and SQLite.

## Top 10 recommendations

Each has a differentiating angle, not only the same topic. Angles use only what the competitor pages above lack or hide.

1. G2, tutorial: "What will this ALTER TABLE lock? Run it on your worst table first." Competitor angle: Atlas ties lock measurement to an agent "software factory", masked production snapshots and an in-preview profiler. Our angle: one engineer, one CLI, ten minutes, and what a sample copy cannot show (an empty dev table always passes; this point is in the FICTIONAL founder transcript). Must not claim the idea is new.
2. G1, tutorial: "Test migrations in GitHub Actions with a shadow copy". Competitor angle: Atlas guides assume Atlas Cloud and lint comments; Atlas's data-migration testing page is marked Atlas Pro. Our angle: a free, copy-paste workflow, with the lock report as a CI artifact.
3. G3, refresh of /blog/migration-rollback-guide: Competitor angle: Flyway's doc says rollback scripts are no substitute for backup and restore and that undo is a Teams command; Liquibase says some changes (dropTable, insert) need hand-written rollback. Our angle: a table of what each tool can and cannot reverse, plus "run the down migration in CI once", with every cell linked to the doc.
4. G4, tutorial: Postgres expand and contract with lock_timeout and a shadow run on the contract step. Competitor angle: Flyway's article is built around Flyway Enterprise. Our angle: tool-neutral SQL first.
5. G5, comparison: "Lattice vs Atlas: when to pick which". Competitor angle: Atlas's comparison pages are one-sided by nature. Our angle: a dated fact table, each fact linked, with a clear "choose Atlas if" section. Facts about Atlas must be re-opened before publishing.
6. G6, tutorial: resumable batched backfills with a row-count check in the shadow copy. Competitor angle: the Alembic cookbook index lists three techniques (small data, separate migration script, online migration); whether any section covers a verification step was not read, so the angle is ours to prove, not a claim about their page.
7. G7, refresh of /blog/mysql-online-schema-change: add a decision table (native online DDL, gh-ost, pt-osc) and say plainly what Lattice does not do for MySQL (the brief does not claim online schema change). Competitor angle: Atlas's post (2026-12-14) is about running these tools inside Atlas.
8. G8, explainer: "Check an agent-written migration before it ships". Competitor angle: Atlas and Liquibase frame it as governance platforms. Our angle: a practical checklist any team can run with a shadow copy; tool-neutral first.
9. G9, tutorial: approvals and the audit log for a 20 to 300 engineer team, using Lattice Cloud (sample price 40 USD per seat per month, pilot 600 USD flat). Competitor angle: Atlas ties it to SOC 2 style compliance and its Schema Registry. Our angle: a walk-through of one approved migration end to end.
10. G10, tutorial: "Move from golang-migrate or goose". Only publish if the product has an import path; confirm with the team first. Competitor angle: Atlas has an import guide for goose (opened) and a golang-migrate guide (listed in its guides index, not opened).

## Not verified

- Competitor sitemap for documentation.red-gate.com was not opened, and the Alembic sitemap returned nothing, so "competitor has no page on X" is not claimed anywhere. Only "competitor has a page" is claimed. The Atlas and Liquibase sitemaps were read only as far as the tool showed them, and sitemap-only pages (marked L) were not opened.
- Page bodies of items marked L or X were not read beyond the listing or extract; the Liquibase AI-SQL post returned an empty body.
- Dates are shown only where visible; Atlas guides and Alembic docs show none.
- Demand is judged from result lists and public threads in this run, not from volumes. G9, G12 and G13 are unknown or weak.
- Whether Atlas's in-preview profiler differs from shadow run in practice: not verified.
- Lattice itself, its features, prices and the draft post identity are FICTIONAL sample facts.
- Facts about competitor licensing (G13) come from a search extract, not from licence files.
