# Example run: Competitor Wins

A recorded run of `/ai-search-competitor-wins` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Why does Flyway get named in AI answers and we do not? Go through the answers I pasted and tell me what to do about it.

## The result

# Competitor Wins: Flyway vs Lattice, 2026-12-29

Role: The Claude AI Search Lead. Brand: Lattice (FICTIONAL). Competitor analysed: Flyway (named by the user). Observation log: `answers-log.md` (FICTIONAL, captured 2026-12-14, so everything about engine behaviour is "based on sample data"). Cited-page inventory chained from an earlier sample run. No live engine was queried.

## Counts
- Observations in the log: 8 (prompt x engine). Flyway is named in 7 of 8; Atlas is named in 8 of 8, so **Atlas is the more frequent name** in this log and is worth a separate run. Lattice is named in 4 of 8 (P1 Perplexity, P2 Perplexity, P3 ChatGPT, P4 Claude).
- Observations where Flyway is named and Lattice is not: **4 of 8** (P1 ChatGPT, P1 Claude, P2 ChatGPT, P3 Perplexity).
- Prompts with at least one such observation: **3 of 4** (P1, P2, P3). P4 is not a Flyway win (Atlas and Lattice named, Flyway not).
- P3 Perplexity is flagged: Lattice's own page `lattice-sample.example/blog/auto-rollback` is cited but the answer does not name Lattice.
- Tiers (Intent Tiers rule, applied by me): P1 Tier 2, P2 Tier 2, P3 Tier 1, P4 Tier 1.

## Observation table
All cited log URLs are on fictional .example domains and were **not read** (DNS lookup failed, `ENOTFOUND`). Evidence therefore comes from proxy pages: the top 10 web search results for the same prompt text, opened on 2026-12-29 (see the source finder output). A proxy page is never something the engine cited.

