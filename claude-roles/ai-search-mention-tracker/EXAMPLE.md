# Example run: Mention Tracker

A recorded run of `/ai-search-mention-tracker` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Check if Lattice shows up in the AI engines. Here is what we captured on 2026-12-14. Log where we are named or cited and give me the tracker file.

## The result

# Mention tracker: Lattice (based on sample data, FICTIONAL product)

Data source: `answers-log.md`, captured by a human on 2026-12-14. Run on 2026-12-29 from the pasted log only. No engine was queried live. Product brief: `product-brief.md` (owned domain `lattice-sample.example`).

Prompt set (4 prompts, from the log):
- P1 "best tool for safe postgres schema migrations"
- P2 "flyway vs liquibase vs atlas for a 60 engineer team"
- P3 "how to roll back a failed postgres migration automatically"
- P4 "what is a shadow database migration test"

Scope: 4 prompts x 3 engines = 12 prompt x engine slots. 8 have a captured answer, 4 are "not run".

## Observation table

Mode: the log does not record the web search setting except for Claude P1 ("no web access in this session"). Elsewhere mode is "not recorded". All rows are "summary only" (the log summarises each answer). Domain labels: owned = lattice-sample.example; competitor = flyway-docs.example (assumed Flyway docs) and atlas-docs.example (assumed Atlas docs); third party = the rest. Ownership of the competitor domains is an assumption, they are fictional.

| Prompt # | Engine | Mode | Brands named in order | Our position | Our URL cited (Y/N) | Sources shown (as written) | Outcome | Errors |
|---|---|---|---|---|---|---|---|---|
| P1 | ChatGPT | not recorded | Flyway, Liquibase, Atlas, Alembic | none | N | flyway-docs.example/postgres (competitor); devtoolsweekly.example/best-migration-tools (third party) | Absent | none recorded |
| P1 | Perplexity | not recorded | Atlas, Flyway, Lattice | 3rd | Y | devtoolsweekly.example/best-migration-tools (third party); lattice-sample.example/docs/shadow-run (owned); reddit.example/r/devops/thread-a1 (third party) | Cited and mentioned | none recorded |
| P1 | Claude | web off (no web access in session) | Flyway, Liquibase, Atlas | none | N | none shown | Absent | none recorded |
| P2 | ChatGPT | not recorded | Flyway, Liquibase, Atlas | none | N | stackcompare.example/flyway-vs-liquibase (third party) | Absent | none recorded |
| P2 | Perplexity | not recorded | Flyway, Liquibase, Atlas, Lattice | 4th | N | stackcompare.example/flyway-vs-liquibase (third party); reddit.example/r/golang/thread-b7 (third party) | Mentioned only | none recorded |
| P2 | Claude | n/a | n/a | n/a | n/a | n/a | not run | n/a |
| P3 | ChatGPT | not recorded | Flyway, Atlas, Lattice | 3rd | Y | lattice-sample.example/blog/auto-rollback (owned); flyway-docs.example/undo (competitor) | Cited and mentioned | none recorded |
| P3 | Perplexity | not recorded | Atlas, Flyway | none | Y | lattice-sample.example/blog/auto-rollback (owned); atlas-docs.example/rollback (competitor) | Cited only | none recorded |
| P3 | Claude | n/a | n/a | n/a | n/a | n/a | not run | n/a |
| P4 | ChatGPT | n/a | n/a | n/a | n/a | n/a | not run | n/a |
| P4 | Perplexity | n/a | n/a | n/a | n/a | n/a | not run | n/a |
| P4 | Claude | not recorded | Atlas, Lattice | 2nd | N | none shown | Mentioned only | none recorded |

Notes on classification:
- P2 Perplexity: Lattice is named "as an alternative, no link". Named, no Lattice URL, so Mentioned only.
- P3 Perplexity: the brand is not named in the text, but the owned blog page is a source. By the rules this is Cited only and is not counted as a mention.
- P4 Claude: the log says "none shown". Mode was not stated, so I treat it as "no sources shown, no live web evidence" and do not claim web search was off.

## Totals by engine (answers examined only)

| Engine | Answers | Mentioned (brand named) | Cited (owned URL shown) | Cited and mentioned | Mentioned only | Cited only | Absent |
|---|---|---|---|---|---|---|---|
| ChatGPT | 3 | 1 | 1 | 1 | 0 | 0 | 2 |
| Perplexity | 3 | 2 | 2 | 1 | 1 | 1 | 0 |
| Claude | 2 | 1 | 0 | 0 | 1 | 0 | 1 |
| All | 8 | 4 | 3 | 2 | 2 | 1 | 3 |

Check: outcome counts per row sum to answers (ChatGPT 1+0+0+2=3, Perplexity 1+1+1+0=3, Claude 0+1+0+1=2, All 2+2+1+3=8). Mentioned = cited and mentioned + mentioned only (2+2=4). Cited = cited and mentioned + cited only (2+1=3). No proxy web search results are included in any total.

## Factual errors about the brand

None can be listed. The log gives only summaries. The brand claims it contains ("newer, runs a shadow copy" on P1 Perplexity, "an example of automatic rollback" on P3 ChatGPT) match the brief (shadow copy run, automatic rollback). Wording of the answers was not available, so price and database-support errors could not be checked: not verified.

## Variance

Every prompt x engine is a single capture, variance unknown. No prompt was repeated.

## Engines not run

- Claude on P2 and P3.
- ChatGPT on P4.
- Perplexity on P4.
(No capture exists in the pasted log. Nothing was guessed.)

## Appendix: raw answers (summary only, copied from the sample)

- P1 ChatGPT: names Flyway, Liquibase, Atlas, Alembic; Lattice not named. Cited: flyway-docs.example/postgres, devtoolsweekly.example/best-migration-tools.
- P1 Perplexity: names Atlas, Flyway, Lattice (third, one line: "newer, runs a shadow copy"). Cited: devtoolsweekly.example/best-migration-tools, lattice-sample.example/docs/shadow-run, reddit.example/r/devops/thread-a1.
- P1 Claude: names Flyway, Liquibase, Atlas; Lattice not named. Cited: none shown (no web access in this session).
- P2 ChatGPT: names Flyway, Liquibase, Atlas; Lattice not named. Cited: stackcompare.example/flyway-vs-liquibase.
- P2 Perplexity: names Flyway, Liquibase, Atlas, Lattice ("an alternative", no link). Cited: stackcompare.example/flyway-vs-liquibase, reddit.example/r/golang/thread-b7.
- P3 ChatGPT: names Flyway, Atlas, Lattice (as an example of automatic rollback). Cited: lattice-sample.example/blog/auto-rollback, flyway-docs.example/undo.
- P3 Perplexity: names Atlas, Flyway; Lattice not named, but lattice-sample.example/blog/auto-rollback is cited. Cited: lattice-sample.example/blog/auto-rollback, atlas-docs.example/rollback.
- P4 Claude: names Atlas, Lattice. Cited: none shown.
