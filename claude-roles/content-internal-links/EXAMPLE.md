# Example run: Internal Links

A recorded run of `/content-internal-links` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Add internal links for our Postgres zero-downtime migration post: what should link to it, and what should it link out to? Use our real site structure.

## The result

# Internal links map: PostgreSQL table locks page (STAND-IN site)

Date: 2026-12-29.

**Stand-in notice.** The Lattice sample site is fictional and does not resolve, so I mapped a real public site as a stand-in: atlasgo.io, target page https://atlasgo.io/guides/postgres/table-locks. This is a method demonstration. These are proposals only; no page was edited. Statements about Atlas pages come from pages I fetched on 2026-12-29.

## Inventory summary
- Source used: https://atlasgo.io/sitemap.xml (fetched, 729 URLs).
- Sections by URL prefix: guides 266, changelog 133, blog 123, faq 48, integrations 32, hcl 19, cloud 14, versioned 13, and smaller groups. There is no `/guides/postgres` hub page in the sitemap.
- Topic of the target: lock modes taken by PostgreSQL schema changes and the lock-safe alternatives. About 2,960 words of body text, so the budget is roughly 9 to 14 contextual links in total; the page already has 23 internal body links, so I propose only 3 more.
- Pages opened and read for sentences: 16 guide, blog and concept pages (listed in the tables).
- Crawl scope for the orphan check: the 26 pages under `/guides/postgres/` (from the sitemap), body text only, sidebar excluded.

## Inbound links (pages that should link to the target)
I confirmed each source page's article body has no existing link to the target (0 occurrences of `table-locks` in the body). Each source page gets one link only.

| # | Source page | Exact sentence (location) | Anchor text | Target URL | Reason |
|---|---|---|---|---|---|
| 1 | https://atlasgo.io/guides/atlas-vs-flyway | "Safety checks." paragraph: "Atlas's analyzers flag destructive, data-dependent, and locking changes both locally and in CI, with custom rules to enforce your own conventions." | locking changes | https://atlasgo.io/guides/postgres/table-locks | A reader comparing tools wants to know what a "locking change" is on Postgres. |
| 2 | https://atlasgo.io/guides/atlas-vs-liquibase | Paragraph describing Atlas's pre-apply checks: "Before applying changes, it runs linting and policy checks to detect destructive operations, table locks, potential constraint violations, and other risks using its analyzers." | table locks | https://atlasgo.io/guides/postgres/table-locks | Explains the risk named in the sentence. |
| 3 | https://atlasgo.io/guides/atlas-vs-alembic | The "analyzers" bullet: "The atlas migrate lint and atlas schema lint commands check migrations for semantic correctness, warn about locking operations, table copies, destructive changes, and incompatible modifications ..." | locking operations | https://atlasgo.io/guides/postgres/table-locks | The same page's comparison table lists built-in safety analysis for Atlas and "Not available" for Alembic; the target shows what the lock check covers. |
| 4 | https://atlasgo.io/atlas-vs-others | Paragraph on migration risks (the section with the "Detect Table Locks" row): "... you can introduce destructive changes, break a data contract with your server or a downstream consumer, lock a table for writes and cause downtime, or trigger a deployment failure ..." | lock a table for writes | https://atlasgo.io/guides/postgres/table-locks | The target documents which statements cause exactly this. |
| 5 | https://atlasgo.io/blog/2026/11/12/postgres-19 | Section "btree_gist indexes on inet and cidr": "Rebuilding an index on a large table blocks writes while it runs." | blocks writes while it runs | https://atlasgo.io/guides/postgres/table-locks | The target has the `CREATE INDEX CONCURRENTLY` alternative. |
| 6 | https://atlasgo.io/blog/2025/04/06/atlas-and-golang-migrate | Section "golang-migrate in Practice": "... even the most experience SQL programmer can make a typo or overlook a potential database lock when writing a migration." (typo is in the source) | potential database lock | https://atlasgo.io/guides/postgres/table-locks | The reader just heard that locks are a risk; the target explains which ones. |

Not proposed: https://atlasgo.io/blog/2026/12/14/mysql-online-schema-changes mentions locks, but it is about MySQL, so a Postgres lock page would lead the reader away from the task.

## Outbound links (from the target to other pages)
Existing body links already cover lint (`/versioned/lint`, `/lint/analyzers`), safe NOT NULL and materialized views, so I propose only gaps.

