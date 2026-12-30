# Example run: Docs Gap Finder

A recorded run of `/cmo-docs-gap-finder` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> What is missing from our docs? People keep asking the same questions. Find docs gaps and tell me what to write first.

## The result

# Docs gap finder: Atlas docs as stand-in for Lattice (2026-12-29)

Honesty note: Lattice (FICTIONAL, see `product-brief.md`) has no public issues or docs, so the real-data path cannot run on it. This run uses the real public Atlas docs and GitHub Discussions as a labelled stand-in. Nothing below describes Lattice. Tags marked "keyword match" rest on text searches of pages I fetched, not a full reading; the evidence column says which.

## Docs map
Source: https://atlasgo.io/sitemap.xml (opened) lists 729 URLs. Counts by first path segment: guides 266, changelog 133, blog 123, faq 48, integrations 32, hcl 19, cloud 14, versioned 13, monitoring 11, getting-started 9, scripts 8, atlas-schema 7, use-cases 6, testing 6, declarative 4, concepts 4, orms 2, lint 2, inspect 2, compare 2. Top level reading path: https://atlasgo.io/getting-started (says "about 5 minutes"), declarative, versioned, concepts, FAQ. Last-updated dates are not shown on most pages; FAQ pages carry a published date in page metadata (for example checksum-mismatch 2025-08-20, atlas-without-cloud 2026-10-25). Current version shown on the site banner: Atlas v1.4 (2026-11-17).

## Question log (31 rows)
Questions are real GitHub Discussions in ariga/atlas, read through the GitHub GraphQL API (title, body, accepted answer). Resolved = a marked answer exists. Titles are shortened, not reworded in meaning. Public discussions only, no personal data.

