# Example run: Weekly Snapshot

A recorded run of `/ai-search-weekly-snapshot` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Monday snapshot for Lattice AI search, week of 2026-12-14. What changed vs last week and what do we do next?

## The result

# Weekly snapshot: Lattice AI search, week of 2026-12-14 (FICTIONAL data, based on sample)

**Headline:** across 60 answers (20 prompts x 3 engines) Lattice was named in 12 and cited in 7, up 1 mention and 2 citations on last week (11 and 5), a change too small to call a trend.

Sources: this week from `tracking-history.csv` row 2026-12-14 cross-checked with `answers-log.md` (captured 2026-12-14); last week from the 2026-12-07 rows. Prompt set check: `prompts_run` is 20 on every engine in both weeks, so the sets are treated as the same (the CSV does not list the prompts themselves, assumption).

| Engine | Mentions (this week / last week) | Citations (this week / last week) | Change vs last week |
|---|---|---|---|
| ChatGPT | 3 / 3 | 2 / 1 | mentions 0, citations +1 |
| Perplexity | 7 / 6 | 5 / 4 | mentions +1, citations +1 |
| Claude | 2 / 2 | 0 / 0 | mentions 0, citations 0 |
| Total (of 60 answers each week) | 12 / 11 | 7 / 5 | mentions +1, citations +2 |

Arithmetic: mentions 3+7+2 = 12 vs 3+6+2 = 11 (+1); citations 2+5+0 = 7 vs 1+4+0 = 5 (+2). Mentions and citations are different events: a citation is a Lattice URL shown as a source, a mention is the brand named in the text.

Cross-check with the log excerpt: the 8 captured answers (4 prompts) show 4 mentions and 3 citations (ChatGPT 1 and 1, Perplexity 2 and 2, Claude 1 and 0). These sit within the weekly totals above (ChatGPT 1 of 3, Perplexity 2 of 7, Claude 1 of 2 mentions; citations 1 of 2, 2 of 5, 0 of 0), so no conflict. The weekly table uses the history totals because the log covers 4 of the 20 prompts, assumed.

## Movers

Per-prompt movers not available: the history holds counts only, and no per-prompt outcomes for 2026-12-07 were provided, so no before/after can be stated per prompt. This week's per-prompt outcomes (after state only, before = not available):
- P1 Perplexity: Cited and mentioned.
- P2 Perplexity: Mentioned only.
- P3 ChatGPT: Cited and mentioned.
- P3 Perplexity: Cited only (page used, brand not named).
- P4 Claude: Mentioned only.
- P1 ChatGPT, P1 Claude, P2 ChatGPT: Absent.

Engine-level movers: Perplexity +1 mention and +1 citation; ChatGPT +1 citation. These are changes of one answer each out of 20, so do not read them as a trend. Over the 4 recorded weeks, Perplexity mentions went 4, 5, 6, 7 (steady rise of 1 per week) and Perplexity citations 3, 3, 4, 5; this is the only consistent direction, still 4 data points.

No change log was provided, so no movement is linked to shipped work.

## Competitor note

| Engine | Top competitor this week (mentions of 20) | Last week | Gap to Lattice mentions |
|---|---|---|---|
| ChatGPT | Flyway 14 | Flyway 14 | 14 - 3 = 11 (last week 11) |
| Perplexity | Atlas 14 | Atlas 13 | 14 - 7 = 7 (last week 13 - 6 = 7) |
| Claude | Flyway 16 | Flyway 16 | 16 - 2 = 14 (last week 14) |

Rank change vs last week: none (Atlas has led Perplexity since 2026-12-07; it was Flyway on 2026-11-30 at 13). The gap to the leader did not close on any engine, even where Lattice rose.

## Next actions (3)

1. Make the P3 Perplexity case a naming win: that answer cited lattice-sample.example/blog/auto-rollback without naming Lattice (log, 2026-12-14). State "Lattice" and the automatic rollback benefit plainly in the first paragraph of that page, then re-check P3 next week.
2. Re-run Claude on the weekly prompts with web search on. Claude is at 2 of 20 mentions and 0 citations, and the only logged Claude answer with detail (P1) had no web access, so the engine is not measured properly (log note on P1 Claude).
3. Go after the third-party pages that both ChatGPT and Perplexity cite on P1: devtoolsweekly.example/best-migration-tools. ChatGPT cited it and did not name Lattice (P1 ChatGPT: Absent), Perplexity cited it and did (P1). Ask for an accurate listing, disclosing affiliation.

## History row for this week

`week_start,engine,prompts_run,brand_mentions,brand_citations,top_competitor,top_competitor_mentions`
```
2026-12-14,ChatGPT,20,3,2,Flyway,14
2026-12-14,Perplexity,20,7,5,Atlas,14
2026-12-14,Claude,20,2,0,Flyway,16
```
These three rows are already in `tracking-history.csv` and match the values above, so they were not appended again (no duplicate).
