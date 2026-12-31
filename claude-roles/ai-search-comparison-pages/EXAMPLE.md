# Example run: Comparison Pages

A recorded run of `/ai-search-comparison-pages` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write our 'Lattice vs Flyway' comparison page. Flyway is the rival named most in our logs. Research Flyway fresh from its own docs; be fair.

## The result

# Lattice vs Flyway: which database migration tool fits your team?

> Test note: Lattice is FICTIONAL (product-brief.md), so every Lattice cell below is "per brief" and cannot be checked on a public page. Flyway facts come only from pages opened on 2026-12-29. Last verified: 2026-12-29. Spotted an error? Email [contact address: team to fill in] or open an issue at [repo link: team to fill in].

## Summary
Choose Flyway when you want a mature, plain-SQL migration runner with a free Community edition and wide database support. Choose Lattice when you run PostgreSQL or MySQL and want each migration rehearsed in a shadow copy, with lock risk and duration estimates, before it is applied. Lattice details are per its brief.

## Decision table
Edition compared for Flyway: Community (the free one a 20 to 300 engineer team would try first). Paid-tier features are listed separately, with the edition named. "Per brief" means the fictional Lattice brief.

| Criterion | Lattice | Flyway |
|---|---|---|
| Category and workflow | Database migration CLI that plans, rehearses in a shadow copy, then applies (per brief) | Migration tool that runs versioned and repeatable SQL migrations in order. Versioned migrations are applied once, tracked in the flyway_schema_history table with a checksum. Source: https://documentation.red-gate.com/flyway/flyway-concepts/migrations/versioned-migrations |
| Licence and openness | Core is Apache-2.0 (per brief). Lattice Cloud is paid | Open-source repo licensed Apache-2.0 (https://github.com/flyway/flyway). Redgate describes Flyway Community as free and built on open source (https://www.red-gate.com/products/flyway/community/). Editions beyond Community: see Pricing row |
| Databases | PostgreSQL and MySQL; SQLite in beta (per brief) | Redgate lists 60+ database platforms for Community (https://www.red-gate.com/products/flyway/community/). The docs list PostgreSQL and MySQL variants (https://documentation.red-gate.com/flyway/getting-started-with-flyway/system-requirements/supported-databases-and-versions). The GitHub README lists SQLite (https://github.com/flyway/flyway) |
| Pre-apply safety check | Shadow-copy run with lock risk and duration estimate. The "shadow run" feature is planned for 1.0, six weeks away (per brief) | Enterprise: change reports showing what will change on the target before a migration runs (https://www.red-gate.com/products/flyway/enterprise/). Community: not verified |
| Behaviour when a migration fails | Automatic rollback if checks fail (per brief; mechanism needs team confirmation) | Flyway's undo docs say undo migrations assume the whole migration succeeded and do not help when a migration fails part way on a database without DDL transactions (https://documentation.red-gate.com/flyway/flyway-concepts/migrations/undo-migrations). Whether Flyway wraps PostgreSQL migrations in a transaction: not verified |
| Undo scripts | Not stated in brief: not verified | The undo page is marked "EDITION: TEAMS" and its example shows hand-written scripts named with a U prefix (same URL as above). The Enterprise page describes auto-generated undo scripts (https://www.red-gate.com/products/flyway/enterprise/) |
| Drift detection | Not in brief: not verified | Flyway docs describe drift analysis (https://documentation.red-gate.com/flyway/flyway-concepts/drift-analysis). The Enterprise page lists drift detection. Edition for the docs feature: not stated on the page opened |
| Pricing | Open source core free. Lattice Cloud 40 USD per seat per month. 3-month pilot at flat 600 USD (per brief) | Community is free (https://www.red-gate.com/products/flyway/community/). Enterprise: I found no public price on the Redgate pages opened. Third-party comparison says it is by quote (https://www.bytebase.com/blog/bytebase-vs-flyway/). The same third-party page says Redgate's product and pricing pages list only Community and Enterprise. I did not confirm that on a Redgate pricing page |
| Maturity | Seed stage, 3 people, 11 design partners, 1,900 GitHub stars (sample numbers) | Redgate says "industry-proven since 2010" (https://www.red-gate.com/products/flyway/community/). The GitHub repo shows 10.3k stars on the day opened (https://github.com/flyway/flyway) |
| Time to first run | About 25 minutes today, reported by users (per brief) | Not verified. No page opened measured it |

## When Flyway is the better choice
- You need a database other than PostgreSQL, MySQL or SQLite. Redgate lists 60+ platforms; Lattice supports two plus a beta (per brief).
- You want a long-established tool with a large user base and a free edition. Flyway's repo shows 10.3k GitHub stars and Redgate cites use since 2010, against Lattice's 3-person seed team.
- Your team wants plain SQL scripts and nothing more. Redgate says Flyway uses "just plain SQL" (https://www.red-gate.com/products/flyway/community/).
- You need vendor-backed enterprise governance. The Enterprise page lists policy-as-code, drift detection and an audit trail (https://www.red-gate.com/products/flyway/enterprise/). Lattice Cloud offers hosted dashboards, approvals and an audit log (per brief).

## When Lattice is the better choice
- You run PostgreSQL or MySQL and want to see lock risk and estimated duration before applying. This is the core of Lattice's design (per brief). The shadow run feature ships with 1.0, so confirm release status before relying on it.
- You want a single Go binary with an Apache-2.0 core (per brief).
- You prefer a flat, public price: 40 USD per seat per month for Cloud, or a 600 USD 3-month pilot (per brief).
- Honest limits: Lattice is early. It has few supported databases, a small team and a 25-minute quickstart (per brief).

## Migration note
Not verified. Neither the brief nor the Flyway pages opened describe an importer from Flyway's V-prefixed SQL files into Lattice. The team should say whether one exists before this section is published. Flyway migrations are plain SQL files named like V001__description.sql (see the versioned migrations page above), which may be reusable, but that is not confirmed.

## What buyers weigh (research for criteria)
- Independent comparison: https://butlermindhub.com/blogs/atlas-vs-flyway-vs-liquibase lists workflow style (versioned or declarative), rollback, drift detection, licensing and CI setup.
- Independent comparison: https://www.bytebase.com/blog/bytebase-vs-flyway/ compares migration workflow, SQL review, approval, rollback, drift detection and pricing. It notes that Redgate's licensing docs still name a Teams edition (per that page), so the edition lineup should be confirmed with Redgate.
- Community thread: https://news.ycombinator.com/item?id=37755242 (2023): a user asks for a simple SQL-based migration tool for PostgreSQL. This shows the "simple SQL runner" need Flyway serves.

## Sources and access dates (all opened 2026-12-29)
- https://www.red-gate.com/products/flyway/
- https://www.red-gate.com/products/flyway/community/
- https://www.red-gate.com/products/flyway/enterprise/
- https://github.com/flyway/flyway
- https://documentation.red-gate.com/flyway/flyway-concepts/migrations/undo-migrations
- https://documentation.red-gate.com/flyway/flyway-concepts/migrations/versioned-migrations
- https://documentation.red-gate.com/flyway/flyway-concepts/drift-analysis
- https://documentation.red-gate.com/flyway/getting-started-with-flyway/system-requirements/supported-databases-and-versions
- https://www.bytebase.com/blog/bytebase-vs-flyway/
- https://butlermindhub.com/blogs/atlas-vs-flyway-vs-liquibase
- https://news.ycombinator.com/item?id=37755242

## Editor notes
Unverified cells: Flyway Community pre-apply safety checks, Flyway transaction default on PostgreSQL, Flyway time to first run, Flyway Enterprise price, drift-analysis edition, and Lattice undo and drift capabilities.

Team must confirm: every "per brief" Lattice claim; whether Lattice rollback uses PostgreSQL transactions; whether a Flyway importer exists; the "shadow run" release date; the contact link for corrections; and that Flyway's edition lineup is current. The Redgate product pages opened show Community and Enterprise, while the docs still mark undo as a Teams feature.

Fetch note: some Flyway documentation URLs (for example the migration transactions page) returned 404 and were not used.

Not run: no live queries to ChatGPT, Claude or Perplexity.