| Id | Discussion | Date | Resolved | Question (from title and body) | Theme | Docs status | Evidence |
|---|---|---|---|---|---|---|---|
| Q1 | https://github.com/ariga/atlas/discussions/3774 | 2026-08-16 | no | Compare dev and prod databases to create a migration file | Install/Env | answered but hard to find | keyword match: https://atlasgo.io/declarative/diff mentions `schema diff` 13 times; no page for comparing two environments |
| Q2 | https://github.com/ariga/atlas/discussions/3487 | 2025-05-07 | yes | Is there a way to squash migrations? (>70 files) | Versioned | missing | no 'squash' text in any fetched docs page, no sitemap URL; answer in discussion points to #3248 |
| Q3 | https://github.com/ariga/atlas/discussions/3484 | 2025-05-04 | yes | Changelogs? Way to view or track schema changes like Liquibase | Versioned | missing | no page mapping a Liquibase-style changelog to Atlas versioned migrations found; only the discussion answer explains it |
| Q4 | https://github.com/ariga/atlas/discussions/3478 | 2025-04-29 | yes | Error: postgres: querying system variables: pq: SSL is not enabled on the server | Errors | answered but hard to find | only `sslmode=disable` appears inside example URLs at https://atlasgo.io/getting-started ; no troubleshooting entry for this error |
| Q5 | https://github.com/ariga/atlas/discussions/3435 | 2025-03-21 | no | Postgres dev database in Azure DevOps without Docker-in-Docker | Dev database | answered but hard to find | https://atlasgo.io/concepts/dev-database mentions an existing database once (keyword match, not read end to end) |
| Q6 | https://github.com/ariga/atlas/discussions/3283 | 2024-12-25 | yes | How should AUTO_INCREMENT be handled in the MySQL declarative workflow? | Objects/data | missing | no AUTO_INCREMENT page in sitemap; the word appears only inside DDL samples; answer says behaviour changed in a binary |
| Q7 | https://github.com/ariga/atlas/discussions/3246 | 2024-12-09 | no | What is OSS and free, and what is not? | Login/pricing | answered but hard to find | https://atlasgo.io/pricing opened (a Community mention, plan comparison); question unanswered in thread |
| Q8 | https://github.com/ariga/atlas/discussions/3224 | 2024-11-18 | no | Declarative workflow without logging in? | Login/pricing | answered well | https://atlasgo.io/faq/atlas-without-cloud (published 2026-10-25, after the question) and the getting-started note that login is optional |
| Q9 | https://github.com/ariga/atlas/discussions/2987 | 2024-07-18 | no | MySQL connector without docker access (devcontainer) | Dev database | answered but hard to find | https://atlasgo.io/faq/docker-in-docker covers the Atlas image only; dev-database page covers non-docker URLs in passing |
| Q10 | https://github.com/ariga/atlas/discussions/2856 | 2024-06-12 | no | How to log in from the command line (no browser)? | Login/pricing | answered but hard to find | https://atlasgo.io/faq/atlas-without-cloud keywords include bot token; 3 'token' mentions; not read in depth |
| Q11 | https://github.com/ariga/atlas/discussions/2809 | 2024-05-28 | no | K8s operator: checksum mismatch, why? | Versioned | answered well | https://atlasgo.io/faq/checksum-mismatch exists (published 2025-08-20, after the question) |
| Q12 | https://github.com/ariga/atlas/discussions/2745 | 2024-05-04 | no | Single database with many schemas | Scoping | answered but hard to find | search_path described across declarative/diff (9 mentions), dev-database (5) and atlas-schema/sql (5), no single recipe |
| Q13 | https://github.com/ariga/atlas/discussions/2712 | 2024-04-23 | no | How to manage data migrations (k8s job, no down migrations)? | Objects/data | answered but hard to find | https://atlasgo.io/guides/testing/data-migrations is about testing data migrations, https://atlasgo.io/faq/seed-data about seeding; no deploy-time how-to |
| Q14 | https://github.com/ariga/atlas/discussions/2636 | 2024-03-21 | yes | Check that versioned migrations are up to date with the schema | Versioned | missing | versioned/diff page has 0 mentions of exit-code behaviour; answer in discussion uses `schema diff` |
| Q15 | https://github.com/ariga/atlas/discussions/2501 | 2024-02-02 | no | Prevent AUTO_INCREMENT value comparison in inspect and diff | Objects/data | missing | same as Q6: no AUTO_INCREMENT doc page |
| Q16 | https://github.com/ariga/atlas/discussions/2233 | 2023-10-30 | yes | Functions and stored procedures not in diff output | Objects/data | answered well | https://atlasgo.io/guides/postgres/functions and https://atlasgo.io/guides/testing/procedures exist; the answer says the feature needed login at that time |
| Q17 | https://github.com/ariga/atlas/discussions/2134 | 2023-09-28 | no | Handling a single schema.sql (multi-file source) | Versioned | answered but hard to find | atlas-schema/sql has 8 mentions of directory/glob sources; not a task-named page |
| Q18 | https://github.com/ariga/atlas/discussions/1995 | 2023-08-17 | yes | migrate diff fails after migrate apply: database is not clean | Dev database | answered well | https://atlasgo.io/concepts/dev-database explains the dev database (52 mentions of schema scoping) |
| Q19 | https://github.com/ariga/atlas/discussions/1994 | 2023-08-16 | yes | Migrate programmatically without the CLI | SDK/testing | answered well | https://atlasgo.io/faq/migrations-with-golang opened |
| Q20 | https://github.com/ariga/atlas/discussions/1830 | 2023-07-06 | yes | What does HCL mean? | Concepts | missing | https://atlasgo.io/atlas-schema/hcl has 0 mentions of 'HashiCorp Configuration'; no glossary URL in sitemap |
| Q21 | https://github.com/ariga/atlas/discussions/2352 | 2023-12-08 | yes | Exclude an enum type | Scoping | answered but hard to find | keyword match: `--exclude` appears once at https://atlasgo.io/declarative/diff ; the answer says a PR fixed the bug |
| Q22 | https://github.com/ariga/atlas/discussions/3582 | 2025-08-22 | no | Declarative approach with Drizzle and multi-developer testing | SDK/testing | missing | https://atlasgo.io/guides/orms/drizzle opened, 1 mention of team/shared, no multi-developer testing setup |
| Q23 | https://github.com/ariga/atlas/discussions/2670 | 2024-04-09 | yes | Is the cloud only for CI/CD or a feature paywall? | Login/pricing | product limitation | roadmap and licensing decision; the answer links https://atlasgo.io/features |
| Q24 | https://github.com/ariga/atlas/discussions/3775 | 2026-08-16 | yes | CI/CD project pricing hard to justify on a pre-public project | Login/pricing | product limitation | pricing decision; answer says no cheaper tier planned |
| Q25 | https://github.com/ariga/atlas/discussions/3551 | 2025-07-16 | no | Down migrations are not a myth (no explicit down) | Versioned | answered well | https://atlasgo.io/versioned/down exists |
| Q26 | https://github.com/ariga/atlas/discussions/3620 | 2025-11-15 | no | Run an Atlas sqlite migration in a unit test | SDK/testing | missing | sitemap testing pages list no sqlite unit test guide; the sqlite automatic-migrations page has 0 testing mentions |
| Q27 | https://github.com/ariga/atlas/discussions/2482 | 2024-01-25 | no | Skip the schema name in migrate diff output | Scoping | answered but hard to find | versioned/diff mentions schema options 19 times (keyword match), no direct answer found; status unverified in detail |
| Q28 | https://github.com/ariga/atlas/discussions/2254 | 2023-11-05 | yes | How to constrain to specific schemas (Supabase) | Scoping | answered but hard to find | search_path in 4 pages; answer in discussion |
| Q29 | https://github.com/ariga/atlas/discussions/2900 | 2024-06-27 | no | Use a different migration file format/name | Versioned | answered but hard to find | versioned/diff has 22 mentions of format; asker quoted the doc and was still stuck |
| Q30 | https://github.com/ariga/atlas/discussions/2400 | 2023-12-22 | no | Better documentation for HCL column default values | Concepts | missing | atlas-schema/hcl has 0 `default =` examples (https://atlasgo.io/atlas-schema/hcl-types not opened) |
| Q31 | https://github.com/ariga/atlas/discussions/2871 | 2024-06-17 | no | Locked features and monetization model | Login/pricing | product limitation | licensing question; needs a product answer, not a doc |

