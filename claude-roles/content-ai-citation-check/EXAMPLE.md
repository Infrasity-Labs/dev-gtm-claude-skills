# Example run: AI Citation Check

A recorded run of `/content-ai-citation-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Are we cited by ChatGPT or Perplexity for our Postgres zero-downtime migration post? Check our AI visibility and tell us what to change.

## The result

# AI citation check: Postgres zero-downtime migration post

Date: 2026-12-29. Observations from one run on one day; answers vary between runs and tools.

## Scope and what was not run
- **Tool used: the web search tool of this session (the only one available).** For questions 1 to 5 it returned a plain list of results with short snippets. For questions 6 to 9 the tool reported that its first backend was rate limited and answered through a hosted Anthropic model (claude-haiku-4-5) that wrote a synthesised answer with citations. The two behaviours are different tools in practice; each row says which.
- **Not run:** ChatGPT, Perplexity, Gemini, Google AI Overviews, Copilot. No login or API access, and I will not claim results I did not see.
- **Our page:** `lattice-sample.example` is fictional and does not resolve. Lattice status for every question is "absent, not live" and carries no information about the post. All content and access findings below come from a labelled stand-in, `https://atlasgo.io/guides/postgres/table-locks`, a real vendor guide. The stand-in status column uses atlasgo.io as the "our site" proxy.

