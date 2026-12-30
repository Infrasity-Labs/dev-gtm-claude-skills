# Example run: Gap Report

A recorded run of `/ai-search-gap-report` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Using the citation inventory we just built, tell me where AI cites other people and we are missing, and what we should publish or pitch first.

## The result

# Citation Gap Report: Lattice, 2026-12-29

Role: The Claude AI Search Lead. Brand: Lattice (FICTIONAL). Chained input: an earlier sample run (4 prompts, 9 real sample-log URLs all unread, 40 proxy search results all read) plus the fictional answers log `answers-log.md` (captured 2026-12-14). Everything about engine behaviour below is "based on sample data"; nothing was run live.

Prompts examined: 4 (fewer than the 10 recommended; the log has only 4). Tiers were not supplied, so I applied the Intent Tiers rule: P1 Tier 2 (asks for a choice among tools), P2 Tier 2 (names products), P3 Tier 1, P4 Tier 1. Tier weight: Tier 2 = 2, Tier 1 = 1.

## Summary (counts by gap type, 4 prompts)
| Gap type | Count | Prompts |
|---|---|---|
| Own-page gap | 0 | none: own coverage could not be checked, so this type was not allowed |
| Own-page weak | 0 | none: own pages not opened |
| Third-party gap | 2 | P1, P2 (both provisional) |
| Fact gap | 0 | (P2 Perplexity has a Fact-gap symptom, a one-line "alternative" mention with no link, recorded under P2) |
| No gap | 2 | P3, P4 (both provisional) |

## Own coverage check
- Sitemap: fetched `https://lattice-sample.example/sitemap.xml`; failed with `getaddrinfo ENOTFOUND lattice-sample.example` (fictional domain). Coverage is **unverified**.
- Site search: web search `site:lattice-sample.example migration` returned no results (one provider answered, others were rate-limited, so this is weak evidence and not proof of absence).
- What the log and brief say exists (not opened, so not rated): `lattice-sample.example/docs/shadow-run` (cited by Perplexity for P1), `lattice-sample.example/blog/auto-rollback` (cited by ChatGPT and Perplexity for P3), the docs site quickstart and a 14-post blog (brief). Rating for every own page: **unverified**.

## Ranked gaps
Score = tier weight x N / effort. N = engines citing third-party pages for the prompt that do not cite Lattice's own page. Effort: low 1, medium 2, high 3.

| Rank | Prompt | Gap type | Evidence URLs | Own page | Effort | Score (arithmetic) | Fix |
|---|---|---|---|---|---|---|---|
| 1 | P2 "flyway vs liquibase vs atlas for a 60 engineer team" (Tier 2) | Third-party gap, provisional (ChatGPT does not name Lattice; Perplexity names it only as "an alternative", no link) | stackcompare.example/flyway-vs-liquibase (ChatGPT, Perplexity), reddit.example/r/golang/thread-b7 (Perplexity); all unread | no own page cited by either engine; closest unverified | high 3 | 2 x 2 / 3 = **1.33** | See fix 1 below. |
| 2 | P1 "best tool for safe postgres schema migrations" (Tier 2) | Third-party gap, provisional (ChatGPT and Claude do not name Lattice; Perplexity names it third) | devtoolsweekly.example/best-migration-tools (ChatGPT, Perplexity), flyway-docs.example/postgres (ChatGPT), reddit.example/r/devops/thread-a1 (Perplexity); all unread. Claude cited nothing | docs/shadow-run is cited by Perplexity only; unverified | high 3 | 2 x 1 / 3 = **0.67** (N=1: only ChatGPT cites others without citing us) | See fix 2 below. |
| 3 | P3 "how to roll back a failed postgres migration automatically" (Tier 1) | No gap, provisional (own blog cited by both engines; ChatGPT names Lattice) | lattice-sample.example/blog/auto-rollback (own, unread) | blog/auto-rollback, unverified | n/a | 1 x 0 / n/a = **0** (N=0, both engines cite own page) | None. Watch item: Perplexity cites the page but does not name Lattice in the answer; re-check after the page is opened. |
| 4 | P4 "what is a shadow database migration test" (Tier 1) | No gap, provisional (Claude names Lattice; no citations shown, so citation not assessable) | none shown | not identified; docs/shadow-run is the likely page, unverified | n/a | 1 x 0 / n/a = **0** (N=0, no citations) | None until an engine with citations is run on P4. |

### Fix 1 (P2, rank 1)
- Third-party target: `stackcompare.example/flyway-vs-liquibase`, cited on two engines. First read it (not read in this run). If it names no Lattice, approach its publisher with a factual, disclosed submission (see Domain List for the access route). Do not ask for a ranking.
- Own page: sitemap unverified, so first check the real sitemap for an existing comparison page. If none exists, create "Lattice vs Flyway, Liquibase and Atlas for a 60-engineer team". First paragraph must answer: "For a team of about 60 engineers on PostgreSQL or MySQL, when does Lattice fit and when does a competitor fit?" Only claims from the brief: Apache-2.0 open core, plans and runs a migration in a shadow copy, shows lock risk and estimated duration, automatic rollback if checks fail, Postgres and MySQL supported, SQLite beta, Cloud 40 USD per seat per month. Competitor facts must be taken from each vendor's current docs at write time (not done here).
- Proxy corroboration (search results, not AI citations): the top 10 results for this prompt that I opened include three Atlas vendor guides, for example https://atlasgo.io/guides/atlas-vs-flyway, and independent comparisons such as https://andrew.ooo/answers/flyway-vs-liquibase-vs-atlas-vs-dbmate-database-migrations-2026; none of the 10 names Lattice.

### Fix 2 (P1, rank 2)
- Third-party targets: `devtoolsweekly.example/best-migration-tools` (two engines) and `reddit.example/r/devops/thread-a1` (read the subreddit rules and disclose affiliation before any reply; see Rules Check). Both unread here.
- Own page: `docs/shadow-run` exists per the log but is unverified. Check whether it, or another page, answers the broad question in its first paragraph: "How do I run a PostgreSQL schema migration safely?" If not, add a short direct-answer page that leads with the plan, shadow copy, lock risk and rollback sequence from the brief, and links to shadow-run.
- Proxy corroboration: of the top 10 search results for P1 that I opened, pages such as https://pgfence.com/ and https://github.com/dsecurity49/safe-migrate address lock risk in Postgres migrations, and none names Lattice.

## Could not check
- Sitemap: not fetched (fictional domain, ENOTFOUND). Own-page coverage for all four prompts is unverified.
- All 9 log URLs, including Lattice's own two, were not read; the third-party gap types rest on the engine answers, not on page text. They may change once the pages are read (for example, devtoolsweekly may already list Lattice).
- Claude answers for P1 and P4 showed no citations; P2 and P3 had no Claude capture.
- Live engines were not queried; the log is 2026-12-14 data, 15 days old on the report date.
- Only 4 prompts, so the ranking is a worked example and not a full backlog. The weekly tracking history (sample, 20 prompts per engine) has no per-prompt data.
- Tiers were assigned by me using the Intent Tiers rule.
