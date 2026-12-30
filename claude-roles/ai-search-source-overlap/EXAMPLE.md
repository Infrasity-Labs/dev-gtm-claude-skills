# Example run: Source Overlap

A recorded run of `/ai-search-source-overlap` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Which pages do the engines cite for Flyway, Liquibase, Atlas and Alembic that do not mention Lattice? Give me a source overlap analysis and tell me which pages to go after.

## The result

# Source overlap - 2026-12-29

Brand: Lattice (FICTIONAL, domain lattice-sample.example). Rivals: Flyway, Liquibase, Atlas, Alembic. Citation data: based on sample data (fictional) from `answers-log.md`. Page analysis: real pages opened with the read tool on 2026-12-29.

## 1. Could not open (all 9 unique cited URLs)
Every URL the sample cites failed with "getaddrinfo ENOTFOUND" (reserved or fictional .example domains). None is grouped or counted.
| URL | Cited by | Reason |
|---|---|---|
| devtoolsweekly.example/best-migration-tools | P1 ChatGPT, P1 Perplexity | domain does not resolve |
| flyway-docs.example/postgres | P1 ChatGPT | domain does not resolve |
| flyway-docs.example/undo | P3 ChatGPT | domain does not resolve |
| lattice-sample.example/docs/shadow-run | P1 Perplexity | fictional brand domain |
| lattice-sample.example/blog/auto-rollback | P3 ChatGPT, P3 Perplexity | fictional brand domain |
| reddit.example/r/devops/thread-a1 | P1 Perplexity | domain does not resolve |
| reddit.example/r/golang/thread-b7 | P2 Perplexity | domain does not resolve |
| stackcompare.example/flyway-vs-liquibase | P2 ChatGPT, P2 Perplexity | domain does not resolve |
| atlas-docs.example/rollback | P3 Perplexity | domain does not resolve |

Consequence: the real cited-source overlap cannot be computed. Zero cited pages were openable, so the sample's Shared and Brand-only groups are empty by lack of data, not by finding. From the sample names alone the URLs lattice-sample.example/docs/shadow-run and /blog/auto-rollback are the brand's own pages (brand-owned), but I did not open them and make no group claim.

## 2. Stand-in pages (NOT the cited sources)
Because fewer than 5 cited pages opened, I web-searched "best database schema migration tools postgres Flyway Liquibase Atlas Alembic comparison" and "Flyway vs Liquibase vs Atlas comparison", opened 11 results, and searched each page text for the five brand names. Lattice appears on none (0 of 11), as expected for a fictional brand. Groups are per rival; with the brand absent everywhere, a page is Rival-only if the rival is named, else Neutral.

| URL | Domain | Dates (page's own) | Flyway | Liquibase | Atlas | Alembic | Lattice | Access (for Rival-only) |
|---|---|---|---|---|---|---|---|---|
| https://devtoollab.com/blog/best-database-migration-tools | devtoollab.com | published 2026-09-14 | yes | yes | yes | yes | no | independent blog: pitch or edit request, medium effort |
| https://www.bytebase.com/blog/top-database-schema-change-tool-evolution/ | bytebase.com | 2026-08-04 appears in page (type of date not confirmed) | yes | yes | yes | yes | no | vendor blog by a non-listed competitor: low odds, pitch only with data |
| https://atlasgo.io/atlas-vs-others | atlasgo.io | undated | yes | yes | yes | yes (2 mentions) | no | Atlas's own property: do not edit, excluded from actions |
| https://encore.dev/articles/database-migration-tools | encore.dev | published 2026-11-02, updated 2026-12-22 | yes | yes | yes | no | no | vendor blog, recently updated: edit request or pitch, medium effort |
| https://www.farasat.me/blog/database-migration-tools | farasat.me | published 2026-10-05 | yes | yes | yes | yes | no | personal blog: friendly pitch, low effort |
| https://pipecode.ai/blogs/database-schema-migrations-flyway-vs-liquibase-vs-alembic | pipecode.ai | published 2026-08-13 | yes | yes | no | yes | no | tutorial blog; only 1,293 characters of the page read (truncated), so counts are a lower bound |
| https://techtalks.community/blogs/postgresql-schema-management-tools-guide | techtalks.community | 2026-12-03 | yes | yes | yes | yes (2 mentions) | no | community blog: pitch, low effort |
| https://www.resumelens.org/blog/sql/sql-migrations-flyway-liquibase | resumelens.org | undated | yes | yes | no | yes | no | educational blog: edit request, low effort |
| https://butlermindhub.com/blogs/atlas-vs-flyway-vs-liquibase | butlermindhub.com | published 2026-11-16 | yes | yes | yes | no | no | comparison blog: pitch, medium effort |
| https://www.bigiron.cc/guides/flyway-vs-liquibase-vs-atlas-database-schema-migration-tools | bigiron.cc | 2026-06-04 | yes | yes | yes | no | no | guide: pitch, older page so harder to influence |
| https://codelit.io/blog/database-migration-tools-comparison | codelit.io | 2026-03-29 | yes | yes | yes | no | no | older blog, low priority |

## 3. Group counts per rival (11 stand-in pages, none are cited sources)
| Rival | Shared | Rival-only | Brand-only | Neutral |
|---|---|---|---|---|
| Flyway | 0 | 11 | 0 | 0 |
| Liquibase | 0 | 11 | 0 | 0 |
| Atlas | 0 | 9 (1 is Atlas's own property) | 0 | 2 (pipecode, resumelens) |
| Alembic | 0 | 7 (1 is Atlas's own page) | 0 | 4 (encore, butlermindhub, bigiron, codelit) |

Top domains in Rival-only: all 11 domains are distinct; no domain repeats. These counts describe the stand-in sample only. They are not influence scores.

## 4. Shared-page quality review
No Shared page exists in the opened set (the brand is on none), so there is nothing to review. The sample's Shared candidates (Perplexity P1 cites lattice-sample.example/docs/shadow-run alongside devtoolsweekly.example; P3 cites the Lattice blog alongside atlas-docs.example) could not be opened, so accuracy of the description is not verified.

## 5. Ranked action list (Rival-only, rival-owned page excluded)
| Rank | Page | Route | Effort | Reason |
|---|---|---|---|---|
| 1 | encore.dev/articles/database-migration-tools | edit request or pitch with a comparison table | medium | updated 2026-12-22, names 3 of 4 rivals |
| 2 | techtalks.community/blogs/postgresql-schema-management-tools-guide | community answer or pitch | low | dated 2026-12-03, Postgres focus |
| 3 | butlermindhub.com/blogs/atlas-vs-flyway-vs-liquibase | pitch | medium | 2026-11-16, direct comparison |
| 4 | farasat.me/blog/database-migration-tools | pitch | low | 2026-10-05, names all four |
| 5 | devtoollab.com/blog/best-database-migration-tools | pitch with new comparison page | medium | 2026-09-14, names all four, lists "best" tools |
| 6 | pipecode.ai blog | pitch | low | 2026-08-13, partly read |
| 7 | bytebase.com blog | pitch with data | high | 2026-08-04 date on page |
| 8 | bigiron.cc guide | pitch | medium | 2026-06-04 |
| 9 | codelit.io blog | pitch | medium | 2026-03-29 |
| 10 | resumelens.org blog | edit request | low | undated |

Note: because Lattice is fictional, these are practice targets. The real sample-cited targets (the .example pages) cannot be ranked until they can be opened.
