# Example run: Citation Gaps

A recorded run of `/cmo-citation-gaps` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Why do chatbots cite our competitors and not us? Which sources should we get into? Rank the gaps.

## The result

# Citation gaps - Lattice (FICTIONAL product, sample data)

Date: 2026-12-29

## Scope
- Data came from **5 prompts and 0 AI assistants**. ChatGPT, Claude, Perplexity and Google AI could not be queried, so assistant citations were **not collected**. The 5 prompts were run through a web search tool as a labelled stand-in ('web search stand-in, 0 assistants'). These are search results, not chatbot citations; treat conclusions as directional.
- Prompts: P1 best database schema migration tools for backend teams; P2 Flyway alternatives; P3 how do I run a Postgres migration without locking the table; P4 Alembic vs Flyway which should I use; P5 what is Lattice database migration tool.
- Competitor set: Flyway, Liquibase, Atlas, Alembic. Our domain lattice-sample.example (fictional): Lattice is mentioned on none of the pages below.
- P4 and P5 returned model-synthesised summaries; only pages I opened are in the table. Cited-but-unopened pages (news.lavx.hu, resumelens.org, pipecode.ai, johal.in, bytebase.com, glama.ai, github.com issues) are excluded and marked not opened.

## Citation table (every row opened 2026-12-29)
Citations = number of the 5 runs whose result list contained the URL. "Updated" is the page metadata date.

| # | URL | Domain | Page type | Citations | Mentions us | Mentions competitors | Updated | Owner / route |
|---|---|---|---|---|---|---|---|---|
| 1 | https://encore.dev/articles/database-migration-tools | encore.dev | listicle (vendor blog) | 2 | no | Flyway, Liquibase, Atlas, dbmate | 2026-12-22 | Ivan Cernja, /contact page |
| 2 | https://goodlisticle.com/blog/database-schema-management-software | goodlisticle.com | listicle | 1 | no | Flyway, Liquibase, Atlas, Alembic | 2026-12-08 | "Jason", /submit page |
| 3 | https://devrove.com/articles/database-migration-tools | devrove.com | listicle | 1 | no | Flyway, Liquibase, Atlas, Alembic | 2026-11-25 | DevRove Team, /submit plus a sponsor option |
| 4 | https://www.hertiv.com/blog/best-database-migration-tools-for-backend-engineers | hertiv.com | listicle (vendor blog) | 1 | no | Flyway, Liquibase, Atlas | 2026-12-13 | engineering team, mailto contact@hertiv.com |
| 5 | https://www.cysoro.com/blog/best-database-migration-tools-for-backend-engineers | cysoro.com | listicle | 1 | no | Flyway, Liquibase, Atlas, Alembic | 2026-12-06 | Cysoro Security Team, /contact |
| 6 | https://www.greta.sh/blog/best-database-migration-tools | greta.sh | listicle | 1 | no | Flyway, Liquibase, Atlas, Alembic | 2026-12-21 | Hiteshi Soni, /contact-us |
| 7 | https://stitchdb.com/blog/postgres-migration-tools | stitchdb.com | listicle | 1 | no | Flyway, Liquibase, Atlas, Alembic | 2026-12-07 | author not listed, /contact |
| 8 | https://olake.io/blog/database-schema-migration-tools | olake.io | listicle (vendor blog) | 1 | no | Flyway, Liquibase, Atlas, Alembic | 2026-12-16 | Anshika, no route found |
| 9 | https://dupple.com/learn/best-database-migration-tools | dupple.com | listicle | 1 | no | Flyway, Liquibase, Atlas | 2026-12-23 | author not listed, route not verified |
| 10 | https://butlermindhub.com/blogs/atlas-vs-flyway-vs-liquibase | butlermindhub.com | comparison | 1 | no | Atlas, Flyway, Liquibase | 2026-11-16 | Tapesh Khandelwal, /contact |
| 11 | https://andrew.ooo/answers/flyway-vs-liquibase-vs-atlas-vs-dbmate-database-migrations-2026 | andrew.ooo | comparison | 1 | no | Flyway, Liquibase, Atlas, dbmate | 2026-12-28 | Andrew, /about only |
| 12 | https://www.bigiron.cc/guides/flyway-vs-liquibase-vs-atlas-database-schema-migration-tools | bigiron.cc | comparison | 1 | no | Flyway, Liquibase, Atlas | 2026-06-04 | Big Iron, /about only |
| 13 | https://awesome-alternatives.com/alternatives/flyway | awesome-alternatives.com | directory | 1 | no | Flyway, Liquibase, Atlas, Alembic, dbmate | not verified | route not verified |
| 14 | https://atlasgo.io/guides/flyway-vs-liquibase | atlasgo.io | vendor comparison (competitor-owned) | 1 | no | Flyway, Liquibase, Atlas, Alembic | not verified | Atlas |
| 15 | https://www.liquibase.com/liquibase-vs-flyway | liquibase.com | vendor comparison (competitor-owned) | 1 | no | Flyway, Liquibase, Atlas | 2025-12-17 | Liquibase |
| 16 | https://ferdousazad.com/blog/zero-downtime-postgres-migrations | ferdousazad.com | personal blog (how-to) | 1 | no | Alembic | 2026-12-24 | not verified |
| 17 | https://zyvop.com/zero-downtime-database-migrations-without-breaking-production-0c300 | zyvop.com | how-to blog | 1 | no | none in our set (pgroll, gh-ost named) | 2026-10-29 | Ankit Singh |
| 18 | https://andriiboyko.com/articles/migrating-large-table-without-locking-production | andriiboyko.com | how-to blog | 1 | no | none in our set (pgroll named) | 2026-10-08 | Andrii Boyko |
| 19 | https://ixsoftum.com/infrastructure/database-migrations-no-downtime | ixsoftum.com | how-to blog | 1 | no | none | 2026-10-23 | James Whitaker |
| 20 | https://www.postgresql.org/docs/current/explicit-locking.html | postgresql.org | official docs | 1 | no | none | current | not applicable |

