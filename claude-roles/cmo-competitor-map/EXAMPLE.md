# Example run: Competitor Map

A recorded run of `/cmo-competitor-map` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are about to write comparison pages and sales call prep for Lattice 1.0. Map our competitors properly: Flyway, Liquibase, Atlas, Alembic. I only want facts from their pages. Tell me where we should position.

## The result

# Competitor map: database schema migration tooling (Lattice)

## Scope and date
Research date: **2026-12-29**. Competitors: Flyway (Redgate), Liquibase, Atlas (Ariga), Alembic (SQLAlchemy). Our row uses the FICTIONAL Lattice brief, so every Lattice cell is "self-reported (sample)". Step 2 (add unnamed competitors): I did not run a "<category> alternatives" search, so no extra competitor was added. A job-post search in the same session returned Flyway, Liquibase, Atlas and others such as pgroll, sqitch, Prisma Migrate and migra, but those mentions came from a synthesized search answer and not from a page I opened, so they are not verified and not added.

## Comparison table
Source numbers refer to the Sources list. "V" = verified from that source on the date above.

| Attribute | Lattice (sample) | Flyway | Liquibase | Atlas | Alembic |
|---|---|---|---|---|---|
| Category | Open source CLI plus hosted Cloud | Open source core plus commercial Enterprise (V, 1, 2) | Community edition plus commercial "Liquibase Secure" platform (V, 5, 6) | Open source CLI plus paid Atlas Pro and Enterprise cloud (V, 9, 10) | Library/tool for SQLAlchemy users (V, 13) |
| Licence | Apache-2.0 (self-reported) | Apache License 2.0 per GitHub (V, 3) | GitHub shows "Other" (V, 7); terms not verified | Apache License 2.0 per GitHub (V, 11) | MIT per GitHub (V, 14) |
| Language | Go (self-reported) | Java (V, 3) | Java (V, 7) | Go (V, 11) | Python (V, 14) |
| Databases | PostgreSQL, MySQL, SQLite beta (self-reported) | "60+ database platforms" (V, 2) | "70+ databases" (V, 6) | Lists PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, Snowflake and more (V, 9) | Whatever SQLAlchemy supports; list not verified |
| Pricing | OSS core free; Cloud 40 USD/seat/month; pilot 600 USD (self-reported) | Community page shows no price; Enterprise page says "Get in touch" (V, 2, 4). Price not verified | Starter, Team, Business, Enterprise all "Get a Quote"; each plan "requires a Professional Services package" (V, 6) | Starter free; Pro "$9 per developer, per month plus usage based pricing for CI/CD pipelines and databases"; Enterprise custom (V, 10) | No pricing page found; library only. Not verified |
| Main claim | Safe migrations with shadow run (self-reported) | "Govern every database change from policy to production" (meta description, V, 1); Community: "Database migrations made easy" (V, 4) | "Govern Every Database Change. Human or AI." (V, 5) | "The safest way to change a database." "Atlas is Terraform for databases." (V, 9) | "a lightweight database migration tool for usage with the SQLAlchemy Database Toolkit for Python" (V, 13) |
| Latest release seen | not applicable | Flyway 13.15.0, date not verified (V, 8) | Nightly build 2026-12-28 pre-release (V, 8b); stable release date not verified | v1.4.0; Atlas blog dated 2026-11-17 announces v1.4 (V, 9, 12) | 1.20.1 (V, 13, 15); date not verified |
| Getting-started time claim | 25 min today (sample) | "Get up and running in 5 minutes" (V, 4) | not verified | "This guide takes about 5 minutes." (V, 12) | not verified |

