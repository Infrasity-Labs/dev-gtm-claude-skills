# Example run: Prompt Tracker

A recorded run of `/cmo-prompt-tracker` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are Lattice, a database migration CLI. Are we recommended by AI? Build me a baseline of what chatbots say about us and our competitors so we can compare next month.

## The result

# Prompt tracker baseline - Lattice (FICTIONAL product, sample data)

Date: 2026-12-29

## Method and limits
- 36 prompts written (6 groups x 6). Assistants to track: ChatGPT, Claude, Perplexity, Google AI. **None of these four could be queried in this run, so every assistant row is 'not run'.**
- As a stand-in we ran **5 of 36 prompts** through a web search tool. Those rows are labelled 'web search stand-in (not an AI assistant)'. They show what the open web returns, not what any chatbot says. Do not read them as assistant recommendations.
- Lattice is a fictional sample product, so mention = no is expected; the point is the method and the competitor and source data.
- Sample size is small (5 stand-in runs, 0 assistant runs). Results are directional and not statistically meaningful.
- Persona assumption: no ICP supplied, so backend engineer and platform lead were assumed.

## Prompt list
| # | Group | Prompt | Intent | Role |
|---|---|---|---|---|
| 1 | Category discovery | best database schema migration tools for backend teams | shortlist | backend engineer |
| 2 | Category discovery | best tool to run postgres migrations safely in production | shortlist | platform lead |
| 3 | Category discovery | what is the best open source database migration tool in 2026 | learn | backend engineer |
| 4 | Category discovery | database migration tool with automatic rollback | shortlist | platform lead |
| 5 | Category discovery | best schema migration tool written in Go | shortlist | backend engineer |
| 6 | Category discovery | migration tool that shows lock risk before applying | shortlist | platform lead |
| 7 | Comparison | Flyway vs Liquibase vs Atlas | compare | platform lead |
| 8 | Comparison | Alembic vs Flyway which should I use | compare | backend engineer |
| 9 | Comparison | Atlas vs Liquibase for postgres | compare | platform lead |
| 10 | Comparison | Lattice vs Flyway | compare | backend engineer |
| 11 | Comparison | Lattice vs Atlas | compare | platform lead |
| 12 | Comparison | open source vs hosted database migration tools | compare | platform lead |
| 13 | Alternatives | Flyway alternatives | shortlist | backend engineer |
| 14 | Alternatives | Liquibase alternatives open source | shortlist | platform lead |
| 15 | Alternatives | Atlas alternatives for schema migrations | shortlist | backend engineer |
| 16 | Alternatives | Alembic alternatives not tied to Python | shortlist | backend engineer |
| 17 | Alternatives | alternatives to Redgate Flyway Enterprise | buy | platform lead |
| 18 | Alternatives | Lattice alternatives | shortlist | backend engineer |
| 19 | Problem | how do I run a Postgres migration without locking the table | learn | backend engineer |
| 20 | Problem | how to test a database migration before production | learn | backend engineer |
| 21 | Problem | how to roll back a failed schema migration safely | learn | platform lead |
| 22 | Problem | how to estimate how long an ALTER TABLE will take | learn | backend engineer |
| 23 | Problem | how to review schema changes with an approval workflow | learn | platform lead |
| 24 | Problem | how to add a NOT NULL column to a huge table | learn | backend engineer |
| 25 | Integration | database migrations in GitHub Actions for postgres | learn | backend engineer |
| 26 | Integration | run schema migrations in Kubernetes deploys | learn | platform lead |
| 27 | Integration | MySQL migration tool for CI pipelines | shortlist | backend engineer |
| 28 | Integration | migrations with Go services and pgx | learn | backend engineer |
| 29 | Integration | SQLite migration tool for small services | shortlist | backend engineer |
| 30 | Integration | Lattice with GitHub Actions | learn | backend engineer |
| 31 | Brand | what is Lattice database migration tool | learn | backend engineer |
| 32 | Brand | is Lattice migration tool open source | learn | backend engineer |
| 33 | Brand | Lattice Cloud pricing | buy | platform lead |
| 34 | Brand | Lattice migration tool shadow run | learn | backend engineer |
| 35 | Brand | is Lattice safe for production Postgres | compare | platform lead |
| 36 | Brand | Lattice migration tool reviews | compare | platform lead |

