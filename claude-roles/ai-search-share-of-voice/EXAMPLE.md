# Example run: Share of Voice

A recorded run of `/ai-search-share-of-voice` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> What is our share of voice in AI answers versus Flyway, Liquibase, Atlas and Alembic? Use the answers we logged on 2026-12-14.

## The result

# Share of voice: Lattice vs competitors (based on sample data, FICTIONAL)

Source: `answers-log.md`, captured 2026-12-14 (single day). Computed 2026-12-29.

## Denominator

Prompts in scope: 4 (P1 to P4). Engines: ChatGPT, Perplexity, Claude. 12 prompt x engine slots, of which 4 are "not run" (Claude P2, Claude P3, ChatGPT P4, Perplexity P4) and are excluded. **Answers examined: 8.** Total brand mentions across the 8 answers, counting each brand once per answer: **24**.

Definitions:
- Mention rate = answers containing the brand / answers examined (8). Can sum above 100 percent.
- Share of voice = answers containing the brand / total brand mentions in the set (24). Sums to 100 percent.

## Main table (all engines, n = 8 answers)

| Brand | Answers with brand | Mention rate | Share of voice | First-named count | Owned-domain citations (URLs) |
|---|---|---|---|---|---|
| Atlas | 8 | 8/8 = 100.0% | 8/24 = 33.3% | 3 | 1 (atlas-docs.example/rollback) |
| Flyway | 7 | 7/8 = 87.5% | 7/24 = 29.2% | 5 | 2 (flyway-docs.example/postgres, /undo) |
| Lattice | 4 | 4/8 = 50.0% | 4/24 = 16.7% | 0 | 3 (docs/shadow-run, blog/auto-rollback twice) |
| Liquibase | 4 | 4/8 = 50.0% | 4/24 = 16.7% | 0 | 0 |
| Alembic | 1 | 1/8 = 12.5% | 1/24 = 4.2% | 0 | 0 |
| Total | n/a | mention rates sum to 300.0% | 24/24 = 100% (shares sum 100.1% by rounding) | 8 | 6 |

Owned-domain assumption: flyway-docs.example and atlas-docs.example are treated as the docs sites of Flyway and Atlas (fictional domains, assumed from their names). No Liquibase or Alembic domain appears in the log.

Cited URLs (each URL once per answer): 12 in total. Owned: Lattice 3 (25.0%), Flyway 2 (16.7%), Atlas 1 (8.3%), Liquibase 0, Alembic 0. Third party: 6 (50.0%): devtoolsweekly.example 2, stackcompare.example 2, reddit.example 2. Check: 3+2+1+0+0+6 = 12.

Mentions and citations are separate columns: Lattice is mentioned in 4 answers but its owned pages are cited in 3 answers (rows P1 Perplexity, P3 ChatGPT, P3 Perplexity). In P3 Perplexity the page was cited while the name was not in the text, so it counts as a citation but not a mention.

## Worked example (formula with real numbers)

Lattice mentions: P1 Perplexity, P2 Perplexity, P3 ChatGPT, P4 Claude = 4 answers.
Mention rate = 4 / 8 = 50.0%.
Share of voice = 4 / 24 = 16.7%, where 24 = Flyway 7 + Liquibase 4 + Atlas 8 + Alembic 1 + Lattice 4.
Cross-check by answer: brands per answer are 4, 3, 3, 3, 4, 3, 2, 2 = 24.

## Split by engine (all cells are small n, fewer than 5 answers)

*ChatGPT (n = 3, small n), total mentions 10*

| Brand | Answers | Mention rate | Share of voice | First-named | Owned URL cited |
|---|---|---|---|---|---|
| Flyway | 3 | 100.0% | 30.0% | 3 | 2 |
| Atlas | 3 | 100.0% | 30.0% | 0 | 0 |
| Liquibase | 2 | 66.7% | 20.0% | 0 | 0 |
| Lattice | 1 | 33.3% | 10.0% | 0 | 1 |
| Alembic | 1 | 33.3% | 10.0% | 0 | 0 |

*Perplexity (n = 3, small n), total mentions 9*

| Brand | Answers | Mention rate | Share of voice | First-named | Owned URL cited |
|---|---|---|---|---|---|
| Atlas | 3 | 100.0% | 33.3% | 2 | 1 |
| Flyway | 3 | 100.0% | 33.3% | 1 | 0 |
| Lattice | 2 | 66.7% | 22.2% | 0 | 2 |
| Liquibase | 1 | 33.3% | 11.1% | 0 | 0 |
| Alembic | 0 | 0.0% | 0.0% | 0 | 0 |

*Claude (n = 2, small n), total mentions 5*

| Brand | Answers | Mention rate | Share of voice | First-named | Owned URL cited |
|---|---|---|---|---|---|
| Atlas | 2 | 100.0% | 40.0% | 1 | 0 |
| Flyway | 1 | 50.0% | 20.0% | 1 | 0 |
| Liquibase | 1 | 50.0% | 20.0% | 0 | 0 |
| Lattice | 1 | 50.0% | 20.0% | 0 | 0 |
| Alembic | 0 | 0.0% | 0.0% | 0 | 0 |

Check: engine totals 10 + 9 + 5 = 24. Owned URLs: ChatGPT 5 cited URLs (Lattice 1 = 20.0%, Flyway 2 = 40.0%, third party 2 = 40.0%); Perplexity 7 cited URLs (Lattice 2 = 28.6%, Atlas 1 = 14.3%, third party 4 = 57.1%); Claude 0 cited URLs.

Tier split: no tiers in the log, skipped.

## Three observations

1. Lattice is named in half of the answers (4 of 8) but holds 16.7% share of voice, level with Liquibase and well behind Atlas (33.3%) and Flyway (29.2%), because those two appear in 8 and 7 answers. Lattice was never first named (0 of 8); Flyway was first in 5 and Atlas in 3.
2. Perplexity names Lattice most (2 of 3 answers, 22.2% share on that engine) and ChatGPT least (1 of 3, 10.0%). Each cell is 3 answers or fewer, so this is a pattern to check, not a ranking.
3. Lattice owned pages are the most cited owned domain: 3 of 12 cited URLs (25.0%) against Flyway 2 and Atlas 1. In 1 of those 3 answers (P3 Perplexity) the page was used but Lattice was not named in the text.

## Limits

This is 8 answers from 4 prompts on a single day, captured once each (variance unknown), with 4 of 12 slots not run, and the prompts were chosen by hand, so these percentages describe this log only and say nothing about "the market". Every engine cell has fewer than 5 answers. The weekly tracking history uses 20 prompts per engine, so this log is a small excerpt of it and its numbers should not be compared with that history. Answers were pasted summaries, so brand order and mentions depend on how the capturer summarised them.
