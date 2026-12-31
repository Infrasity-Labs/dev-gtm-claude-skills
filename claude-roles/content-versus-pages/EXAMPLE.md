# Example run: Versus Pages

A recorded run of `/content-versus-pages` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We sell Lattice, a database migration CLI. People search 'lattice vs flyway' and 'flyway alternative postgres'. Write the Lattice vs Flyway comparison page for our site. It has to be fair enough that Redgate would not be able to call out a wrong fact. Output the draft plus the facts sheet.

## The result

# Versus page draft: Lattice vs Flyway

Research date: 2026-12-29. Lattice is a FICTIONAL product used for testing; every Lattice statement is "based on sample data" from `product-brief.md`. Flyway statements come only from pages opened in this run (URLs in the facts sheet).

## Title

Lattice vs Flyway: which database migration tool fits your team?

## Meta description

Lattice and Flyway compared on databases, rollback, previews, editions and price, with the cases where Flyway is the better choice. Researched 2026-12-29, sources linked.

## Page draft

### Summary

Flyway is a long-running migration runner with support for 50+ databases and paid editions that add undo, dry runs and governance. Lattice is a smaller Go CLI for PostgreSQL and MySQL that plans a migration, runs it in a shadow copy, shows lock risk and applies it with automatic rollback if checks fail.

Disclosure: this page is published by the makers of Lattice. We list where Flyway is the better choice, and every Flyway fact has a source and a date.

### Who should choose which