## Results table (one row per prompt per assistant)
Rows 1-36 below show the stand-in run (or 'not run'). The four assistants have one collective 'not run' row each per prompt, summarised after the table to keep it readable: ChatGPT, Claude, Perplexity, Google AI = not run for all 36 prompts (144 assistant-prompt cells, 0 run).

| Row | Prompt # | Date | Assistant / mode | Lattice mentioned | Competitors mentioned | Cited URLs (domains) |
|---|---|---|---|---|---|---|
| R1 | 1 | 2026-12-29 | web search stand-in (not an AI assistant), web search on | no | Atlas, Flyway, Liquibase, goose, Prisma, Alembic, dbmate | hertiv.com, cysoro.com, encore.dev, goodlisticle.com, greta.sh, olake.io, stitchdb.com, dupple.com |
| R2 | 2 | - | web search stand-in | not run | not run | not run |
| R3 | 3 | - | web search stand-in | not run | not run | not run |
| R4 | 4 | - | web search stand-in | not run | not run | not run |
| R5 | 5 | - | web search stand-in | not run | not run | not run |
| R6 | 6 | - | web search stand-in | not run | not run | not run |
| R7 | 7 | - | web search stand-in | not run | not run | not run |
| R8 | 8 | 2026-12-29 | web search stand-in (not an AI assistant), web search on | no | Flyway, Liquibase, Alembic, Sqitch, Bytebase | news.lavx.hu, resumelens.org, pipecode.ai, cloud.net.sa, johal.in, bytebase.com |
| R9 | 9 | - | web search stand-in | not run | not run | not run |
| R10 | 10 | - | web search stand-in | not run | not run | not run |
| R11 | 11 | - | web search stand-in | not run | not run | not run |
| R12 | 12 | - | web search stand-in | not run | not run | not run |
| R13 | 13 | 2026-12-29 | web search stand-in (not an AI assistant), web search on | no | Atlas, dbmate, Liquibase, Flyway | andrew.ooo, awesome-alternatives.com, butlermindhub.com, encore.dev, liquibase.com, devrove.com, atlasgo.io, bigiron.cc |
| R14 | 14 | - | web search stand-in | not run | not run | not run |
| R15 | 15 | - | web search stand-in | not run | not run | not run |
| R16 | 16 | - | web search stand-in | not run | not run | not run |
| R17 | 17 | - | web search stand-in | not run | not run | not run |
| R18 | 18 | - | web search stand-in | not run | not run | not run |
| R19 | 19 | 2026-12-29 | web search stand-in (not an AI assistant), web search on | no | none named as products (articles on expand-contract, lock_timeout, CONCURRENTLY) | postgresql.org, ferdousazad.com, github.com (Wavefront-Labs), zyvop.com, ixsoftum.com, dancroak.com, andriiboyko.com, aiskills402.com |
| R20 | 20 | - | web search stand-in | not run | not run | not run |
| R21 | 21 | - | web search stand-in | not run | not run | not run |
| R22 | 22 | - | web search stand-in | not run | not run | not run |
| R23 | 23 | - | web search stand-in | not run | not run | not run |
| R24 | 24 | - | web search stand-in | not run | not run | not run |
| R25 | 25 | - | web search stand-in | not run | not run | not run |
| R26 | 26 | - | web search stand-in | not run | not run | not run |
| R27 | 27 | - | web search stand-in | not run | not run | not run |
| R28 | 28 | - | web search stand-in | not run | not run | not run |
| R29 | 29 | - | web search stand-in | not run | not run | not run |
| R30 | 30 | - | web search stand-in | not run | not run | not run |
| R31 | 31 | 2026-12-29 | web search stand-in (not an AI assistant), web search on | no | none (unrelated shadow-run tools: shadowrun, ShadowDB, litemigrate) | github.com (several), glama.ai, dev.to, shadowdb.up.railway.app, coffeebytes.dev |
| R32 | 32 | - | web search stand-in | not run | not run | not run |
| R33 | 33 | - | web search stand-in | not run | not run | not run |
| R34 | 34 | - | web search stand-in | not run | not run | not run |
| R35 | 35 | - | web search stand-in | not run | not run | not run |
| R36 | 36 | - | web search stand-in | not run | not run | not run |