Domain counts: encore.dev 2; every other domain 1. One citation is not a trend; with 5 runs no domain pattern is claimed.

## Gap list with fix type
Rows 1-16 name a competitor and not us. Rows 17-20 do not name a set competitor, so they are not gap rows (17 and 18 name other tools, pgroll and gh-ost, which could be added to the competitor set).

| Gap row | Fix type | Note |
|---|---|---|
| 1-7, 9, 10-12 | get listed (listicle or comparison) | outreach via cmo-listicle-outreach |
| 8 olake.io | get listed | no contact route found; effort higher |
| 13 awesome-alternatives.com | get listed (directory) | route not verified |
| 14, 15 | no action | competitor-owned vendor pages |
| 16 ferdousazad.com | fix our own content | Alembic named in a how-to; the real gap is that P3 has no Lattice page |

## Priority scoring
Effort 1 = free submit form exists, 2 = contact route only, 3 = no route or hard. Impact 1-3 from citations (2 = 3 points) and relevance to Lattice (Postgres, backend, category list). Score = impact / effort.

| Rank | Target | Impact | Effort | Score |
|---|---|---|---|---|
| 1 | Own answer page for P3 (Postgres no-lock migration) | 3 | 1 | 3.00 |
| 2 | goodlisticle.com (row 2) | 2 | 1 | 2.00 |
| 3 | devrove.com (row 3), free submit only | 2 | 1 | 2.00 |
| 4 | encore.dev (row 1) | 3 | 2 | 1.50 |
| 5 | stitchdb.com (row 7, Postgres-specific) | 2 | 2 | 1.00 |
| 6 | hertiv.com (row 4) | 2 | 2 | 1.00 |
| 7 | cysoro.com (row 5) | 2 | 2 | 1.00 |
| 8 | greta.sh (row 6) | 2 | 2 | 1.00 |
| 9 | dupple.com (row 9) | 2 | 3 | 0.67 |
| 10 | awesome-alternatives.com (row 13) | 2 | 3 | 0.67 |
| 11 | butlermindhub.com (row 10) | 1 | 2 | 0.50 |
| 12 | olake.io, andrew.ooo, bigiron.cc | 1 | 3 | 0.33 |

## Top 10 actions
| # | Action | Owner role | First step |
|---|---|---|---|
| 1 | Publish a Postgres no-lock migration page | content lead | run cmo-answer-pages for P3 |
| 2 | Submit to goodlisticle.com | growth marketer | open https://goodlisticle.com/submit and read its criteria |
| 3 | Submit to devrove.com (free route only) | growth marketer | open https://devrove.com/submit; ignore the sponsor placement |
| 4 | Ask encore.dev to consider Lattice | founder | email via /contact with disclosed affiliation, after 1.0 ships |
| 5 | Pitch stitchdb.com | founder | use /contact; lead with PostgreSQL shadow-copy and lock risk facts |
| 6 | Pitch hertiv.com | growth marketer | email contact@hertiv.com |
| 7 | Pitch cysoro.com | growth marketer | use /contact |
| 8 | Pitch greta.sh | growth marketer | use /contact-us |
| 9 | Find a route for dupple.com and awesome-alternatives.com | growth marketer | read their about pages for a suggest route |
| 10 | Rerun prompts in real assistants | founder | follow the cmo-prompt-tracker re-run protocol |

Listicle targets 2 to 9 go to cmo-listicle-outreach. Action 1 goes to cmo-answer-pages. No paid placements recommended.

## Own-content coverage
| Prompt | Page on lattice-sample.example that answers it | Coverage |
|---|---|---|
| P1 best migration tools | none | no |
| P2 Flyway alternatives | none | no |
| P3 Postgres migration without locking | none (docs quickstart only, per brief) | no |
| P4 Alembic vs Flyway | none | no |
| P5 what is Lattice | docs site home (assumed, URL not verified) | partial |

## Sources opened
All URLs in the citation table, plus https://www.postgresql.org/docs/current/sql-altertable.html. Sample-based facts: product brief only.