| If you... | Choose |
|---|---|
| Run Oracle, SQL Server, Snowflake or any database outside PostgreSQL and MySQL | Flyway |
| Are a JVM shop that wants Maven, Gradle or Spring Boot integration | Flyway |
| Need policy-as-code, drift detection or an audit trail from a vendor with paid support | Flyway Enterprise (price: not verified, see below) |
| Run PostgreSQL or MySQL and want a lock-risk estimate and a shadow-copy run before you apply | Lattice |
| Want a single Go binary and an open source core (Apache-2.0) | Lattice, or the Flyway open source repo (Apache License 2.0 per its GitHub page; the license of Redgate's separate Community edition was not checked) |
| Want hosted approvals and an audit log on top of an open source CLI | Lattice Cloud (sample price below) |

### Comparison table (edition compared: free open source core of each)

| Dimension | Lattice (sample data) | Flyway (columns from Redgate's feature summary are the Community edition, page last updated 2026-12-15) |
|---|---|---|
| License of the open source repo | Apache-2.0 | Apache License 2.0 for github.com/flyway/flyway. Redgate's README says its Community and Enterprise editions "are not part of the Flyway open source project", so this license line is for the OSS repo only |
| Databases | PostgreSQL, MySQL; SQLite in beta | 50+ listed in the repo README, including PostgreSQL, MySQL, SQLite |
| Undo / rollback | Automatic rollback if checks fail (per the brief; docs link needed) | Undo migrations are not listed for Community; listed for Teams and Enterprise |
| Preview of the SQL before applying | Plans a migration and runs it in a shadow copy (per the brief) | "Dry Run Script" and "Preview deployment script" are not listed for Community; listed for Teams and Enterprise |
| Language / install | Go, single binary | Java project; page states "Java 7+ and your JDBC driver" for the library route and offers a command line tool for non-JVM users |
| Paid tier | Lattice Cloud, 40 USD per seat per month (plan name: Lattice Cloud; sample, 2026-12-29); 3-month pilot at a flat 600 USD | Flyway Enterprise (and Teams in the Redgate docs); price not verified |

### Databases and platforms

Flyway's repository README says it "Supports 50+ DBMS", naming Oracle, SQL Server, MySQL, PostgreSQL, MariaDB, MongoDB, Snowflake, BigQuery and SQLite among others. Redgate's Community page says "60+ database platforms". The two Redgate pages use different counts, so this page says "50+" and cites the README. Lattice supports PostgreSQL and MySQL, with SQLite in beta (sample data). If your estate is wider than that, Flyway fits and Lattice does not.

### Rollback and previews

Redgate's feature summary (last updated 15 December 2026) shows undo migrations and the dry-run script as available in Flyway Teams and Flyway Enterprise and not in Community. That means on the free edition, a rollback is a new migration you write yourself, or you move to a paid edition. Lattice's brief says it applies a migration with automatic rollback if checks fail and runs it in a shadow copy first (sample data). We have not shown a Lattice docs page for that behaviour on this draft, so treat it as the maker's description until the docs link is added.

### Safety and governance

Flyway Enterprise lists policy-as-code, drift detection, a deployment audit trail and script validation against a shadow database (Redgate features page, opened 2026-12-29). Lattice reports lock risk and an estimated duration before applying (sample data). These are different scopes: Flyway Enterprise is a governance platform, Lattice is a focused pre-apply check. We make no claim that one catches more problems than the other because we have no benchmark.

### Maturity

Redgate describes Flyway as "In continual development since 2010". The GitHub repo showed 10,266 stars and 1,638 forks when opened on 2026-12-29, and the Community page lists release Flyway 13.15.0 dated Dec 16, 2026. Lattice has 1,900 GitHub stars and 11 design partners (sample numbers). If you need a vendor with years of enterprise deployments, that favours Flyway.

### Where Flyway is the better choice

- You use databases beyond PostgreSQL and MySQL.
- You are on the JVM and want Maven, Gradle or Spring Boot plugins (listed in Redgate's feature summary).
- You need paid vendor support, policy checks, drift detection or an audit trail from a large vendor.
- You want a tool with a longer track record: in development since 2010 per Redgate.

### Migration notes

We have not verified a Flyway-to-Lattice migration path, and we do not claim one. If you move, keep your existing versioned SQL files and test them in a copy of your database first. Flyway's baseline command exists in all editions (feature summary), which helps if you plan to run both side by side during a trial.

### Call to action

Try Lattice on a copy of one real migration: run the plan, read the lock-risk report, and compare it with what you do today. Lattice Cloud has a 3-month pilot at a flat 600 USD (sample price) if your team wants approvals and an audit log.

## Facts sheet (all URLs opened 2026-12-29)

| # | Fact | Edition | Source URL | Quote |
|---|---|---|---|---|
| 1 | Flyway repo license | OSS repo | https://github.com/flyway/flyway | "License: Apache License 2.0" |
| 2 | Databases | OSS repo | https://github.com/flyway/flyway | "Supports 50+ DBMS, including: Oracle, SQL Server, MySQL, PostgreSQL, MariaDB, MongoDB, Snowflake, Google BigQuery ... SQLite" |
| 3 | Databases, second count | Community | https://www.red-gate.com/products/flyway/community/ | "With support for 60+ database platforms" |
| 4 | Community is free; Enterprise exists | Community | https://www.red-gate.com/products/flyway/community/ | "Redgate Flyway Community is free" |
| 5 | Undo not in Community | Community vs Teams vs Enterprise | https://documentation.red-gate.com/flyway/learn-more-about-flyway/feature-summary | Row "Undo migrations": blank for Flyway Community, check for Flyway Teams and Flyway Enterprise. Page text: "Page last updated 15 December 2026" |
| 6 | Dry run and preview not in Community | Community vs Teams vs Enterprise | same URL | Rows "Dry Run Script" and "Preview deployment script": blank for Community, check for Teams and Enterprise |
| 7 | Enterprise governance features | Enterprise | https://www.red-gate.com/products/flyway/features/ | "95+ rules enforced automatically on every change in CI"; "Drift detection"; "Complete deployment audit trail" |
| 8 | Script validation on shadow database (Enterprise) | Enterprise | https://www.red-gate.com/products/flyway/features/ | "Scripts are built and verified against a shadow database before saving." |
| 9 | Maturity | Community page (engine release) | https://www.red-gate.com/products/flyway/community/ | "In continual development since 2010"; listing "Release: Flyway 13.15.0 ... Dec 16, 2026" |
| 10 | Repo size | OSS repo | https://github.com/flyway/flyway | "Stars: 10266 · Forks: 1638" |
| 11 | Plain SQL | Community | https://www.red-gate.com/products/flyway/community/ | "Version control your plain SQL scripts. No proprietary XML formats, no lock-in." |
| 12 | Java requirement text | Community | https://www.red-gate.com/products/flyway/community/ | "All you need is Java 7+ and your JDBC driver"; and "For non-JVM users and environments without build tools" with a command line example |
| 13 | Maven and Gradle | All editions | https://documentation.red-gate.com/flyway/learn-more-about-flyway/feature-summary | Rows "Maven plug-in" and "Gradle plug-in" checked for all editions |
| 14 | Lattice facts | Open source core and Lattice Cloud | product-brief.md | Sample, fictional; no URL |

Reviewed for context (opened, not used as a source of Flyway facts): https://encore.dev/articles/database-migration-tools, https://andrew.ooo/answers/flyway-vs-liquibase-vs-atlas-vs-dbmate-database-migrations-2026, https://awesome-alternatives.com/alternatives/flyway, https://www.farasat.me/blog/database-migration-tools, https://goodlisticle.com/blog/database-schema-management-software, https://dupple.com/learn/best-database-migration-tools. What they omit: none tests a Lattice-style shadow run; two of them (goodlisticle, dupple) rank Flyway first; those two say Flyway Teams is closed or gone, which conflicts with Redgate's own docs still listing it (the primary source is used here).

## Not verified

- Price of Flyway Teams and Flyway Enterprise: the pricing URL opened returned the Enterprise overview with "Get in touch" and no list price. Not stated on this page.
- Whether Flyway Teams is still sold to new customers (a third-party page says it is closed to new buyers; Redgate's doc page still lists it).
- Flyway Community lock-risk analysis: not looked for in docs beyond the feature summary. No claim made.
- Lattice docs links for rollback, shadow run and supported databases: no docs in sample files. Also unclear from the brief whether "shadow run" ships today or in 1.0, which is six weeks away. Confirm with the founder before publishing.
- Conflict between Redgate pages on database count (README says 50+, Community page says 60+): the lower number is used.
- Any speed or performance comparison: no benchmark exists, none claimed.