Pages that did not work as asked: the Flyway "editions" URL (https://www.red-gate.com/products/flyway/editions) redirected to the Enterprise overview, so it is not a pricing page. Alembic has no pricing page.

## Per-competitor notes

### Flyway
- Wins when: the team wants plain SQL versioned migrations, a huge database list, and an established vendor.
- Loses when: the team wants a pre-merge rehearsal on a shadow copy and a free, single binary without a JVM; governance features sit in Enterprise with no public price.
- Weaknesses (from the open issues page, 10266-star repo, https://github.com/flyway/flyway/issues, opened 2026-12-29): issue #4329 "Command line: `validate -outputType=json` exits with 0 when validation fails"; issue #4311 "Docker images ship OpenJDK runtimes affected by CVE-2026-114938" (title as shown). Two items, not enough to call a trend.

### Liquibase
- Wins when: a regulated enterprise needs 70+ databases, governance and vendor SLAs.
- Loses when: a small team needs a price before a sales call; every plan is "Get a Quote" and requires Professional Services per the page.
- Weaknesses (https://github.com/liquibase/liquibase/issues, 190 open results): #8268 "Can not create a BIT(1) column in MySQL with Liquibase anymore"; #8226 "Regression: TIMESTAMP(9) generates invalid SQL for Apache Derby in Liquibase 5.0.4". Both are regressions reported by users, titles as shown.

### Atlas
- Wins when: the team wants declarative schema-as-code ("Terraform for databases"), ORM integration and a visible price ($9 per developer per month for Pro).
- Loses when: the team needs imperative, hand-written versioned SQL only and no cloud login for CI features (not verified whether login is needed; the Pro plan links to a signup page).
- Weaknesses (https://github.com/ariga/atlas/issues, opened): #3849 "Community build silently ignores `renamed_from`... a declared rename is planned as DROP + ADD and the data are lost"; #3858 "migrate diff: reverse (down) file drops a column before a CHECK constraint that references it, so rollback fails on PostgreSQL". Note: Atlas markets planning and flagging of data loss and locks on its home page, which overlaps with Lattice's claim.

### Alembic
- Wins when: the app is Python and SQLAlchemy and autogenerate from models is the workflow.
- Loses when: the team is polyglot or wants lock-risk analysis and rollback checks; the tool is scoped to SQLAlchemy.
- Weaknesses (https://github.com/sqlalchemy/alembic/issues, 107 open results): #1900 "batch_alter_table recreate on PostgreSQL fails or breaks the identity sequence for Identity columns"; #1893 "descriptive revision identifiers fail with a confusing database truncation error" (version_num is String(32)).

## Where we position
Differentiator (one): a pre-apply rehearsal in a shadow copy that reports lock risk and estimated duration and rolls back automatically, shipped as one Go binary. This is credible only if the 1.0 "shadow run" demo shows it in under two minutes. Caveat: Atlas's homepage states it "plans and tests every change and flags data loss, locks, and breaking changes", so the unique part has to be the shadow-copy execution and automatic rollback, not lock detection alone. That claim is not verified against Atlas docs.

## What we concede
1. Database breadth: Flyway lists 60+ and Liquibase 70+ platforms against Lattice's two plus SQLite beta. Concede it, because the ICP is Postgres and MySQL backend teams.
2. Governance and compliance depth (policy as code, SSO, 24/7 SLAs): Liquibase and Flyway Enterprise and Atlas Enterprise advertise these; Lattice Cloud has approvals and audit log only. Concede it for regulated enterprises.

## Battlecard one-liners
- "We use Flyway": "Great for plain SQL history. We add a rehearsal on a shadow copy before apply. Keep Flyway's habits, test the risky ones with us." (Wording is a suggestion, validate with a real prospect.)
- "We use Liquibase": "Fine if you need 70+ databases and a vendor SLA. If you run Postgres or MySQL and want a price you can see, compare 40 USD per seat per month on our page."
- "We use Atlas": "Atlas is strong on schema-as-code. Ask them to show a rollback after a failed check on a shadow copy, then show ours." (Do this only after verifying Atlas behaviour.)
- "We use Alembic": "Keep Alembic for model autogenerate; use us to check lock risk before the migration reaches production."

## Sources (URL, opened 2026-12-29)
1. https://www.red-gate.com/products/flyway/
2. https://www.red-gate.com/products/flyway/editions (redirected to Enterprise overview)
3. https://github.com/flyway/flyway
4. https://www.red-gate.com/products/flyway/community/
5. https://www.liquibase.com/
6. https://www.liquibase.com/pricing
7. https://github.com/liquibase/liquibase
8. https://github.com/flyway/flyway/releases ; 8b. https://github.com/liquibase/liquibase/releases
9. https://atlasgo.io/
10. https://atlasgo.io/pricing
11. https://github.com/ariga/atlas
12. https://atlasgo.io/getting-started ; releases https://github.com/ariga/atlas/releases
13. https://alembic.sqlalchemy.org/en/latest/
14. https://github.com/sqlalchemy/alembic
15. https://alembic.sqlalchemy.org/en/latest/tutorial.html ; https://github.com/sqlalchemy/alembic/releases
Issue pages: https://github.com/flyway/flyway/issues, https://github.com/liquibase/liquibase/issues, https://github.com/ariga/atlas/issues, https://github.com/sqlalchemy/alembic/issues

## Not verified list
Flyway price and edition tiers; Liquibase licence terms and stable release date; Flyway, Alembic and Atlas release dates; Alembic supported database list and getting-started time; whether Atlas CI features need a cloud login; any Atlas claim about shadow-copy rollback; competitors beyond the four named.