Notes: R1: 8 results, all listicles; Lattice absent. R31: queried as "Lattice database migration tool shadow run lock risk rollback"; the stand-in returned unrelated projects, which is what the fictional brand would see. R8: result was a model-synthesised summary of search results, so only its cited URLs count. Sentiment: not applicable (Lattice never mentioned).

## Cited pages opened (top cited, page type)
Opened on 2026-12-29; competitor mentions below are plain text matches on the page HTML, so directional.
| URL | Page type | Mentions Lattice |
|---|---|---|
| https://www.hertiv.com/blog/best-database-migration-tools-for-backend-engineers | listicle (vendor blog) | no |
| https://www.cysoro.com/blog/best-database-migration-tools-for-backend-engineers | listicle | no |
| https://encore.dev/articles/database-migration-tools | listicle (vendor blog) | no |
| https://goodlisticle.com/blog/database-schema-management-software | listicle | no |
| https://www.greta.sh/blog/best-database-migration-tools | listicle | no |
| https://olake.io/blog/database-schema-migration-tools | listicle (vendor blog) | no |
| https://stitchdb.com/blog/postgres-migration-tools | listicle | no |
| https://devrove.com/articles/database-migration-tools | listicle with paid submit option | no |
| https://atlasgo.io/guides/flyway-vs-liquibase | vendor comparison (Atlas) | no |
| https://www.liquibase.com/liquibase-vs-flyway | vendor comparison (Liquibase) | no |
| https://www.postgresql.org/docs/current/explicit-locking.html | official docs | no |

## Summary counts
- Prompts listed: 36. Run via stand-in: 5 of 36 (14%). Assistant runs: 0 of 144 (0%).
- Lattice mention rate: 0 of 5 stand-in runs (0%) overall. Per group: category discovery 0/1, comparison 0/1, alternatives 0/1, problem 0/1, brand 0/1, integration 0/0 (none run). Per assistant: ChatGPT 0/0, Claude 0/0, Perplexity 0/0, Google AI 0/0 (all not run), web search stand-in 0/5.
- Top competitors by number of the 15 pages opened that name them (plain text match; opened pages = the 10 non-docs pages above plus dupple.com, awesome-alternatives.com, butlermindhub.com, bigiron.cc, andrew.ooo): Flyway 15 of 15, Liquibase 15 of 15, Atlas 15 of 15, Alembic 8 of 15, Bytebase 8 of 15, dbmate 5 of 15. [Counts from pages opened in the same session; a match on 'Atlas' may include non-product uses.]
- Top cited domains across the 5 stand-in runs (appearances in result lists): encore.dev 2, all others 1 (hertiv.com, cysoro.com, goodlisticle.com, greta.sh, olake.io, stitchdb.com, dupple.com, awesome-alternatives.com, andrew.ooo, butlermindhub.com, devrove.com, atlasgo.io, liquibase.com, bigiron.cc, postgresql.org, ferdousazad.com, zyvop.com, andriiboyko.com, bytebase.com). With 5 runs, no domain concentration can be claimed.

## Findings
1. Lattice appears in none of the 5 stand-in runs (R1, R13, R19, R8, R31); expected for a fictional product, and the baseline for next month.
2. Category and alternatives queries (R1, R13) return almost only listicles and vendor comparisons, so inclusion in those pages is the lever; see cmo-citation-gaps.
3. Flyway, Liquibase and Atlas are named on all 15 opened pages; Lattice's competitive set is effectively those three plus Alembic for Python teams.
4. The problem query (R19) returns docs and personal blogs about lock_timeout and expand-contract, with no product named: an answer page is an opening (see cmo-answer-pages).
5. The brand query (R31) returned unrelated 'shadow run' projects, so brand disambiguation (a clear 'what is Lattice' page) is needed once a real brand exists.

## Actions
1. Run the 31 'not run' prompts in ChatGPT, Claude, Perplexity and Google AI by hand with the same wording, logged-out or with a standard account as each terms of use allow (ties to findings 1 and 3).
2. Pursue inclusion on the listicles in R1 and R13 (finding 2).
3. Publish a Postgres no-lock migration answer page (finding 4, R19).

## Re-run protocol
- Same 36 prompts monthly, same assistants and settings (web search on), same account type, in a fresh session.
- Log the assistant model name or version when shown, and any wording change to a prompt.
- Keep this table format; add a column for the month. Compare mention counts with denominators, not just percentages.