## Theme counts
- Versioned migrations: 7 (Q2, Q3, Q11, Q14, Q17, Q25, Q29)
- Login, licensing and pricing: 6 (Q7, Q8, Q10, Q23, Q24, Q31)
- Objects and data (AUTO_INCREMENT, functions, data migrations): 4 (Q6, Q13, Q15, Q16)
- Schema scoping: 4 (Q12, Q21, Q27, Q28)
- Dev database: 3 (Q5, Q9, Q18)
- SDK and testing: 3 (Q19, Q22, Q26)
- Concepts and reference: 2 (Q20, Q30)
- Install and environment: 1 (Q1)
- Errors: 1 (Q4)
Total 31. Docs status counts: answered well 6, answered but hard to find 13, missing 9, outdated 0, product limitation 3 (Q23, Q24, Q31).

## Gap ranking
Score = questions x severity / effort. Questions counted = rows tagged missing or hard to find (product limitations excluded and flagged). Severity: 3 blocks first success, 2 blocks a common task, 1 annoyance. Effort: 1 under a day, 2 a few days, 3 a week or more.

| Rank | Gap | Doc type | Question ids | Q x Sev / Effort | Score |
|---|---|---|---|---|---|
| 1 | Scope Atlas to one schema, many schemas, excludes | how-to | Q12, Q21, Q27, Q28 | 4 x 2 / 1 | 8.0 |
| 2 | Dev database without Docker (devcontainer, CI agents) | how-to | Q5, Q9 | 2 x 3 / 1 | 6.0 |
| 3 | Manage a versioned migration directory (squash, changelog mapping, file naming, multi-file source, sync check) | how-to plus concept | Q2, Q3, Q14, Q17, Q29 | 5 x 2 / 2 | 5.0 |
| 4 | What is free and what needs login, and CLI login for CI | reference | Q7, Q10 | 2 x 2 / 1 | 4.0 |
| 5 | AUTO_INCREMENT handling and deploy-time data migrations | how-to | Q6, Q13, Q15 | 3 x 2 / 2 | 3.0 |
| 6 | Testing recipes: sqlite unit tests, ORM multi-developer setup | how-to | Q22, Q26 | 2 x 2 / 2 | 2.0 |
| 7 | Glossary and HCL default values | reference | Q20, Q30 | 2 x 1 / 1 | 2.0 |
| 8 | Error troubleshooting index (SSL error) | troubleshooting | Q4 | 1 x 2 / 1 | 2.0 |
| 9 | Compare two environments with `schema diff` | how-to | Q1 | 1 x 2 / 1 | 2.0 |