## Question table
| # | Question (as typed) | Tool and date | Answer summary | Cited URLs | Lattice | Stand-in (atlasgo.io) |
|---|---|---|---|---|---|---|
| 1 | postgres zero downtime migration | web search, source list, 2026-12-29 | 8 guides, mostly expand-and-contract, lock timeouts and concurrent indexes | https://codzen.com/blog/zero-downtime-database-migrations-a-practical-postgresql-guide ; https://encore.dev/articles/zero-downtime-migration ; https://wowsql.com/blog/postgres-schema-migrations-zero-downtime ; https://www.postgresql.fastware.com/blog/zero-downtime-database-migration-how-enterprises-do-it ; https://6amdev.com/en/blog/zero-downtime-database-migrations ; https://ramansaini.in/blog/zero-downtime-postgres-migrations ; https://aidtoolstack.com/how-it-works/zero-downtime-migrations ; https://www.derar.dev/blog/zero-downtime-postgres-migrations-2026 | absent, not live | absent |
| 2 | how do I run a zero downtime Postgres migration | web search, source list, 2026-12-29 | Same pattern; "short answer" boxes and checklists | https://codzen.com/blog/zero-downtime-database-migrations-a-practical-postgresql-guide ; https://erzon.com/resources/how-to-zero-downtime-database-migration ; https://mitstech.co/news/zero-downtime-database-migrations ; https://encore.dev/articles/zero-downtime-migration ; https://gridpulsar.com/blog/zero-downtime-migrations ; https://ajayk.sh/blog/postgres-zero-downtime-migration-guide | absent, not live | absent |
| 3 | Flyway vs Liquibase vs Atlas which database migration tool | web search, source list, 2026-12-29 | Six comparisons; one is Atlas's own page | https://andrew.ooo/answers/flyway-vs-liquibase-vs-atlas-vs-dbmate-database-migrations-2026 ; https://butlermindhub.com/blogs/atlas-vs-flyway-vs-liquibase ; https://varcore.dev/blog/database-schema-migrations-atlas-flyway-and-liquibase-compared ; https://encore.dev/articles/database-migration-tools ; https://revisit.tech/blog/schema-migrations-in-2026-revisit-atlas-flyway-and-liquibase-before-you-ship-another-alter ; http://atlasgo.io/guides/atlas-vs-liquibase | absent, not live | **cited** (result 6; a query that names Atlas) |
| 4 | best tool for postgres schema migrations | web search, source list, 2026-12-29 | Roundups: Prisma, Drizzle, Alembic, dbmate, golang-migrate, Flyway, pgroll | https://stitchdb.com/blog/postgres-migration-tools ; https://techtalks.community/blogs/postgresql-schema-management-tools-guide ; https://encore.dev/articles/database-migration-tools ; https://olake.io/blog/database-schema-migration-tools ; https://www.cysoro.com/blog/best-database-migration-tools-for-postgresql ; https://armordb.org/blog/postgresql-schema-migration-tools-comparison | absent, not live | mentioned, not cited (Atlas named in the snippet of the techtalks page; no atlasgo.io URL) |
| 5 | does CREATE INDEX block writes in Postgres | web search, source list, 2026-12-29 | Yes, a standard build blocks writes but not reads; CONCURRENTLY avoids it | https://www.postgresql.org/docs/current/sql-createindex.html ; https://www.postgresql.org/docs/current/indexes-intro.html ; https://inletdb.com/migrations/postgres-create-index ; https://gregale.dev/articles/postgres-create-index-concurrently ; https://migrationpilot.dev/handbook/non-concurrent-index-creation ; https://www.enterprisedb.com/blog/explaining-create-index-concurrently | absent, not live | absent |
| 6 | lattice migration tool shadow run lock risk postgres | web search, synthesised answer (hosted model after backend rate limit), 2026-12-29 | Generic: lock queue, lock_timeout, shadow databases; mentions shadow-database tools such as MigrationGuard (a GitHub project in its citations; not opened). No Lattice | https://github.com/Code-XT/migration-guard ; https://dev.to/jamilxt/the-alter-table-that-can-take-your-app-down-a-field-guide-to-safe-postgres-migrations-2918 ; https://dev.to/libme/why-your-postgres-migration-locked-the-whole-table-and-the-pattern-that-doesnt-38k4 ; https://faaaizan.space/blogs/zero-downtime-postgres-migrations/ ; https://www.datasops.com/blog/database-migrations-zero-downtime | absent (the tool does not exist; the answer did not invent it) | absent |
| 7 | ERROR: cannot run CREATE INDEX CONCURRENTLY inside a transaction block fix | web search, synthesised answer, 2026-12-29 | Run it outside a transaction; put it in its own migration with the tool's no-transaction flag (Flyway, Rails, Alembic named); drop INVALID leftovers | https://www.postgresql.org/docs/current/sql-createindex.html ; https://chat2db.ai/resources/blog/postgres-cannot-run-inside-a-transaction-block ; https://dev.to/labyrinthlab/create-index-on-a-live-postgres-table-locks-writes-concurrently-fixes-that-if-you-keep-it-out-of-4bm6 ; https://gregale.dev/articles/postgres-create-index-concurrently ; https://migrationpilot.dev/blog/create-index-concurrently-postgresql ; https://www.dbgorilla.com/learn/postgres/how-to-add-a-postgres-index-without-downtime/ | absent, not live | absent |
| 8 | how to set lock_timeout for postgres migrations | web search, synthesised answer, 2026-12-29 | `SET lock_timeout = '2s'` at the top of each migration, or `ALTER ROLE ... SET lock_timeout`; set before the DDL | https://chat2db.ai/resources/blog/postgres-lock-timeout-guide ; https://dev.to/ahmed_mahmoud360/zero-downtime-postgres-migrations-field-notes-on-expandcontract-locktimeout-and-the-alter-3d3m ; https://github.com/ankane/strong_migrations ; https://pgfence.com/blog/postgres-migration-timeout-settings/ ; https://pgfence.com/blog/lock-timeout-death-spiral/ ; https://dev.to/tl77/adding-one-column-can-freeze-your-app-nac | absent, not live | absent |
| 9 | Atlas vs Flyway for PostgreSQL migration safety lint | web search, synthesised answer, 2026-12-29 | Says Atlas lints locks and destructive changes in CI, Flyway leaves it to review; names Atlas as the better fit for safety | https://atlasgo.io/guides/atlas-vs-flyway ; https://atlasgo.io/atlas-vs-others ; https://atlasgo.io/guides/flyway-undo-alternative ; https://github.com/ariga/atlas ; https://butlermindhub.com/blogs/atlas-vs-flyway-vs-liquibase | absent, not live | **cited** (query names Atlas, so weak evidence) |

Competitor names seen in the answers: Flyway (Q3, Q4, Q7, Q9), Liquibase (Q3), Atlas (Q3, Q4, Q9), Alembic (Q4, Q7), Rails and strong_migrations (Q7, Q8), MigrationGuard (Q6). Answers were not copied; summaries are mine.

## Status counts (no score is computed)
- Lattice (fictional, not live): cited 0, mentioned without citation 0, absent 9. Meaningless as a visibility result because the page does not exist.
- Stand-in atlasgo.io: cited 2 (Q3, Q9; both queries name Atlas), mentioned without citation 1 (Q4), absent 6 (Q1, Q2, Q5, Q6, Q7, Q8).
- Q1, Q2, Q5, Q7 and Q8 are the unbranded how-to and error questions. The stand-in page was absent in all five, although it covers lock modes and `CREATE INDEX CONCURRENTLY` in the same topic.

