---
name: ai-search-30-day-readout
description: "Writes the 30-day readout of an AI search programme: what was done, how mentions and citations moved, which actions likely mattered, and what next. Use when asked for the \"30 day report\", \"monthly AI search readout\" or \"what did the first month change\"."
---

# 30-Day Readout

Role: The Claude AI Search Lead. Folder: Reporting.

## When to use
A month of weekly tracking exists, along with a log of work shipped. A founder or head of marketing needs an honest readout, including what is uncertain. Four weekly snapshots is the minimum; with fewer, say so.

## Inputs
- Weekly tracking history or weekly snapshots. If missing, ask for them; do not interpolate.
- Work log: pages published, listings, replies, fixes with dates. If missing, write "no work log provided" and make no causal statements.
- Prompt set and tier labels.

## Steps
1. Verify the history: same prompt count each week, same engines. List any break in method. Note that N weekly snapshots span N-1 weeks of elapsed time, and say if the history is shorter than 30 days. Note any engine that shows no sources: its citation column is "not observable", not a true zero, and is excluded from citation rates.
2. Compute per engine: week 1 versus latest mentions and citations, with raw counts, absolute change and the range across weeks to show noise. Add a pooled total (answers = prompts x engines) for mentions, and for citations over observable engines only.
3. Judge signal versus noise: a net change of fewer than 3 answers on 20 prompts is noise, unless it moved the same way in each of the last 2 or more weekly steps; then call it "sustained, tentative". Apply and state this rule.
4. Build a timeline of the work log against the metric changes; mark where a plausible mechanism exists (a new page then a citation of that URL). Label each link "plausible" or "no evidence".
5. Report the competitor picture: top rival per engine and whether it changed.
6. Write what we learned: three findings, including something that did not work.
7. Recommend the next 30 days: three priorities, each tied to evidence, with the expected measurement and the owner left to assign.

## Output
Write `reporting/30-day-readout-<date>.md` with sections: Summary (5 lines), Method and sample, Numbers (table with counts), Timeline of work versus movement, What likely mattered, What did not, Competitors, Next 30 days, and Limits.

## Done when
- [ ] All numbers match the supplied history and show raw counts.
- [ ] A noise rule is stated and applied.
- [ ] Each work-to-metric link is labelled plausible or no evidence.
- [ ] A section on what did not work exists.
- [ ] Mentions and citations are reported separately.

## Do not
- Interpolate missing weeks or invent a baseline.
- Claim revenue impact from visibility data.
- Present a single week's change as a trend.
