# Example run: Claim Check

A recorded run of `/creators-claim-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> @bytesizedbackend's Flyway vs Liquibase style video is already live. Fact check what they say about the competing tools and tell us what to do about anything wrong.

## The result

# Claim check 2026-12-29

STAND-IN NOTICE: text checked = auto-captions of the public video https://www.youtube.com/watch?v=sR2inxAhJhY (LearnITGuide Tutorials, live since 2026-07-23). The creator was not contacted or sponsored. Lattice (FICTIONAL, product-brief.md) is not mentioned in the text, so product facts: none; Lattice commands: not run. Every competitor page below was opened on 2026-12-29.

Pages opened (date opened 2026-12-29):
- F1 Flyway getting started (page last updated 03 Feb 2025): https://documentation.red-gate.com/flyway/getting-started-with-flyway
- F2 Flyway versioned migrations (page last updated 23 Dec 2024): https://documentation.red-gate.com/flyway/flyway-concepts/migrations/versioned-migrations
- F3 Flyway undo (page last updated 16 Dec 2026): https://documentation.red-gate.com/flyway/reference/commands/undo
- L1 Liquibase automatic rollbacks (Community 5.0.4, "last updated August 21, 2026"): https://docs.liquibase.com/community/user-guide-5-0-4/what-automatic-rollbacks-does-liquibase-support
- L2 Liquibase SQL or modeled changelogs (Secure 6.0, last updated September 29, 2026): https://docs.liquibase.com/secure/set-up-secure-automation-6-0/structure-your-changelog/use-sql-or-modeled-changelogs
- A1 Atlas: https://atlasgo.io/getting-started ; R1 Alembic: https://alembic.sqlalchemy.org/en/latest/tutorial.html

## Claims table
| # | Claim (as spoken) | Type | Status | Evidence | Suggested wording |
|---|---|---|---|---|---|
| 1 | "the two biggest names in database migrations, Flyway and Liquibase" | competitor, superlative | unverified | No market-share source opened. A1 and R1 show Atlas and Alembic are active alternatives. | "two widely used names" |
| 2 | "Most engineering teams treat database changes as an afterthought" | performance (stat-like) | unsupported | No survey cited | "Many teams I talk to treat..." or cite a survey |
| 3 | "that is exactly how you end up with production corruption at 3:00 in the morning" | opinion | opinion | n/a | none |
| 4 | "Flyway is built for teams that want total control over their SQL code" | opinion | opinion | n/a | none |
| 5 | "Liquibase is built for teams that want to treat database changes as high-level objects" | competitor | supported | L2: modeled changelogs "describe the change abstractly" | none |
| 6 | Flyway is version control for your database "exclusively for SQL scripts" | competitor | wrong | F1: migrations "can be written in either SQL, Java, or other scripting languages" | "mostly SQL scripts, though migrations can also be written in Java" |
| 7 | You name a file with a version prefix like V1 and Flyway executes it | competitor | supported | F2: versioned migrations have a version, description, checksum; example V001.002__NewTwitterColumn.sql | none |
| 8 | Flyway tracks what has run "inside a simple table called schema history" | competitor | supported | F1: default table flyway_schema_history | "flyway_schema_history" |
| 9 | Liquibase interprets change logs "in structured formats like YAML or JSON" | competitor | supported | L2: SQL, XML, YAML and JSON accepted | none (could add XML and SQL) |
| 10 | Liquibase generates the appropriate SQL "whether that is Postgres, Oracle, or SQL Server" | competitor | supported | L2: modeled changelogs can target multiple platforms. The three named databases are not listed on the page: not verified. | "for the database you target" |
| 11 | "It is much more opinionated than Flyway" | opinion | opinion | n/a | none |
| 12 | Flyway "requires zero learning curve if you already know SQL" | opinion | opinion | n/a (F2 shows naming and checksum rules to learn) | "a short learning curve" |
| 13 | "Notice how quickly it executes" | performance | unsupported | No timing shown in the text | Show the timing on screen: "it ran in X seconds on my machine" |
| 14 | "If you ever have a failure, the state stays locked, and you know exactly which script failed" | competitor | unverified | Not found on F1, F2 or F3 | Show the actual failure output |
| 15 | Liquibase "managed the transaction" when it ran | competitor | unverified | Not on pages opened | remove |
| 16 | "the same YAML file will still work" if you change database engine | competitor | supported | L2: one modeled changelog can target multiple platforms. The video itself later warns not to assume cross-database magic. | "for supported change types, test it" |
| 17 | "a raw SQL script in Flyway might break due to syntax differences" | opinion | opinion | n/a (consistent with L2: SQL changelogs are tied to one platform) | none |
| 18 | Liquibase "demands you learn its specific configuration schema" | opinion | opinion | n/a | none |
| 19 | "Liquibase wins on database neutrality" | opinion | opinion | n/a (consistent with L2) | none |
| 20 | Liquibase "comes with significant management overhead" | opinion | opinion | n/a | none |
| 21 | "Both are excellent for CI or CD" | opinion | opinion | n/a | none |
| 22 | "Liquibase offers native rollback support" | competitor | supported | L1: automatic rollback for many change types in XML, JSON and YAML; none for dropTable, insert and formatted SQL changelogs | "Liquibase can auto-generate rollback for many change types, but not for SQL changelogs" |
| 23 | "in Flyway, you have to write an undo script manually" | competitor | supported | F3: `undo` is tagged Flyway Teams; it undoes versioned migrations that have a corresponding undo migration | add "undo is a Teams feature" |
| 24 | Not making scripts "idempotent" is a common error | competitor | unverified | F2 says versioned migrations are applied in order exactly once, so the advice may not apply to them | "make repeatable scripts safe to rerun" |
| 25 | An e-commerce platform "was seeing database errors in production at least once a month" | performance (anecdote) | unsupported | no company or data | label as a hypothetical |
| 26 | "reduced their deployment errors by 95%" after switching to Flyway | performance | unsupported | no source, test setup or customer named | "in a case I can name: X" or drop |
| 27 | "onboard new engineers in half the time" | performance | unsupported | no source | drop or source |
| 28 | For a single database like Postgres "Flyway is almost always the right choice" | opinion | opinion | n/a | none |
| 29 | Teams choose Liquibase for a side project "and get trapped in configuration complexity" | opinion | opinion | n/a | none |
| 30 | Description: "the two industry-standard database migration tools" | competitor, superlative | unverified | same as claim 1 | "two widely used tools" |

## Summary counts
supported 8 (5, 7, 8, 9, 10, 16, 22, 23) | wrong 1 (6) | outdated 0 | unsupported 5 (2, 13, 25, 26, 27) | unverified 5 (1, 14, 15, 24, 30) | opinion 11 (3, 4, 11, 12, 17, 18, 19, 20, 21, 28, 29). Total 30.

## High-risk list
1. Claim 26 and 27: invented-sounding numbers (95%, half the time) in a comparison video; unsupported.
2. Claim 6: factual error about a named competitor.
3. Claims 22 and 23: true but incomplete (format and edition limits); could mislead buyers.
4. Claims 1 and 30: unsourced "biggest" and "industry-standard" superlatives.

## Correction plan (video is live)
Template only. Nobody was contacted in this sample run.
1. Pinned comment (fastest): "Correction: Flyway migrations can also be written in Java, not only SQL. Liquibase rollback is automatic only for many change types in XML, JSON and YAML changelogs. The 95% figure is illustrative, not measured."
2. Description edit: add the same three lines and remove "industry-standard".
3. Quick re-upload only if the creator wants the spoken 95% case study removed; it is not needed for the other fixes.
4. Who asks: the Creator Manager emails the creator with this table; if sponsored, copy the sponsor's legal contact. Ask for a reply within two working days.