## Competitor and cited sources opened
| Page (opened 2026-12-29) | What it has that the stand-in (and the Lattice draft) lacks |
|---|---|
| https://codzen.com/blog/zero-downtime-database-migrations-a-practical-postgresql-guide | A "Short answer" box under the first paragraph; "Key takeaways"; an FAQ; publication date 1 December 2026 |
| https://encore.dev/articles/zero-downtime-migration | Named author, "Updated Dec 22, 2026", phase table, definition in the first sentence |
| https://wowsql.com/blog/postgres-schema-migrations-zero-downtime | Test date and version (PostgreSQL 17.12, 26 December 2026), measured lock timings, a decision table |
| https://andrew.ooo/answers/flyway-vs-liquibase-vs-atlas-vs-dbmate-database-migrations-2026 | "As of December 28, 2026" short answer, a comparison table with versions, licences and prices, with the read date stated |
| https://gregale.dev/articles/postgres-create-index-concurrently | "Updated 2026-12-25", a symptom-to-fix table keyed on exact error strings, runnable SQL |
| https://www.postgresql.org/docs/current/sql-createindex.html | Primary source: concurrent builds avoid locks that prevent inserts, updates or deletes; a standard build locks out writes but not reads |
| https://stitchdb.com/blog/postgres-migration-tools | "Published November 4, 2026" byline, an eleven-tool comparison table with licences dated December 2026, and a short answer in the first paragraph |
| https://faaaizan.space/blogs/zero-downtime-postgres-migrations/ | A named author, a date, an "In short" summary and a "You'll learn" list in the opening screen |
| https://chat2db.ai/resources/blog/postgres-lock-timeout-guide | Dated and bylined, with a step-by-step explanation of the lock queue and `SET` versus `SET LOCAL` examples |
| https://atlasgo.io/guides/atlas-vs-liquibase | Vendor comparison table with a disclosure note and a "verified in September 2026" date |

The Lattice draft has none of: a definition, a table, a visible version that is correct, an author, a modified date or an error-string section. It says "Postgres 14 is the newest version", which https://www.postgresql.org/support/versioning/ contradicts (19 is current; 14 unsupported).

## Access check (on the stand-in; Lattice not run, page does not resolve)
- robots.txt: https://atlasgo.io/robots.txt contains `User-agent: *`, `Allow: /`, `Disallow: /search`. This blanket rule allows AI crawlers; it names none of them. The file points to https://atlasgo.io/llms.txt, which exists. I also requested the guide with `GPTBot` and `PerplexityBot` user agent strings and got HTTP 200 for both. That only shows the server did not block those strings, not that those crawlers fetch it.
- Server-rendered HTML: a plain `curl` of the page returns the full text (about 3,000 words of body text, the lock tables and `ACCESS EXCLUSIVE` repeated in the raw HTML). Content does not depend on JavaScript.
- Visible date and author on the stand-in page: none found. No `datePublished` or `dateModified` in the HTML.
- Lattice: robots.txt and rendering **not run** (no resolving host).

## Prioritised content edits (for the Lattice post)
1. **Fix the wrong version claim and add a version line.** Replace "Postgres 14 is the newest version" with a statement matching https://www.postgresql.org/support/versioning/ and add "Tested with: PostgreSQL <versions> and Lattice <version>, <date>" (fill from a real run). Reason: the dated, tested lines are what wowsql and gregale carry.
2. **Open with a concise answer paragraph** that defines zero-downtime in one sentence and names the three tactics (concurrent index builds, `lock_timeout`, add-backfill-remove). Reason: codzen and encore lead with exactly this.
3. **Add a symptom-to-fix section keyed on exact error strings**, starting with `ERROR: cannot run CREATE INDEX CONCURRENTLY inside a transaction block` and showing how Lattice handles it. Q7 returned only other tools' fixes (Flyway, Rails, Alembic); the Lattice or Atlas-style fix was absent. Run Lattice for real and paste the output.
4. **Add a small comparison table with a read date** (for example Lattice, Flyway, Liquibase, Atlas, Alembic) built from each tool's own docs, like andrew.ooo does. Every cell needs a source link; skip cells you cannot verify.
5. **Show one runnable example end to end**, and the SQL for the index as a code block.
6. **Show a named author, "Published" and "Updated" dates** on the page and keep structured data consistent with them (see the schema-markup skill).
7. **Cite primary sources** (PostgreSQL docs for `CREATE INDEX` and `lock_timeout`) instead of repeating claims.
8. Remove "Lattice is the fastest migration tool available" unless a benchmark you ran supports it; an unsupported superlative is the kind of line answer engines skip or correct.
None of the edits uses hidden text, hidden prompts or instructions aimed at models.

## Recheck plan
Re-run the same 9 questions on 2027-01-28 with the same tool, log results in a new table beside this baseline, and add Perplexity and ChatGPT only if someone with access runs them and pastes the cited URLs. Re-run Q6 only after the product has a public page. Answers vary day to day, so treat a single change as noise until it repeats.
