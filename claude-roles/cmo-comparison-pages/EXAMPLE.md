# Example run: Comparison Pages

A recorded run of `/cmo-comparison-pages` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write our 'Lattice vs Flyway' comparison page. It has to be fair enough that Redgate would not dispute it, and every competitor fact needs a source.

## The result

# Comparison page draft: Lattice vs Flyway

Checked: 2026-12-29. Lattice facts come from our own product brief (a FICTIONAL test product, not externally verified, never run for this draft). Every Flyway fact below was read on the page linked next to it on 2026-12-29.

## Metadata
- Title (52 chars): Lattice vs Flyway: database migration tools compared
- Description (134 chars): Lattice and Flyway compared on databases, rollback, lock risk, CI, licence and price, with sources and a guide to when to choose each.
- Slug: /compare/flyway
- Internal links: /docs/quickstart, /docs/lock-risk-report, /pricing, /blog (shadow run post, when published), /compare/liquibase, /compare/atlas, /compare/alembic
- FAQ questions: Is Flyway free? Does Flyway support PostgreSQL and MySQL? Can I undo a migration in Flyway? Can I move from Flyway to Lattice without losing history? Does Lattice replace Flyway for non-JVM teams?

---

# Lattice vs Flyway

## The short answer
**Choose Flyway if** you need support for many database engines (it lists 60+), a mature tool with a large community, migrations in SQL plus Java or scripts, or enterprise features such as drift detection and policy-as-code from Redgate, and you are fine requesting a quote for paid editions.
**Choose Lattice if** your databases are PostgreSQL or MySQL, you want a single Go binary, and you value a lock-risk and duration report plus a shadow copy rehearsal before every apply, with open source (Apache-2.0) core and a published per-seat price for the hosted dashboard.
Both are legitimate choices. The table says where each one is stronger.

## Comparison table
Flyway cells cite the page read on 2026-12-29. Lattice cells are from our brief (not externally verified).

