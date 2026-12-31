# Example run: Exec Summary

A recorded run of `/ai-search-exec-summary` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Give me a one page summary for the founder on how AI search is going. Lattice 1.0 launches in six weeks.

## The result

# AI Search Executive Summary (based on sample data, fictional)

## Headline
Lattice is named more often in AI answers than a month ago, mostly on Perplexity, but it is still rarely named or linked on ChatGPT and Claude.

## Three numbers
| Number | Now | Previous (first week) | Source |
|---|---|---|---|
| Answers that name Lattice | 12 of 60 | 7 of 60 | 30-Day Readout |
| Answers that link Lattice's own pages (ChatGPT and Perplexity only) | 7 of 40 | 4 of 40 | 30-Day Readout |
| Prompts we are losing (all assumed tier 2) | 2 of 4 logged prompts | not available | Prompt Scorecard |

Naming and linking are separate: in the logged sample, 2 of 8 answers do both, 1 names without linking, 1 links without naming (Mention vs Cite).

## Why it matters
Lattice 1.0 launches in six weeks, and the logged prompts are buyer-style questions asked of AI tools. Being named and linked at that moment is the goal; no revenue effect is claimed.

## Risks
1. Rival Atlas overtook Flyway as top rival on Perplexity from 2026-12-07 (Readout). Severity: medium.
2. Two prompts are lost, including the first-choice question "best tool for safe postgres schema migrations" (Scorecard). Severity: medium.

## Decisions needed (proposals; none were supplied)
1. Build a comparison page against Flyway, Liquibase and Atlas. Recommended: yes. Cost: low. Measure: owned links on prompt P2.
2. Seek a place in the cited third-party "best tools" list. Recommended: yes. Cost: low. Measure: Lattice named on P1.
3. Keep weekly tracking and add a dated work log. Recommended: yes. Cost: low. Measure: weekly counts.

## What we cannot say
Small sample: 20 prompts, 3 engines, 3 weeks, one run a week, so small changes are noise. Claude shows no sources, so its links cannot be measured. We cannot say what caused any change.

Footer: period 2026-11-23 to 2026-12-14; 20 prompts per engine per week; engines ChatGPT, Perplexity, Claude; logged sample 4 prompts, captured 2026-12-14.