Ranks 6 to 9 are ties on score. Product decisions: Q2 (squash) may need a feature, and Q23, Q24, Q31 are pricing or roadmap questions. Documentation cannot close them without a decision from the product owner.

## Competitor page types (comparison, 2 tools)
Compared against the Atlas sitemap (grep for the URL words, result noted):
1. Glossary page: Liquibase has one (https://docs.liquibase.com/ links "Glossary", opened). Atlas sitemap has no glossary URL. Tied to Q20.
2. Leading practices: Liquibase "Leading practices" (same page). Atlas sitemap has no best-practice URL.
3. Upgrade guide for a major version: Liquibase "Coming from 5.x? Upgrade guide" (same page). No upgrade URL in the Atlas sitemap.
4. Guided evaluation trial: Flyway "Autopilot" (https://documentation.red-gate.com/flyway, opened). No equivalent found in the Atlas sitemap.
5. Top-level troubleshooting hub: Liquibase "Troubleshoot" (same Liquibase page). Atlas has topic pages (https://atlasgo.io/versioned/troubleshoot) but a request to https://atlasgo.io/troubleshooting returned 404.
Atlas does publish an llms.txt (HTTP 200), so that page type is not a gap. Flyway also lists a command reference per command; Atlas has https://atlasgo.io/cli-reference (HTTP 200, not read).

## Top 5 briefs
**1. Schema scoping recipes.** Audience: Supabase, shared-schema users. Must answer: Q12, Q21, Q27, Q28. Outline: `search_path` in URLs, `--exclude` and `--include`, many-schema setups, output without schema qualifiers. Owner: docs engineer.
**2. Dev database without Docker.** Audience: engineers in devcontainers and CI agents. Must answer: Q5, Q9 (and link Q18). Outline: why a dev database is needed, three options (existing empty database, local server, managed database), URL examples per engine, a Docker-free CI example, a safety warning about not pointing at real data. Owner role: developer advocate with docs engineer review.
**3. Manage a versioned migration directory.** Audience: teams with 70 or more migration files. Must answer: Q2, Q3, Q14, Q17, Q29. Outline: Liquibase changelog mapping table, naming format, keeping the directory in sync with the desired schema in CI, what to do about squashing (state honestly if not supported; product decision flagged). Owner: product marketing with an engineer.
**4. Free versus login-required features.** Audience: evaluators. Must answer: Q7, Q10. Outline: a feature table by edition, how to log in non-interactively in CI (the FAQ keywords mention a bot token, confirm it), a link to the without-login FAQ. Owner: product marketing, legal review. Product limitations Q23, Q24, Q31 need a product owner answer first.
**5. AUTO_INCREMENT and data migrations.** Audience: MySQL users and teams moving from Alembic-style tools. Must answer: Q6, Q13, Q15. Outline: how AUTO_INCREMENT is treated in diff and inspect (confirm current behaviour with a product engineer, the discussion says it changed), deploy-time data migration pattern. Owner: docs engineer.