| Criterion | Flyway | Lattice | Stronger |
|---|---|---|---|
| Databases supported | "60+ database platforms" for Community ([source](https://www.red-gate.com/products/flyway/community/)); the driver reference lists PostgreSQL, MySQL, Oracle, SQLite, Aurora and others ([source](https://documentation.red-gate.com/flyway/reference/database-driver-reference)) | PostgreSQL, MySQL; SQLite in beta (brief) | Flyway |
| Core licence | Repository licence shown as Apache-2.0 ([source](https://github.com/flyway/flyway)); Community described as "Built on Open Source" ([source](https://www.red-gate.com/products/flyway/community/)) | Apache-2.0 core (brief) | Equal |
| Price | Community "is free" ([source](https://www.red-gate.com/products/flyway/community/)). Enterprise: pages show "Request a quote" and a 28 day free trial ([source](https://www.red-gate.com/products/flyway/enterprise/)); no public price found, so price not verified | Lattice Cloud 40 USD per seat per month; 3 month pilot at flat 600 USD (brief) | Lattice for price transparency; paid scope differs |
| Rollback | `undo` command undoes the latest versioned migration; the docs page is tagged "Flyway Teams" ([source](https://documentation.red-gate.com/flyway/reference/commands/undo)); the Flyway page lists generated undo scripts under Enterprise features ([source](https://www.red-gate.com/products/flyway/)). The pages opened do not list undo for Community; the exact edition mapping is not verified | Automatic rollback when checks fail (brief) | Depends on edition |
| Lock risk analysis before apply | Not found on the pages opened. Enterprise lists "policy-as-code ... detect ... data loss risks" ([source](https://www.red-gate.com/products/flyway/)); a lock report was not verified | Lock risk and estimated duration in `lattice plan` (brief) | Lattice (as claimed; untested here) |
| Rehearsal run in a copy | Docs describe shadow or build environments used when generating migrations ([source](https://documentation.red-gate.com/flyway/flyway-concepts/baselines)); a built-in rehearsal of a pending migration before apply was not verified | Runs the migration in a shadow copy (brief) | Not verified |
| CI/CD use | "Made for CI/CD"; Enterprise lists GitHub, Azure DevOps and Jenkins integrations ([source](https://www.red-gate.com/products/flyway/)) | Single binary fits a CI image (customer statement in a sample, not a public claim) | Flyway (documented) |
| Migration formats | Plain SQL, Java, and scripts such as .py, .sh ([source](https://www.red-gate.com/products/flyway/community/)) | SQL (brief says "write SQL in the new file"; other formats not stated) | Flyway |
| Governance and audit | Enterprise: policy-as-code, drift detection, change history for audit ([source](https://www.red-gate.com/products/flyway/)) | Lattice Cloud: dashboards, approvals, audit log (brief) | Flyway for breadth and drift detection |
| Time to first run | Vendor says "Get up and running in 5 minutes" ([source](https://www.red-gate.com/products/flyway/community/)); the command-line quickstart says about 5 minutes ([source](https://documentation.red-gate.com/flyway/getting-started-with-flyway/quickstart-guides/quickstart-command-line)). Vendor claim, not measured by us | Users report 25 minutes today (brief) | Flyway |
| Maturity and ecosystem | "In continual development since 2010"; repo shows 10.3k stars and 1.6k forks; release 13.15.0 on 16 Dec 2026 ([source](https://github.com/flyway/flyway), [releases](https://github.com/flyway/flyway/releases)) | Seed stage, 1,900 stars (sample numbers) | Flyway |

Flyway is stronger on 6 of these 11 criteria (databases, CI documentation, formats, governance, time to first run, maturity). We think that is accurate and say so.

## Three scenarios
1. **A startup on PostgreSQL only, 5 backend engineers, no DBA.** Both work. If your pain is surprise table locks, try Lattice's plan report on a staging copy. If you already use Flyway and it is quiet, stay.
2. **A platform team on Oracle, SQL Server and PostgreSQL with audit requirements.** Choose Flyway: our brief lists only PostgreSQL, MySQL and SQLite (beta) for Lattice, and Flyway Enterprise lists drift detection, policy-as-code and audit history.
3. **A mid-size company (20 to 300 engineers) on PostgreSQL or MySQL that has had a locking incident.** Pilot Lattice next to Flyway on one team. Judge it by the lock report on your own migrations. Request the Flyway Enterprise trial to compare policy checks fairly.

## Moving from Flyway to Lattice
Flyway-side facts are from opened docs. Lattice-side steps are proposed and UNTESTED because Lattice is a fictional sample here.
1. Know what Flyway holds. Flyway records applied migrations in a schema history table, `flyway_schema_history` by default ([source](https://documentation.red-gate.com/flyway/getting-started-with-flyway)). Keep it: do not drop it during the move.
2. Know your files. A Flyway quickstart migration is a plain SQL file such as `V1__Create_person_table.sql` in a `migrations` folder ([source](https://documentation.red-gate.com/flyway/getting-started-with-flyway/quickstart-guides/quickstart-command-line)). These are plain SQL, so they can stay as history.
3. Treat today's state as the baseline. Flyway docs define a baseline as the state before a tool first runs against an existing database, and say downstream environments should be in sync first ([source](https://documentation.red-gate.com/flyway/flyway-concepts/baselines)). Apply the same idea: make sure test, staging and production are at the same Flyway version before switching.
4. (Untested) Point Lattice at a copy, run `lattice init`, write the next migration with `lattice new`, read `lattice plan`, then `lattice apply` (commands from the sample quickstart).
5. (Untested) Run both tools in parallel on one service for a release cycle before removing Flyway from CI.

## Pricing facts
- Flyway Community: free ([source](https://www.red-gate.com/products/flyway/community/)).
- Flyway Enterprise: "Request a quote", free trial of 28 days ([source](https://www.red-gate.com/products/flyway/enterprise/)). Price not verified.
- Lattice: open source core (Apache-2.0); Lattice Cloud 40 USD per seat per month; 3 month pilot at 600 USD flat (our brief).

## When not to switch
- You use databases Lattice does not support (for example Oracle or SQL Server).
- Flyway already works for your team and you have had no migration incidents.
- You need a mature vendor with commercial support and a large community today.
- You depend on Java-based migrations or Flyway Enterprise drift detection.

## Reported issues (for transparency)
The Flyway public issue tracker shows open reports such as "Command line: validate -outputType=json exits with 0 when validation fails" (#4329, opened 28 Dec 2026) ([source](https://github.com/flyway/flyway/issues)). These are user reports, not confirmed by us, and are normal for an active project. We list one so readers can check the tracker themselves.

## Last checked and corrections
Last checked: 2026-12-29. Found something outdated or wrong? Email [corrections address: to fill] or open an issue at [Lattice repo issues link: to fill] and we will fix it. Flyway is a product of Redgate; we are not affiliated with them.

---

## Facts table with sources (all opened 2026-12-29)
| # | Fact | URL | Date opened |
|---|---|---|---|
| 1 | Flyway Community supports "60+ database platforms"; is free; "Built on Open Source"; "Get up and running in 5 minutes"; plain SQL, Java and script migrations; "In continual development since 2010" | https://www.red-gate.com/products/flyway/community/ | 2026-12-29 |
| 2 | Driver reference lists PostgreSQL, MySQL, Oracle, SQLite, Aurora | https://documentation.red-gate.com/flyway/reference/database-driver-reference | 2026-12-29 |
| 3 | Enterprise features: undo script generation, policy-as-code, drift detection, change history, CI integrations, 60+ engines | https://www.red-gate.com/products/flyway/ | 2026-12-29 |
| 4 | Enterprise: "Request a quote", 28 day free trial; no public price | https://www.red-gate.com/products/flyway/enterprise/ | 2026-12-29 |
| 5 | `undo` command exists; docs page tagged "Flyway Teams" | https://documentation.red-gate.com/flyway/reference/commands/undo | 2026-12-29 |
| 6 | Baseline concept and command; environments should be in sync | https://documentation.red-gate.com/flyway/flyway-concepts/baselines and https://documentation.red-gate.com/flyway/reference/commands/baseline | 2026-12-29 |
| 7 | Schema history table `flyway_schema_history`; quickstart with `V1__...sql` | https://documentation.red-gate.com/flyway/getting-started-with-flyway and the command-line quickstart URL above | 2026-12-29 |
| 8 | Repo: Apache-2.0, 10.3k stars, 1.6k forks; release 13.15.0 (16 Dec 2026); issue #4329 | https://github.com/flyway/flyway , /releases , /issues | 2026-12-29 |
| 9 | Lattice facts | `product-brief.md` (FICTIONAL) | n/a, not externally verified |
| 10 | Flyway lock-risk report, rehearsal run, edition for undo, public Enterprise price | not found on pages opened: not verified | 2026-12-29 |

## Facts to re-verify each quarter
| Fact | Owner | Next check |
|---|---|---|
| Flyway database count and edition feature split (undo, policy, drift) | Product marketing | 2027-03-29 |
| Flyway pricing and trial terms | Product marketing | 2027-03-29 |
| Flyway repo licence, stars, latest release | Developer relations | 2027-03-29 |
| Quickstart timings, ours and theirs (measure both, same machine) | Developer relations | 2027-03-29 |
| Lattice supported databases, price, rollback behaviour | Founder / head of product | Before each release (1.0 first) |

## Appendix: fresh facts opened for sibling pages (/compare/liquibase, /compare/atlas, /compare/alembic), 2026-12-29
Not used in the Flyway page above. Kept so the next three drafts start from verified facts. Anything not listed here is not verified.
| Tool | Fact | URL |
|---|---|---|
| Liquibase | Homepage says "Industry-leading coverage across 70+ databases"; plans (Starter, Team, Business, Enterprise) are "Get a Quote" on the pricing page; Starter is for companies under 1B USD revenue | https://www.liquibase.com/ , https://www.liquibase.com/pricing |
| Liquibase | GitHub repo shows 5.7k stars | https://github.com/liquibase/liquibase |
| Atlas | Homepage: "Atlas is Terraform for databases"; flags "data loss, locks, and breaking changes"; pricing page: Starter free, Pro 9 USD per developer per month plus usage, Enterprise custom | https://atlasgo.io/ , https://atlasgo.io/pricing |
| Atlas | GitHub repo: Apache-2.0, 8.9k stars | https://github.com/ariga/atlas |
| Alembic | "a lightweight database migration tool for usage with the SQLAlchemy Database Toolkit for Python"; docs version 1.20.1 | https://alembic.sqlalchemy.org/en/latest/ |
| Alembic | GitHub repo: MIT license, 4.5k stars | https://github.com/sqlalchemy/alembic |

Note for the Atlas page: Atlas already markets migration safety checks for locks, so a "lock risk" claim for Lattice cannot be presented as unique there.
