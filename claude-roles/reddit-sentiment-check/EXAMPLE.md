# Example run: Sentiment Check

A recorded run of `/reddit-sentiment-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We just did a mention sweep for Lattice (FICTIONAL open-source migration CLI, product-brief.md). How do people feel about us on Reddit, and what are the top complaints? We want themes and what to fix, not a score.

## The result

# Sentiment check: Lattice on Reddit (date: 2026-12-29)

## 1. Method and sample size

Based on sample data. Source: sample-mentions.md (5 pasted mentions, M1 to M5). They are pasted text only; thread context and replies are not available, so each line was read in full as pasted but sarcasm that depends on replies cannot be ruled out. Product context: product-brief.md (opened). Lattice is fictional, so there are no real docs or release notes to check against; the brief stands in and every assessment below is "based on sample data". No previous check exists, so there is no baseline.

Sample size is 5, well under 20. These results describe five invented comments and do not generalise to the community. No single score is given on purpose.

Label rules used: Positive = recommends or reports success; Negative = reports failure, distrust or discourages use; Mixed = both; Neutral = factual reference or question only.

## 2. Labelled mentions

| id | Label | One-line reason | Theme |
|----|-------|-----------------|-------|
| M1 | Mixed | Reports success (shadow run caught a lock) and a complaint (docs setup took 30 minutes) | setup time |
| M2 | Negative | Reports a failure (rollback did not fire on MySQL 5.7), phrased as a support question | rollback behaviour |
| M3 | Negative | Says Flyway is enough and that Lattice "looks like marketing": distrust, discourages a switch | trust or marketing perception |
| M4 | Neutral | About Atlas only, a factual opinion on a rival, nothing said about Lattice | competitor comparison |
| M5 | Neutral | A pricing question, no failure or distrust stated; shows possible confusion about the free CLI | pricing |

## 3. Counts (raw, n = 5)

- By sentiment: Positive 0, Mixed 1, Neutral 2, Negative 2. Total 5.
- By primary theme: setup time 1, rollback behaviour 1, trust or marketing perception 1, competitor comparison 1, pricing 1. M3 also touches competitor comparison (secondary tag, not counted). No new tags created (a new tag needs three mentions).
- One mention per theme means no theme can be called a pattern.

## 4. Representative quotes (pasted text; id used in place of a URL)

| Theme | Quote (under 25 words) | Source |
|-------|------------------------|--------|
| setup time | "Docs setup took me 30 minutes though." | M1 (pasted, no URL) |
| rollback behaviour | "Lattice rollback did not fire on my MySQL 5.7 test, is that supported?" | M2 (pasted, no URL) |
| trust or marketing perception | "Flyway is fine, no reason to move. Lattice looks like marketing." | M3 (pasted, no URL) |
| competitor comparison | "Atlas has better declarative diffs than anything else I tried." | M4 (pasted, no URL) |
| pricing | "Lattice pricing page says 40 per seat, is the CLI really free?" | M5 (pasted, no URL) |
| positive evidence (M1) | "the shadow run caught a lock I would have shipped." | M1 (pasted, no URL) |

## 5. Accurate or perception, per negative theme (based on sample data; source: product-brief.md, opened)

| Negative theme | Assessment | Evidence |
|----------------|-----------|----------|
| setup time (M1, Mixed) | accurate complaint | The brief says "Users report it takes 25 minutes to reach a first successful run", and the commenter says 30. Same order of magnitude; nothing in the brief contradicts it. |
| rollback behaviour on MySQL 5.7 (M2) | cannot tell, needs an engineering check | The brief says the tool supports "PostgreSQL and MySQL" and rolls back automatically if checks fail, but states no MySQL versions. Whether 5.7 is supported, and whether the failure is a bug, is not answerable from the brief. A docs gap (no version matrix) is likely either way. |
| trust or marketing perception (M3) | opinion, not checkable | A judgement about tone, not a factual claim. Nothing to verify; do not argue it. The brief shows 14 blog posts and 11 design partners, which could be answered with concrete evidence, but that is a content choice, not a correction. |

M5 is neutral, not negative, but it exposes a likely docs gap: the brief says the open source core is Apache-2.0 and the paid Cloud is 40 USD per seat per month, so "is the CLI really free?" is a misunderstanding that a clearer pricing page would prevent (misunderstanding, docs gap).

## 6. Prioritised fixes

| Priority | Fix | Owner | Why (mentions, severity) |
|----------|-----|-------|---------------------------|
| 1 | Reproduce the MySQL 5.7 rollback report; if confirmed fix it, else publish the supported MySQL version matrix | Engineering lead (reproduction), docs lead (matrix) | M2; a failed safety feature is the most severe item, though 1 mention |
| 2 | Cut time to first run (25 to 30 minutes) and show the expected duration in the quickstart | Docs lead | M1; confirmed by the brief |
| 3 | State on the pricing page that the CLI is free under Apache-2.0 and what Cloud adds | Docs lead with founder | M5; 1 mention, low severity, cheap fix |
| 4 | Reply to M2 and M5 with a disclosed answer (see the support handoff skill) | Marketer | M2, M5 |
| 5 | No action on M3 beyond not arguing; add concrete public evidence over time (case studies, shadow run examples) | Marketer | M3; opinion |
| 6 | No action on M4; log in rival research | Marketer | M4 |

## 7. Changes since last check

No previous check, so none.