| # | Source page | Exact sentence (location) | Anchor text | Target URL | Reason |
|---|---|---|---|---|---|
| 1 | https://atlasgo.io/guides/postgres/table-locks | "Get Started with a Coding Agent": "A change that runs instantly on an empty dev database can hold a long lock on a populated table." | empty dev database | https://atlasgo.io/concepts/dev-database | Defines the dev database the reader needs to try a safe run. |
| 2 | https://atlasgo.io/guides/postgres/table-locks | Concurrent index section: "Neither can run in a transaction, so the migration file starts with the atlas:txmode none directive ..." | atlas:txmode none directive | https://atlasgo.io/guides/postgres/versioned-migrations | That page documents the directive (it says a file starting with `-- atlas:txmode none` runs without a transaction, for statements such as `CREATE INDEX CONCURRENTLY`). |
| 3 | https://atlasgo.io/guides/postgres/table-locks | Intro: "... its diff policies plan the lock-safe alternative for you." | diff policies | https://atlasgo.io/guides/postgres/declarative-migrations | That page has a "Lock-Safe Plans" section showing the `concurrent_index` policy. |

Link density: 3 added links on about 2,960 words stays well under 3 to 5 per 1,000 words. Anchors are all different and describe the target.

## Target status check (all opened with a request on 2026-12-29)
| URL | HTTP status | Redirects | Canonical matches |
|---|---|---|---|
| https://atlasgo.io/guides/postgres/table-locks | 200 | 0 | yes (checked tag) |
| https://atlasgo.io/guides/atlas-vs-flyway | 200 | 0 | yes (checked tag) |
| https://atlasgo.io/guides/atlas-vs-liquibase | 200 | 0 | not checked, final URL equals request |
| https://atlasgo.io/guides/atlas-vs-alembic | 200 | 0 | not checked, final URL equals request |
| https://atlasgo.io/atlas-vs-others | 200 | 0 | not checked, final URL equals request |
| https://atlasgo.io/blog/2026/11/12/postgres-19 | 200 | 0 | not checked, final URL equals request |
| https://atlasgo.io/blog/2025/04/06/atlas-and-golang-migrate | 200 | 0 | not checked, final URL equals request |
| https://atlasgo.io/concepts/dev-database | 200 | 0 | yes (checked tag) |
| https://atlasgo.io/guides/postgres/versioned-migrations | 200 | 0 | not checked, final URL equals request |
| https://atlasgo.io/guides/postgres/declarative-migrations | 200 | 0 | not checked, final URL equals request |

## Orphan list
Scope: the 26 pages under `/guides/postgres/`, counting links in article bodies only. "Orphan" means no body link from another page in this set; pages elsewhere on the site may still link to them (not checked).
- https://atlasgo.io/guides/postgres/pg-110
- https://atlasgo.io/guides/postgres/schema-test-template-databases
- https://atlasgo.io/guides/postgres/pgtap-with-atlas
- https://atlasgo.io/guides/postgres/rds-extensions
- https://atlasgo.io/guides/postgres/automatic-migrations (no body link from the other 25 pages; it is a likely entry page)

The target itself is not an orphan: 5 pages in this set link to it in the body (automatic-migrations, declarative-migrations, schema-diff, versioned-migrations and views). Hub suggestion: the sitemap has no `/guides/postgres` index, so a PostgreSQL hub page listing the guides above would give the orphans a body link.

## Copy-ready edit list per source page
- **atlas-vs-flyway**: change "...destructive, data-dependent, and locking changes both locally..." to "...destructive, data-dependent, and [locking changes](https://atlasgo.io/guides/postgres/table-locks) both locally...".
- **atlas-vs-liquibase**: "...detect destructive operations, [table locks](https://atlasgo.io/guides/postgres/table-locks), potential constraint violations...".
- **atlas-vs-alembic**: "...warn about [locking operations](https://atlasgo.io/guides/postgres/table-locks), table copies...".
- **atlas-vs-others**: "...[lock a table for writes](https://atlasgo.io/guides/postgres/table-locks) and cause downtime...".
- **blog/2026/11/12/postgres-19**: "Rebuilding an index on a large table [blocks writes while it runs](https://atlasgo.io/guides/postgres/table-locks)."
- **blog/2025/04/06/atlas-and-golang-migrate**: "...overlook a [potential database lock](https://atlasgo.io/guides/postgres/table-locks) when writing a migration."
- **table-locks (target)**: "...on an [empty dev database](https://atlasgo.io/concepts/dev-database) can hold a long lock..."; "...starts with the [atlas:txmode none directive](https://atlasgo.io/guides/postgres/versioned-migrations)..."; "...its [diff policies](https://atlasgo.io/guides/postgres/declarative-migrations) plan the lock-safe alternative for you."

## For the real Lattice post
When the Lattice blog is live, rerun with its sitemap. The sample Search Console export names two sibling posts that would be inbound candidates, `/blog/flyway-vs-liquibase` and `/blog/alembic-autogenerate-pitfalls` (fictional, cannot be opened, so no sentences were proposed for them).
