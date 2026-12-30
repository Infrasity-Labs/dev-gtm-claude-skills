# Example run: Prompt Scorecard

A recorded run of `/ai-search-prompt-scorecard` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Score our tracked prompts and tell me which ones we win. Which are the work queue?

## The result

# Prompt Scorecard: Lattice, based on sample data (fictional)

Source: answers-log.md (captured 2026-12-14), brief product-brief.md. Scores computed by script.

## Scoring rules
Per engine answer, max 4 points: Mention (1 if Lattice named), Cite (1 if lattice-sample.example listed as a source), Accuracy (1 only if the log records a statement about Lattice that matches the brief; 0 "n/a" if not mentioned; 0 "not assessable" if no description logged), Position (1 if Lattice is in the first two listed brands; order taken from the log, an assumption). A citation on Claude (no sources shown) scores 0 "not observable", so those scores are a floor. Prompt score = average over engines run.
Status cut points (convention, not law): Won >= 3; Contested 1.5 to under 3; Lost < 1.5.
Tiers: no labels supplied, so tier 2 is assumed for all prompts.

## Table
| Prompt | Tier | Engines run | Mention | Cite | Accuracy | Position | Score | Status |
|---|---|---|---|---|---|---|---|---|
| P1 best tool for safe postgres schema migrations | 2 (assumed) | ChatGPT, Perplexity, Claude | 1 of 3 | 1 of 2 observable (Claude not observable) | 1 (Perplexity "runs a shadow copy" matches brief); ChatGPT, Claude n/a | 0 of 3 (Perplexity lists Lattice third) | (0+3+0)/3 = 1.0 | Lost |
| P2 flyway vs liquibase vs atlas for a 60 engineer team | 2 (assumed) | ChatGPT, Perplexity | 1 of 2 | 0 of 2 | 0 (Perplexity "an alternative": not assessable) | 0 of 2 (fourth) | (0+1)/2 = 0.5 | Lost |
| P3 how to roll back a failed postgres migration automatically | 2 (assumed) | ChatGPT, Perplexity | 1 of 2 | 2 of 2 | 1 (ChatGPT "automatic rollback" matches brief); Perplexity n/a | 0 of 2 (ChatGPT lists third) | (3+1)/2 = 2.0 | Contested |
| P4 what is a shadow database migration test | 2 (assumed) | Claude | 1 of 1 | not observable | 0 (not assessable, no description logged) | 1 of 1 (second) | 2/1 = 2.0 (floor) | Contested |

Per-answer points: P1 ChatGPT 0, Perplexity 3, Claude 0 (cite n/o); P2 ChatGPT 0, Perplexity 1; P3 ChatGPT 3, Perplexity 1; P4 Claude 2 (cite n/o).
Not observable citations: P1 (1 answer), P4 (1 answer).

## Status counts
Won 0, Contested 2 (P3, P4), Lost 2 (P1, P2). Total 4 = rows in table.

## Work queue and levers (only 2 Lost prompts exist, so fewer than 5)
1. P2 (score 0.5, tier 2): lever = own page plus community. Create a Lattice vs Flyway/Liquibase/Atlas comparison page (folder 04-answer-pages, ai-search-comparison-pages); the log shows Perplexity cited reddit.example/r/golang/thread-b7, so see 06-reddit-and-forums (ai-search-cited-threads).
2. P1 (score 1.0, tier 2): lever = third-party. devtoolsweekly.example/best-migration-tools is cited by ChatGPT and Perplexity; pursue inclusion via 05-listicles (ai-search-pitch-writer). Also recheck Claude with a sourced engine, as its citation is not observable.

Watch (Contested): P3 Perplexity cites the Lattice blog but does not name it: strengthen naming in the page (04-answer-pages).

## Week-over-week
No prior scores provided, so no changes are reported. Thresholds recorded above for future weeks.
