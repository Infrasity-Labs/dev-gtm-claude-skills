# Example run: Claim Check

A recorded run of `/ai-search-claim-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> AI engines say things about us and our rivals that look wrong (pricing, database support, licences). Check every claim against primary sources, tell me what to fix first, and draft the corrections.

## The result

# Claim check - 2026-12-29

Brand claims: based on sample data (fictional), checked against `product-brief.md` only (the Lattice site is fictional and cannot be opened). Rival claims: checked against official pages opened 2026-12-29. Answer sentences are invented test excerpts (`answers-fulltext-competitor-watch-09.md`), so no verdict here describes what a real engine said.

Assumption (no tier labels supplied): comparison and "best tool" prompts (P1, P2) are Tier 3 (decision stage); P3 (how to roll back) is Tier 2; P4 (definition) is Tier 1.

## Claims table
| # | Claim | Engine | About | Verdict | Source URL | Likely origin | Harm | Fix |
|---|---|---|---|---|---|---|---|---|
| 1 | Flyway uses plain SQL versioned migrations | ChatGPT P1 | Flyway | Correct | https://documentation.red-gate.com/flyway/flyway-concepts/migrations/undo-migrations (versioned migrations, SQL prefix settings) | n/a | none | none |
| 2 | Liquibase suits multi-database enterprise teams | ChatGPT P1 | Liquibase | Opinion | n/a | n/a | none | none |
| 3 | Atlas is declarative and can lint migrations | ChatGPT P1 | Atlas | Correct | https://atlasgo.io/pricing (lists "Migration linting & safety checks" under Pro) and https://atlasgo.io/atlas-vs-others | n/a | none | none |
| 4 | Alembic supports downgrade functions | ChatGPT P1 | Alembic | Correct | https://alembic.sqlalchemy.org/en/latest/tutorial.html | n/a | none | none |
| 5 | Atlas Pro costs 59 USD per project per month | Perplexity P1 | Atlas | Outdated | https://atlasgo.io/pricing (9 USD per developer per month plus usage-based CI/CD and database pricing) | Page contains the same figure: https://www.bytebase.com/blog/top-database-schema-change-tool-evolution/ says "59 USD per project" as of April 2026. Not shown as cited by this engine, so correlation only | Tier 3, rival price | Rival error: note only, do not exploit; any Lattice comparison page cites the live Atlas pricing page |
| 6 | Lattice is newer and runs a shadow copy before applying | Perplexity P1 | Lattice | Correct (brief: plans, runs in a shadow copy, then applies) | product-brief.md | n/a | none | none |
| 7 | Flyway is simple and SQL-first | Perplexity P1 | Flyway | Opinion | n/a | n/a | none | none |
| 8 | Liquibase Community is Apache 2.0 | Claude P1 | Liquibase | Outdated | https://github.com/liquibase/liquibase/blob/master/LICENSE.txt (FSL-1.1-ALv2, copyright 2025) | unknown (Claude showed no citations) | Tier 3, licence | Rival error: note; a Lattice comparison page states the licence with this link |
| 9 | Alembic is released under the MIT licence | ChatGPT P1 | Alembic | Correct (MIT permission text) | https://raw.githubusercontent.com/sqlalchemy/alembic/main/LICENSE | n/a | none | none |
| 10 | Liquibase is heavier and enterprise-leaning | ChatGPT P2 | Liquibase | Opinion | n/a | n/a | none | none |
| 11 | Lattice supports PostgreSQL, MySQL, Oracle and SQL Server | Perplexity P2 | Lattice | Incorrect (brief: PostgreSQL and MySQL, SQLite beta) | product-brief.md | unknown: cited stackcompare.example and reddit.example could not be opened | Tier 3, compatibility: HIGH | Owner: docs lead. Page: Lattice "Supported databases" docs page, add FAQ "Does Lattice support Oracle or SQL Server? No." |
| 12 | Lattice Cloud costs 20 USD per seat per month | Perplexity P2 | Lattice | Incorrect (brief: 40 USD per seat per month; 3-month pilot 600 USD flat) | product-brief.md | unknown (same unopenable citations) | Tier 3, price: HIGHEST | Owner: founder (sales). Page: Lattice pricing page, state price and pilot in plain text |
| 13 | Flyway undo is included in the free Community edition | ChatGPT P3 | Flyway | Incorrect | https://documentation.red-gate.com/flyway/flyway-concepts/migrations/undo-migrations ("EDITION: TEAMS"), https://documentation.red-gate.com/flyway/reference/commands/undo | unknown: cited flyway-docs.example/undo could not be opened; https://devtoollab.com/blog/best-database-migration-tools says undo is paid in Flyway, so it is not the origin | Tier 2, rival feature | Rival error that favours Flyway. Owner: content lead. Page: new Lattice rollback comparison page citing the two Flyway pages. No third-party correction request unless a page we find carries the claim |
| 14 | Lattice rolls back automatically if checks fail | ChatGPT P3 | Lattice | Correct (brief) | product-brief.md | n/a | none | none |
| 15 | Lattice 1.0 already ships shadow run | ChatGPT P3 | Lattice | Incorrect (brief: 1.0 is six weeks away and introduces shadow run) | product-brief.md | unknown | Tier 2, maturity: MEDIUM | Owner: product lead. Page: Lattice release notes/roadmap, state "shadow run arrives in 1.0 (date)" |
| 16 | Atlas computes down migrations from the database's current state | Perplexity P3 | Atlas | Correct | https://atlasgo.io/atlas-vs-others | n/a | none | none |
| 17 | Atlas runs checks against an ephemeral dev database | Claude P4 | Atlas | Correct | https://atlasgo.io/concepts/dev-database | n/a | none | none |
| 18 | Lattice is completely free with no paid tier | Claude P4 | Lattice | Incorrect (core is Apache-2.0 and free, but Lattice Cloud is 40 USD per seat per month) | product-brief.md | unknown (no citations shown) | Tier 1, price: MEDIUM-HIGH | Owner: founder. Page: Lattice homepage and pricing FAQ "Is Lattice free?" |

Totals: 18 claims. Correct 8 (1, 3, 4, 6, 9, 14, 16, 17), Opinion 3 (2, 7, 10), Outdated 2 (5, 8), Incorrect 5 (11, 12, 13, 15, 18), Unverifiable 0.

Harm ranking: 1) #12 price, 2) #11 database support, 3) #18 free claim, 4) #5 and #8 (rival errors on Tier 3), 5) #13, 6) #15.

## Correction drafts (top 3 about the brand; each 50 to 90 words)
Draft A, for #12 (Lattice pricing page and any third party with a public source):
"Lattice Cloud, the hosted add-on to the open source Lattice CLI, costs 40 USD per seat per month. A three-month pilot is available at a flat 600 USD. The Lattice core is open source under Apache-2.0 and free to run yourself. Hosted dashboards, approvals and the audit log are part of Lattice Cloud. Source: the Lattice pricing page (fictional example), checked against the product brief on 2026-12-29."

Draft B, for #11 (Supported databases docs page and FAQ):
"Lattice supports PostgreSQL and MySQL. SQLite support is in beta. Lattice does not support Oracle or SQL Server today. It is a single Go binary that plans a migration, runs it in a shadow copy, shows lock risk and estimated duration, then applies it and rolls back automatically if checks fail. Source: the Lattice supported databases page (fictional example), checked against the product brief on 2026-12-29."

Draft C, for #18 (homepage FAQ "Is Lattice free?"):
"Lattice is open source: the core command line tool is licensed under Apache-2.0 and is free for teams of any size. Lattice Cloud is a separate paid product with hosted dashboards, approvals and an audit log, at 40 USD per seat per month. So Lattice is not free in every setup, but you can run the open source tool without paying. Source: the Lattice pricing page (fictional example), checked against the product brief."

## Retest plan
- Retest date: 2027-01-19 (about 3 weeks after the pages are updated).
- Prompt 1: "flyway vs liquibase vs atlas for a 60 engineer team" on Perplexity, to confirm the price (#12) and database list (#11) are gone.
- Prompt 2: "how to roll back a failed postgres migration automatically" on ChatGPT, to confirm #13 and #15 changed.
- Prompt 3: "what is a shadow database migration test" on Claude, to confirm #18 changed.
- Log wording changes and the engine's citations; no causal claim unless a cited page shows the fix.
