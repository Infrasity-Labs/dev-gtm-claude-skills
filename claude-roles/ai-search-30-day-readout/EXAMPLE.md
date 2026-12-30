# Example run: 30-Day Readout

A recorded run of `/ai-search-30-day-readout` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the 30 day readout for Lattice's AI search tracking.

## The result

# 30-Day Readout: Lattice AI search, based on sample data (fictional)

## Summary
1. Perplexity mentions rose 4 to 7 of 20 (+3) over four snapshots, a signal under our rule.
2. Perplexity owned citations rose 3 to 5 of 20 (+2): sustained, tentative.
3. ChatGPT (mentions 2 to 3, citations 1 to 2) and Claude (mentions 1 to 2) moved by 1 answer: noise.
4. Pooled mentions 7 of 60 to 12 of 60; pooled citations on observable engines 4 of 40 to 7 of 40.
5. No work log was provided, so no cause is claimed.

## Method and sample
Source: tracking-history.csv. Weeks starting 2026-11-23, 11-30, 12-07, 12-14. Each row: 20 prompts, 3 engines, identical every week, no break in method. Four snapshots span 3 weeks of elapsed time, shorter than 30 days. Claude shows no sources (answers-log.md), so its citation column (0,0,0,0) is "not observable", not a true zero, and is excluded from citation rates. The 8-answer answers-log (4 prompts) cannot be reconciled with the 20-prompt history; numbers here use the history only.
Noise rule: a net change of fewer than 3 answers on 20 prompts is noise, unless it moved the same way in each of the last 2 or more weekly steps ("sustained, tentative").

## Numbers (raw counts of 20 prompts)
| Engine | Mentions wk1 to latest | Change | Range | Citations wk1 to latest | Change | Range | Verdict |
|---|---|---|---|---|---|---|---|
| ChatGPT | 2 to 3 (2,2,3,3) | +1 | 2-3 | 1 to 2 (1,1,1,2) | +1 | 1-2 | noise |
| Perplexity | 4 to 7 (4,5,6,7) | +3 | 4-7 | 3 to 5 (3,3,4,5) | +2 | 3-5 | mentions: signal (+3, rose in all 3 steps); citations: sustained, tentative (steps 0,+1,+1) |
| Claude | 1 to 2 (1,1,2,2) | +1 | 1-2 | not observable | n/a | n/a | mentions: noise |
| Pooled | 7/60 to 12/60 (11.7% to 20.0%) | +5 | n/a | 4/40 to 7/40 (10.0% to 17.5%), ChatGPT and Perplexity only | +3 | n/a | direction up, driven by Perplexity |

Mentions and citations are reported separately; they are not combined.

## Timeline of work versus movement
No work log provided, so no work-to-metric link can be drawn. Every link: no evidence. Mentions rose on Perplexity from week 1 (2026-11-23), but nothing is known about what shipped.

## What likely mattered
Cannot say. Candidate to test once a log exists: whether owned pages (for example docs/shadow-run, blog/auto-rollback, seen cited by Perplexity in answers-log.md) were published before the Perplexity citation rise. Plausible only if dates match; not established.

## What did not
- ChatGPT and Claude barely moved (+1 each on mentions) across the period.
- Claude citations cannot be measured at all in this setup.
- No tested action exists to evaluate, because there is no work log.

## Competitors
Top competitor per engine: ChatGPT Flyway all 4 weeks (15,15,14,14 mentions); Claude Flyway all 4 weeks (16,17,16,16); Perplexity Flyway (14,13) then Atlas from 2026-12-07 (13,14). One change of top rival, on Perplexity. Rivals are named in 13-17 of 20 answers against Lattice 2-7, so the gap is large.

## Next 30 days
1. Keep the same 20 prompts and 3 engines weekly, to get a longer baseline. Measure: weekly counts. Owner: to assign.
2. Keep a dated work log, so changes can be linked. Measure: log entries next to weekly counts. Owner: to assign.
3. Add a sourced-engine recheck for Claude-type answers where citations are not observable. Measure: owned citations on that engine. Owner: to assign.

## Limits
Three weeks elapsed, one run per week, 20 prompts, invented sample numbers, no tier labels, no work log. No revenue effect can be claimed from visibility data. One week's change is not a trend.
