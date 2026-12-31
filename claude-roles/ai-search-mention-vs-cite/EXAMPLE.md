# Example run: Mention vs Cite

A recorded run of `/ai-search-mention-vs-cite` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Are we named or linked? Give me a mention vs cite report for Lattice from our captured answers.

## The result

# Mention vs Cite: Lattice, based on sample data (fictional)

Source: answers-log.md, captured 2026-12-14. 8 answers, 4 prompts. Owned domain: lattice-sample.example. Counts computed by script; outcomes below were classified by it.

## Definitions
- Mention: the name "Lattice" appears in the answer text.
- Citation: a URL on lattice-sample.example is listed as a source.
- Third-party citation: a page on another domain, even if it names Lattice. It is never counted as a brand citation.
- Citations not observable: the engine showed no sources. The citation side is unknown, so those answers are excluded from every citation rate but still count in mention rates.

## Counts per engine (counts first)
| Engine | Answers | Both | Mention only | Citation only | Neither | Citations not observable |
|---|---|---|---|---|---|---|
| ChatGPT | 3 (P1, P2, P3) | 1 | 0 | 0 | 2 | 0 |
| Perplexity | 3 (P1, P2, P3) | 1 | 1 | 1 | 0 | 0 |
| Claude | 2 (P1, P4) | 0 | 0 | 0 | 0 | 2 (P1: mention no; P4: mention yes) |
| Total | 8 | 2 | 1 | 1 | 2 | 2 |

## Rates (over observable answers; small samples, read as direction only)
- Mention rate: ChatGPT 1 of 3, Perplexity 2 of 3, Claude 1 of 2, all engines 4 of 8.
- Owned citation rate: ChatGPT 1 of 3, Perplexity 2 of 3, Claude not observable, all observable 3 of 6.

## Lists by outcome (prompt numbers)
- Both: P1 Perplexity, P3 ChatGPT.
- Mention only: P2 Perplexity ("an alternative", no link).
- Citation only: P3 Perplexity (log says Lattice not named but lattice-sample.example/blog/auto-rollback is cited).
- Neither: P1 ChatGPT, P2 ChatGPT.
- Mention yes, citations not observable: P4 Claude.
- Mention no, citations not observable: P1 Claude. Not Neither: unknown, recheck on a sourced engine.

## Third-party citations (not counted as brand citations)
devtoolsweekly.example (P1 ChatGPT, P1 Perplexity), flyway-docs.example (P1 ChatGPT, P3 ChatGPT), reddit.example (P1 Perplexity, P2 Perplexity), stackcompare.example (P2 ChatGPT, P2 Perplexity), atlas-docs.example (P3 Perplexity). Whether any of these pages name Lattice: not verified (sample domains cannot be fetched).

## Mention only: what was cited instead
Only one such answer (P2 Perplexity), so only two domains exist, not three: stackcompare.example/flyway-vs-liquibase (a rival comparison page) and reddit.example/r/golang/thread-b7 (a community thread). Both are third-party; neither is Lattice-owned.

## Citation only: why not named
Single case (P3 Perplexity). The log does not say why; plausible: the engine summarised the page without attributing it. Not verified, since the answer text was not captured.

## Interpretation and action
- Both (2): working; protect the pages (lattice-sample.example/docs/shadow-run, /blog/auto-rollback).
- Mention only: engine knows the name but had no owned page to cite for P2 (comparison); create or fix an owned comparison page.
- Citation only: the page is used; strengthen brand naming in the page's first lines for P3.
- Neither (P1, P2 on ChatGPT): earn third-party coverage (the devtoolsweekly.example list is cited on both engines for P1) plus an owned page.
- Not observable: do not draw conclusions; use a sourced engine to recheck.

## Priority gaps (no tier labels supplied; assumed tier 2 for all prompts)
Neither on Tier 2: P1 ChatGPT, P2 ChatGPT.
