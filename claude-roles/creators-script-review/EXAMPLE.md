# Example run: Script Review

A recorded run of `/creators-script-review` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> @bytesizedbackend's manager sent us their draft script for the Lattice 1.0 sponsored video. Review it before they film. Feedback is due Friday.

## The result

# Script review: @bytesizedbackend (stand-in: LearnITGuide "Flyway vs Liquibase" transcript)

Date: 2026-12-29. Reviewer: Creator Manager (sample run).
STAND-IN NOTICE: the script is the real public transcript at https://www.youtube.com/watch?v=sR2inxAhJhY (opened 2026-12-29). The creator was not contacted or sponsored. Lattice is a FICTIONAL product; its facts come from product-brief.md, which was used as the brief because no separate brief exists. Lattice was not run ("product not run").

## Summary verdict: REVISE
Reason: there is no sponsor segment and no disclosure anywhere in the text, Lattice is never mentioned, and two statements are unsourced or incomplete. Sponsor segment length: 0 seconds (none). The only asks are "subscribe" and "join our WhatsApp community" (first about a minute in, and the closing paragraph).

## Issues (5 Must/Should, 3 Could)
| Priority | Quote | Problem | Fix | Source |
|---|---|---|---|---|
| Must | "Quick note before we dive in, this channel shares practical IT tutorials every week." (the only non-educational segment; no sponsor line exists to quote) | No disclosure. Key message about Lattice (plans a migration, runs it on a shadow copy, shows lock risk, rolls back on failed checks) never appears. | Add a sponsor segment near the point where the tools are compared, starting with: "This video is sponsored by Lattice. I tested it myself, and here is what I saw." Say Lattice supports PostgreSQL and MySQL, SQLite is beta. | Brief: product-brief.md (fictional) |
| Must | "This reduced their deployment errors by 95% and allowed them to onboard new engineers in half the time" | Invented-looking case study with no company, source or test setup. A numeric claim like this is a legal and trust risk, and the text frames a hypothetical ("Think about an e-commerce platform") as a result. | Replace with a number the creator can source, or drop the number: "Teams that move schema changes into version control tend to get more predictable deploys. Here is what that looks like in my own test." | cannot confirm: no source in the text; none found in pages opened |
| Must | "Liquibase offers native rollback support. Whereas in Flyway, you have to write an undo script manually" | Incomplete. Liquibase auto-generates rollback only for many change types in XML, JSON and YAML changelogs; formatted SQL changelogs need hand-written rollback, and dropTable and insert have no automatic rollback. Flyway's undo command is tagged "Flyway Teams" on its docs page and works with undo migrations. | "Liquibase can generate rollback for many change types in modeled changelogs, but SQL changelogs need hand-written rollback. Flyway's undo command is a Teams feature." | https://docs.liquibase.com/community/user-guide-5-0-4/what-automatic-rollbacks-does-liquibase-support ; https://docs.liquibase.com/secure/set-up-secure-automation-6-0/structure-your-changelog/use-sql-or-modeled-changelogs ; https://documentation.red-gate.com/flyway/reference/commands/undo |
| Must | "think of it like version control for your database, but exclusively for SQL scripts" | Flyway's own docs say migrations "can be written in either SQL, Java, or other scripting languages". | "...version control for your database, mostly SQL scripts, though migrations can also be written in Java." | https://documentation.red-gate.com/flyway/getting-started-with-flyway (page last updated 03 Feb 2025) |
| Should | "the two biggest names in database migrations" | A superlative with no source. Atlas and Alembic are also current tools with active docs. Also leaves Lattice out of the field. | "Two widely used tools are Flyway and Liquibase; Atlas, Alembic and Lattice take other approaches." | Atlas https://atlasgo.io/getting-started ; Alembic https://alembic.sqlalchemy.org/en/latest/tutorial.html (both opened 2026-12-29); "biggest": cannot confirm |
| Could | "If you ever have a failure, the state stays locked, and you know exactly which script failed and why" | Behaviour statement I could not find in the pages opened. | Show the real failure output on screen instead of describing it. | cannot confirm |

Could improve (2): the intro runs about a minute before the first comparison ("do not skip ahead" adds nothing; open on the pain instead); and the closing "like, subscribe, WhatsApp" paragraph appears twice back to back in the captions, so cut one.

## Five-point check
1. Disclosure: FAIL (none).
2. Key message appears: FAIL (Lattice absent; this is a comparison of two other tools).
3. Product shown working: FAIL, and "product not run" on my side. The creator demos Flyway and Liquibase, not Lattice.
4. Honest limits not hidden: PARTIAL. The text does say "You still need to test your migrations thoroughly", but Lattice's limits (SQLite is beta, PostgreSQL and MySQL only) are not stated because it is not in the text.
5. Clear next step with link: FAIL. Next step is "subscribe" and "join WhatsApp"; no product link.

## What works (keep)
- The framing "Flyway is for teams that want total control of SQL; Liquibase treats changes as objects" is clear and gives viewers a decision rule. Naming rule checked: Flyway versioned files use a V prefix, a version and a description, tracked in the flyway_schema_history table (https://documentation.red-gate.com/flyway/flyway-concepts/migrations/versioned-migrations ; https://documentation.red-gate.com/flyway/getting-started-with-flyway).
- The closing advice "never edit an applied migration, write a new one" matches Flyway's own best practice ("create a new versioned migration script and roll forward") on the versioned migrations page above.

## Message to the creator (ready to send)
Hi, thank you for the draft. Your SQL-first versus change-object framing is clear, and the "never edit an applied migration" advice is exactly right. Before you film, one main change: please add the sponsor segment and disclosure near the comparison section, and bring in the Lattice demo (shadow run, lock risk, rollback). Three accuracy tweaks, all with replacement wording in the table: the 95% case study (source it or drop the number), the rollback comparison (Liquibase auto-rollback depends on changelog format), and "exclusively SQL" for Flyway. Everything else is your voice, please keep it. Send the revised draft by Friday and I will turn it round within one working day.