| Prompt | Engine | Competitor outcome | Cited pages | Winning factor (primary) | Evidence level |
|---|---|---|---|---|---|
| P1 "best tool for safe postgres schema migrations" | ChatGPT | Flyway, Liquibase, Atlas, Alembic named; Lattice not named | flyway-docs.example/postgres, devtoolsweekly.example/best-migration-tools (both not read) | Third-party list includes them | evidenced (proxy page): 5 of the 10 P1 search results name Flyway, including the lists https://stitchdb.com/blog/postgres-migration-tools, https://techtalks.community/blogs/postgresql-schema-management-tools-guide and https://armordb.org/blog/postgresql-schema-migration-tools-comparison. Whether the cited devtoolsweekly page does the same is inferred. |
| P1 | Claude | Flyway, Liquibase, Atlas named; Lattice not named | none shown (no web access) | Older, long-established footprint | inferred. Nothing cited; the closest proxy fact is that a third-party list calls Flyway "one of the most widely used migration tools" (https://stitchdb.com/blog/postgres-migration-tools). |
| P2 "flyway vs liquibase vs atlas for a 60 engineer team" | ChatGPT | Flyway, Liquibase, Atlas named; Lattice not named | stackcompare.example/flyway-vs-liquibase (not read) | Third-party list includes them (the prompt itself names Flyway) | evidenced (proxy page): 10 of the 10 P2 search results name Flyway, for example https://cloudinfraweekly.com/compare/flyway-vs-liquibase (updated December 20, 2026). Lattice appears in none. |
| P3 "how to roll back a failed postgres migration automatically" | Perplexity | Atlas, Flyway named; Lattice not named, own page cited | lattice-sample.example/blog/auto-rollback (own, not read), atlas-docs.example/rollback (not read) | Brand's page is cited but the answer does not name the brand | inferred. I cannot read our page to see why it was not named. Secondary factor, docs depth: Flyway has a dedicated rollback page (see below), evidenced (proxy page). |

## Flyway's own pages (opened, step 3)
| Page | First paragraph answers directly? | Table | Code | Date |
|---|---|---|---|---|
| https://documentation.red-gate.com/fd/postgresql-database-277579325.html (PostgreSQL Database) | No: it is a reference page that starts with supported versions | 1 table in the HTML | code-like elements present (27 matches in the HTML, not inspected one by one) | Page last updated 16 December 2026 |
| https://documentation.red-gate.com/flyway/deploying-database-changes-using-flyway/implementing-a-roll-back-strategy | Partly: opens by framing why database rollback is hard, then covers undo and rollback pipelines | none | none found | Page last updated 18 August 2026, published 11 October 2021 |
| https://documentation.red-gate.com/flyway/flyway-concepts/environments/shadow-and-build-environments | Yes: defines the shadow database as a dev-environment database | none | 4 code-like elements | Page last updated 06 August 2026 |
| https://www.red-gate.com/products/flyway/ (edition page) | n/a, product page | not checked | not checked | no date seen |

All three docs pages carry visible update dates and are written by the vendor, which fits the "docs depth" factor. These facts are about the pages, not about why an engine chose them.

## Factor tally (4 observations)
| Rank | Factor | Count | Evidence |
|---|---|---|---|
| 1 | Third-party list includes them | 2 (P1 ChatGPT, P2 ChatGPT) | evidenced (proxy page) |
| 2 | Older, long-established footprint | 1 (P1 Claude, Tier 2) | inferred |
| 3 | Brand's page cited but answer does not name the brand | 1 (P3 Perplexity, Tier 1) | inferred |

Ties broken by evidence level, then by prompt tier. Docs depth appears as a secondary factor on P1 and P3 (evidenced, proxy page) but was not primary for any observation. No observation was a community-thread win in this log: the Reddit URLs are cited only where Lattice was also named.

## Flyway weaknesses visible in opened pages (quotes under 20 words)
| Weakness | Quote | URL | Source type |
|---|---|---|---|
| Free edition positioned for individuals | "Flyway Community is a free database migrations tool for individual developers and education." | https://www.red-gate.com/products/flyway/ | the competitor itself |
| Undo script generation sits in the paid edition | "Generation of undo scripts for quicker recovery if changes need to be rolled back." (listed under Enterprise) | https://www.red-gate.com/products/flyway/ | the competitor itself |
| Same point from a neutral-ish source | "Skip it if you want rollbacks in the free edition: undo scripts are Enterprise only." | https://stitchdb.com/blog/postgres-migration-tools | third-party page (the site also sells hosted Postgres) |
| Rollback scripts are not enough | "Rollback scripts (aka undo scripts) are no substitute for having a robust backup/restore strategy." | https://documentation.red-gate.com/flyway/deploying-database-changes-using-flyway/implementing-a-roll-back-strategy | the competitor itself |
| Postgres support is a separate dependency | "PostgreSQL support is a separate dependency for Flyway" | https://documentation.red-gate.com/fd/postgresql-database-277579325.html | the competitor itself |
| Rival claim: down files must be pre-written | Atlas guide says pre-written undo files "assume the migration succeeded fully" | https://atlasgo.io/guides/flyway-undo-alternative | a rival's marketing page (Atlas); treat as a claim, not fact |

Note: sources disagree on which Flyway edition holds undo scripts (https://atlasgo.io/guides/atlas-vs-flyway says "Teams"; https://atlasgo.io/guides/flyway-undo-alternative, Redgate's page and StitchDB say Enterprise). I used Redgate's wording and did not resolve older edition names.

## Response plan (top three factors)
1. **Third-party list includes them.** Action: read the two cited lists (`devtoolsweekly.example/best-migration-tools`, `stackcompare.example/flyway-vs-liquibase`) once they are reachable, then send each editor a short, disclosed factual submission: open-source Apache-2.0 core, plans a migration, runs it in a shadow copy, shows lock risk and estimated duration, rolls back automatically if checks fail, PostgreSQL and MySQL supported, SQLite in beta (all from the brief). Do not copy: any paid or undisclosed placement, or a "neutral" comparison page that hides that Lattice wrote it.
2. **Older, long-established footprint.** Action: build dated, specific pages ahead of Lattice 1.0 (changelog, a shadow run walkthrough, design partner write-ups only with permission), so engines with web access find fresh facts. Do not copy: "widely used" language. The brief has 1,900 GitHub stars and 11 design partners (sample numbers), which does not support it.
3. **Brand page cited but not named.** Action: open `blog/auto-rollback` and check that the product name and the one-line claim ("rolls back automatically if checks fail") sit in the title and first paragraph; re-run P3 on Perplexity and compare. Do not copy: Atlas-style claims that rollback plans are computed from the live database, or any statement that Flyway cannot roll back, because the brief does not support the first and this run did not verify the second.

## Not run or not verified
- No live ChatGPT, Claude or Perplexity query; the log is 15 days old.
- All 9 cited log URLs unread; every P1 to P3 factor on an engine-cited page is inferred.
- Edition naming for Flyway undo scripts is inconsistent across sources (above).
- Four observations is a small sample; the tally shows direction only.
