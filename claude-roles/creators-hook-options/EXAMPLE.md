# Example run: Hook Options

A recorded run of `/creators-hook-options` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We need a better first 15 seconds for the Lattice 1.0 sponsored video with @bytesizedbackend. Give them hook options, not orders. Long video format.

## The result

# Hook options: stand-in creator LearnITGuide (for @bytesizedbackend), 2026-12-29

STAND-IN NOTICE: creator style notes come from real public videos by LearnITGuide Tutorials, opened 2026-12-29. That creator was not contacted or sponsored. Lattice is FICTIONAL (product-brief.md) and was not run. Format: long video, each hook under 25 words. These are options to pick or adapt in the creator's own voice, not orders.

## Creator style notes
Selection note: three recent relevant videos, not chosen by performance (view counts seen: 1.3K, 186, 377; channel page not openable).
| Video | Opening (first ~55 words) | Hook type |
|---|---|---|
| Flyway vs Liquibase https://www.youtube.com/watch?v=sR2inxAhJhY | "Hey everyone, welcome back... Most engineering teams treat database changes as an afterthought, and that is exactly how you end up with production corruption at 3:00 in the morning." | bold statement with a 3am stake |
| GitHub vs GitLab https://www.youtube.com/watch?v=0H-2zwrqE-4 | "You are a lead engineer or a devops architect. You have been tasked with choosing a platform for your team..." | second-person scenario |
| Automate DB migrations with Flyway https://www.youtube.com/watch?v=DjaiZNQNPJE | "Most engineers still manage database changes by manually running SQL scripts... I have seen this take down production systems when one developer forgets to run a migration or worse, runs it twice." | first-person story |

Pattern: a short welcome, the pain within about two sentences, stakes at "3:00 in the morning" or "production", then a long agenda before the content (about a minute). Direct, plain, second-person.

## Pain list
1. "My migration might lock a big table and I will not know for how long." Source: product brief (fictional): Lattice shows lock risk and estimated duration.
2. "I rolled back a dropTable and got an error." Source: Liquibase docs, error text "No inverse to liquibase.change.core.DropTableChange created": https://docs.liquibase.com/community/user-guide-5-0-4/what-automatic-rollbacks-does-liquibase-support
3. "Our SQL changelogs have no rollback unless someone hand-wrote it." Source: https://docs.liquibase.com/secure/set-up-secure-automation-6-0/structure-your-changelog/use-sql-or-modeled-changelogs
4. "I edited an applied migration and the pipeline blocked." Source: Flyway checksum is stored to detect changes: https://documentation.red-gate.com/flyway/flyway-concepts/migrations/versioned-migrations ; shown on screen in https://www.youtube.com/watch?v=KjPlcXkk7xY (kanezi, opened 2026-12-29)
5. "Reviewers see the model, not the SQL that will run." Source: same Liquibase page as pain 3.

## Hooks
| # | Pattern | Hook (words) | Pain | Supporting visual | Claim risk |
|---|---|---|---|---|---|
| 1 | Painful moment | "2am. Your migration just locked the orders table, and nobody knows for how long. Let's find out before we run it." (21) | 1 | Terminal showing a lock warning and estimated duration | Low; confirm the lock warning exists in the build used to film |
| 2 | Painful moment | "Roll back a dropTable and Liquibase says: \"No inverse to DropTableChange created\". Plan your migration before you need that error." (20) | 2 | Screenshot of that error from the docs page | Low; quote verified on the page above |
| 3 | Painful moment | "Your rollback worked for createTable. Then someone wrote a SQL changelog and nobody wrote the rollback. Sound familiar?" (18) | 3 | Split screen: modeled changelog vs SQL changelog | Low; verified on L2 page |
| 4 | Surprising number | "Flyway's docs promise a five minute tutorial. I timed the sponsor's quickstart, install to first run. Here is the real number." (21) | 1 | Stopwatch overlay during install | Medium: "5 minute" is on https://documentation.red-gate.com/flyway/getting-started-with-flyway; the sample says users report 25 minutes for Lattice, so the creator must time it live and sponsor must accept the result |
| 5 | Demo first | "Watch this. The migration runs on a shadow copy first, and the terminal shows lock risk and estimated duration before anything real changes." (23) | 1 | Shadow run output in terminal | Medium: the brief calls "shadow run" the new 1.0 feature; confirm it ships in the filmed build |
| 6 | Demo first | "Here is a failing migration. Watch it roll itself back, and read which check failed." (15) | 1 | Failed check followed by rollback log | Low if filmed on a real run (not run by me) |
| 7 | Contrarian | "Your migration tool is not the risky part. The lock behind your ALTER TABLE is." (15) | 1 | ALTER TABLE statement with lock highlighted | Low; opinion |
| 8 | Contrarian | "Never edit an applied migration is the rule everyone repeats. Here is what actually happens when you do." (18) | 4 | Checksum mismatch error on screen | Low |
| 9 | Question | "How long will this ALTER TABLE hold a lock on your biggest table? If you cannot answer, keep watching." (19) | 1 | Table with a blinking lock icon | Lowest: no product claim |
| 10 | Question | "When a reviewer opens your YAML changelog, can they see the SQL that will actually run?" (16) | 5 | YAML next to generated SQL | Low; Liquibase page says use update-sql to preview |
| 11 | Question | "Liquibase's docs say it cannot auto-reverse dropTable or insert. So what is your rollback plan?" (15) | 2 | Docs table, rows Not Supported | Low; verified on L1 page |
| 12 | Mini story | "[Creator's own true sentence about a migration that went wrong.] That is why I wanted a tool that shows lock risk first." (17 plus the creator's sentence, which must stay under 8 words) | 1 | Creator on camera, then terminal | Low only if the story is true; use a design partner story only with written permission |
| 13 | Mini story | "I changed one character in an old migration and my pipeline refused to run. Good. Here is why." (18) | 4 | Checksum mismatch on screen | Low; reproducible (shown in the kanezi video) |

Patterns used: painful moment, surprising number, demo first, contrarian, question, mini story (6). No hook uses an unsourced number; hook 4's only number is Flyway's own "5 minute" wording.
Cut during drafting: a hook saying a lock lasts "four minutes" (invented number), and a "last quarter a design partner" story (not a real source).

## Top three for this creator
1. Hook 1: matches their habit of a 3am production stake and a short bold statement.
2. Hook 12: matches their first-person "I have seen this take down production" opening; needs a true creator sentence.
3. Hook 9: matches their second-person "You are a lead engineer" scenario style. Safest on claims: hook 9 (no product claim at all).

## First 15 seconds rule
Pain by second 5, promise by second 12. Sponsor disclosure appears in the sponsor segment, not buried and not hidden by the hook: "This video is sponsored by Lattice" is said at the start of that segment, and the hook must not imply the video is independent.
