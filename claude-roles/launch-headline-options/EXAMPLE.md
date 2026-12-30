# Example run: Headline Options

A recorded run of `/launch-headline-options` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Lattice 1.0 launches in six weeks, around mid February 2027. The news is the new shadow run feature. We have not decided how to say it. Give me headline options and tell me which one to use. We will post on Product Hunt and Hacker News.

## The result

# Headline options: Lattice 1.0 (shadow run)

Date: 2026-12-29. Product is fictional (based on sample data, `product-brief.md`). Competitor facts below come from real pages opened on 2026-12-29.

## Core facts
- Concrete change: Lattice 1.0 adds shadow run. A migration is planned, run in a shadow copy, shown with lock risk and estimated duration, then applied with automatic rollback if checks fail (sample).
- Reader pain removed: not knowing whether a migration will lock a table until it runs in production.
- Proof point: none supplied except sample numbers (11 design partners, 1,900 GitHub stars). No benchmark, no customer quote: "no proof supplied". Quickstart time (25 minutes) is a weakness, not proof, so it is not used.
- Category word developers already use: "database migration" (all four competitor pages use it or "schema migration").

## Language to avoid or differ from (verbatim, as seen on the page)
| Product | Page opened | Their line |
|---|---|---|
| Flyway | https://www.red-gate.com/products/flyway/community/ (flywaydb.org redirected here) | "Database migrations made easy" and "the industry standard for database versioning and deploying database migrations, using just plain SQL" |
| Flyway latest release | https://github.com/flyway/flyway/releases/tag/flyway-13.15.0 | Page title "Flyway 13.15.0" (page showed no release text I could quote) |
| Liquibase | https://www.liquibase.com/ | "Govern Every Database Change. Human or AI." |
| Liquibase recent news | https://www.liquibase.com/blog/liquibase-community-for-the-future-fsl | "Liquibase Community is moving to the Functional Source License (FSL) starting with version 5.0." |
| Atlas | https://atlasgo.io/ | "The safest way to change a database." and "Atlas is Terraform for databases." |
| Atlas latest release | https://atlasgo.io/blog/2026/11/17/atlas-v1-4 | "Atlas v1.4: Security Scanning, Database Profiler, Agent Skills, Drift Detection, and More" (17 Nov 2026) |
| Alembic | https://alembic.sqlalchemy.org/en/latest/ | "Alembic is a lightweight database migration tool for usage with the SQLAlchemy Database Toolkit for Python." Its changelog page (same site) lists 1.21.0 at the top. |

Differ from: "safest" (Atlas already owns it and it is a superlative), "governance" (Liquibase), "made easy" (Flyway), "Human or AI" and agents (Liquibase, Atlas). Atlas also says it flags "data loss, locks, and breaking changes", so lock risk alone is not unique: our edge to lean on is the shadow copy run, stated as behavior only.

## 12 headlines (2 per angle, each 12 words or fewer, no competitor named)
| # | Angle | Headline (words / chars) | Subhead (25 words or fewer) | Clarity | Hype flags |
|---|---|---|---|---|---|
| 1 | Outcome | See the lock before you run the migration (8 / 41) | Lattice plans your PostgreSQL or MySQL migration, shows lock risk and estimated duration, and applies it with automatic rollback if checks fail. | Pass | none |
| 2 | Outcome | Find the table lock before production does (7 / 42) | Lattice 1.0 adds shadow run: your migration executes in a copy first, so lock risk and duration are known before apply. | Pass | none |
| 3 | Mechanism | Lattice 1.0 runs every migration in a shadow copy first (10 / 55) | An open-source migration CLI for PostgreSQL and MySQL. New in 1.0: shadow run, with lock risk, estimated duration and rollback if checks fail. | Pass | none |
| 4 | Mechanism | Plan, shadow-run, apply: migrations that roll back when checks fail (10 / 67) | Lattice is a single Go binary for PostgreSQL and MySQL migrations. Version 1.0 adds shadow run before apply. | Pass | none |
| 5 | Contrast | Stop reading migration SQL and guessing about locks (8 / 51) | Lattice shows lock risk and estimated duration from a shadow run, so review is based on a result, not a guess. | Pass | none |
| 6 | Contrast | Test the migration on a copy, not on production (9 / 47) | Lattice 1.0 shadow run executes your migration in a copy of the database and reports lock risk before anything is applied. | Pass | none |
| 7 | Proof | Lattice 1.0: shadow run, built with 11 design partners (9 / 54) | Open-source migration tool for PostgreSQL and MySQL. Shadow run shows lock risk and estimated duration before apply. (11 partners: sample number.) | Fail (no category in the headline) | none |
| 8 | Proof | Apache-2.0 migration tool, 1,900 stars, now at 1.0 (8 / 50) | Lattice migrates PostgreSQL and MySQL and adds shadow run in 1.0 to check lock risk before apply. (1,900 stars: sample number.) | Pass | none, but stars are social proof, not product proof |
| 9 | Audience | Shadow run for platform teams that own the migrations (9 / 53) | Lattice 1.0 lets platform and backend teams run a migration in a copy and see lock risk and duration before they apply it. | Fail (does not say what shadow run is) | none |
| 10 | Audience | Plan, test and roll back schema changes for backend teams (10 / 57) | Lattice is a migration CLI for PostgreSQL and MySQL. Version 1.0 adds shadow run to see lock risk before apply. | Pass | first draft said "Safer schema changes": "safer" removed, unsupported comparative |
| 11 | Question | Which migration will lock your busiest table next? (8 / 50) | Lattice 1.0 shadow run executes migrations in a copy first and shows lock risk and estimated duration for PostgreSQL and MySQL. | Fail (names the pain, not the product) | none |
| 12 | Question | How long will this migration hold its lock? (8 / 43) | Lattice estimates duration and lock risk from a shadow run before it applies the migration, with automatic rollback if checks fail. | Fail (does not say what the product is) | none |

Clarity result: 8 pass, 4 fail. Hype test: deleted "safer"; no use of revolutionary, seamless, powerful, next-generation or AI-powered.

## Top three and channel use
Character limits: Product Hunt tagline limit is 60 characters per a third-party page I opened (https://launchloop.dev/blog/product-hunt-launch-tools, which quotes Product Hunt's "Preparing for launch" page). Product Hunt's own page (https://www.producthunt.com/launch/preparing-for-launch) returned HTTP 403 to me, so the 60 limit is "not verified on Product Hunt's own page". Hacker News title limit: not verified. I opened https://news.ycombinator.com/newsguidelines.html and found no length figure, so I will only say "keep the title short and check the submit form".
1. Headline 3, "Lattice 1.0 runs every migration in a shadow copy first" (55 characters, fits 60 if the 60 limit holds). Best for: Hacker News title as "Show HN: Lattice 1.0 ..." (the "Show HN" prefix comes from https://news.ycombinator.com/showhn.html, opened; length limit not verified) and Product Hunt tagline.
2. Headline 1, "See the lock before you run the migration" (41 characters). Best for: blog title and social post, since it leads with the payoff.
3. Headline 6, "Test the migration on a copy, not on production" (47 characters). Best for: social and the README or video caption, where the contrast lands quickly.

## Recommendation
Use headline 3 as the lead. Weakness: it states the mechanism and leaves the payoff (lock risk) to the subhead, and "shadow copy" may be read as a copy of production data, which the brief does not say. Needs owner input: what data the shadow copy contains. If it cannot be stated precisely, switch to headline 1. Also note Atlas's page already discusses locks, so the shadow run mechanism, not lock detection, is the claim to defend.
