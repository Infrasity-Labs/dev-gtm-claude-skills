# Example run: Rival Mentions

A recorded run of `/ai-search-rival-mentions` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are Lattice (fictional database migration CLI). Before the 1.0 launch I want to know how AI engines talk about Flyway, Liquibase, Atlas and Alembic, and how they talk about us. Give me a rival mention report with the actual wording, checked against the rivals' own docs.

## The result

# Rival mentions report - 2026-12-29

Brand: Lattice (FICTIONAL). Answer data: based on sample data (fictional): `answers-log.md` (8 answers captured 2026-12-14) plus `answers-fulltext-competitor-watch-09.md` (18 invented excerpt sentences). Rival facts come from official pages opened on 2026-12-29 (URLs in the verification table). Base: 8 answers (ChatGPT 3, Perplexity 3, Claude 2). With a base this small, nothing here says any rival is "winning".

## Per rival tables

### Flyway
| Mention count | First-named | Typical context | Top attributes |
|---|---|---|---|
| 7 of 8 answers (ChatGPT 3/3, Perplexity 3/3, Claude 1/2) | 5 (P1 ChatGPT, P1 Claude, P2 ChatGPT, P2 Perplexity, P3 ChatGPT) | Recommended first in options lists; named for a specific case (undo/rollback in P3) | 1. SQL-first, plain SQL versioned migrations; 2. simple default for small teams; 3. undo of failed migrations (claimed free) |

### Atlas
| Mention count | First-named | Typical context | Top attributes |
|---|---|---|---|
| 8 of 8 (ChatGPT 3/3, Perplexity 3/3, Claude 2/2) | 3 (P1 Perplexity, P3 Perplexity, P4 Claude) | Listed among options; recommended for a specific case (rollback, shadow database testing) | 1. declarative, lint before run; 2. computed down migrations; 3. ephemeral dev database checks; also a price claim (59 USD per project) |

### Liquibase
| Mention count | First-named | Typical context | Top attributes |
|---|---|---|---|
| 4 of 8 (ChatGPT 2/3, Perplexity 1/3, Claude 1/2) | 0 | Listed among options; once framed as the heavier option | 1. multi-database enterprise fit; 2. changelogs; 3. heavier/enterprise-leaning; plus a licence claim (Apache 2.0) |

### Alembic
| Mention count | First-named | Typical context | Top attributes |
|---|---|---|---|
| 1 of 8 (ChatGPT P1 only) | 0 | Listed among options; recommended for a specific case (Python/SQLAlchemy) | 1. Python/SQLAlchemy fit; 2. downgrade functions; 3. MIT licence |

Alembic (1 answer) and Liquibase (4) are below the 5-answer threshold: no ranking is claimed for them.

## Quote log (under 25 words each; engine, prompt id, excerpt number)
- Flyway, ChatGPT P1 (#1): "the most common choice for Postgres and uses plain SQL versioned migrations."
- Flyway, Perplexity P1 (#7): "simple and SQL-first, a good default for small teams."
- Flyway, ChatGPT P3 (#13): "undo is included in the free Community edition."
- Atlas, ChatGPT P1 (#3): "takes a declarative approach and can lint migrations before they run."
- Atlas, Perplexity P1 (#5): "Atlas Pro costs 59 USD per project per month."
- Atlas, Perplexity P3 (#16): "compute down migrations from the current state of the database."
- Atlas, Claude P4 (#17): "runs checks against an ephemeral dev database."
- Liquibase, ChatGPT P1 (#2): "suits multi-database enterprise teams that want changelogs."
- Liquibase, ChatGPT P2 (#10): "the heavier option and leans towards larger enterprise teams."
- Liquibase, Claude P1 (#8): "Liquibase Community is released under the Apache 2.0 licence."
- Alembic, ChatGPT P1 (#4): "suits Python projects built on SQLAlchemy and supports downgrade functions."
- Alembic, ChatGPT P1 (#9): "Alembic is released under the MIT licence."
- Named with no sentence captured: Flyway/Atlas/Liquibase in P1 Claude, P2 Perplexity, P3 Perplexity (Flyway) beyond the excerpts above.

## Verification (official pages opened 2026-12-29)
| Rival | Claim | Verdict | Evidence URL |
|---|---|---|---|
| Flyway | #13 undo included in free Community | Contradicted (undo pages are marked Teams edition) | https://documentation.red-gate.com/flyway/flyway-concepts/migrations/undo-migrations (page says "EDITION: TEAMS"); https://documentation.red-gate.com/flyway/reference/commands/undo |
| Flyway | #1 plain SQL versioned migrations | Supported | https://documentation.red-gate.com/flyway/flyway-concepts/migrations/undo-migrations (describes versioned migration scripts and SQL migration prefix settings) |
| Liquibase | #8 Apache 2.0 licence | Outdated (licence file is FSL-1.1-ALv2, copyright 2025) | https://github.com/liquibase/liquibase/blob/master/LICENSE.txt |
| Liquibase | #2 changelogs, enterprise/multi-database fit | Supported (changelog-based; enterprise plans list up to 4 database types) | https://github.com/liquibase/liquibase/releases (5.0.5 notes on changelog locking); https://www.liquibase.com/pricing |
| Atlas | #5 Atlas Pro 59 USD per project | Outdated (page shows 9 USD per developer per month plus usage-based pricing) | https://atlasgo.io/pricing |
| Atlas | #16 computed down migrations | Supported ("Revert plans computed from the database's current state") | https://atlasgo.io/atlas-vs-others |
| Atlas | #17 ephemeral dev database | Supported | https://atlasgo.io/concepts/dev-database |
| Alembic | #4 downgrade functions | Supported (tutorial mentions upgrade() and downgrade() functions) | https://alembic.sqlalchemy.org/en/latest/tutorial.html |
| Alembic | #9 MIT licence | Supported (licence text is the MIT permission grant, copyright 2009-2026 Michael Bayer; the file excerpt read did not print the word "MIT") | https://raw.githubusercontent.com/sqlalchemy/alembic/main/LICENSE |

## Brand comparison (Lattice: based on sample data (fictional))
Lattice is named in 4 of 8 answers (Perplexity P1 and P2, ChatGPT P3, Claude P4) and cited-only in a fifth (Perplexity P3), first-named 0 times. Attributes attached: "newer", "runs a shadow copy before it applies a change" (#6), "automatic rollback" (#14), "an alternative" (#11, with a wrong database list), "20 USD per seat" (#12, wrong), "completely free" (#18, wrong), "1.0 already ships shadow run" (#15, premature per the brief). Attributes Lattice should own but no excerpt mentions: lock risk and estimated duration, PostgreSQL and MySQL focus, single Go binary. Rivals carry richer attributes (Flyway: simple and SQL-first; Atlas: declarative, lint, down migrations, dev database; Liquibase: enterprise; Alembic: Python). Lattice's attributes are thin: of the 6 excerpt sentences about it (#6, #11, #12, #14, #15, #18), 4 are wrong or premature per the brief (#11, #12, #15, #18); the claim-check skill covers those.

## Three positioning openings
1. Automatic rollback (P3 ChatGPT, #14): the only rivals named are Flyway and Atlas, and the Flyway undo claim (#13) is wrong because undo is a Teams edition feature per the opened Flyway pages. Own the plain statement "automatic rollback if checks fail" on a Lattice page. Evidence: answers-log P3, Flyway undo page.
2. Shadow database testing (P4 Claude, answers-log): only Atlas is named next to Lattice; Flyway, Liquibase and Alembic are not named. Publish a "shadow copy migration test" explainer so definition prompts name Lattice with its lock-risk output. Evidence: answers-log P4, Atlas dev database page.
3. Lock risk and duration estimates: none of the 18 excerpts credits any rival, or Lattice, with lock risk or duration estimates, so the attribute is unclaimed in this sample. Make it the first line of the Lattice description. Evidence: absence across the fulltext file (limited to 18 invented excerpts, so this is a hint, not a finding).
