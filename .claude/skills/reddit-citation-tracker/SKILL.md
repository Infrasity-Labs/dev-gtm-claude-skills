---
name: reddit-citation-tracker
description: "Produces a dated tracking sheet and trend summary of which Reddit threads AI engines cite for target prompts and whether the product is mentioned in them. Use when someone says \"track Reddit citations over time\", \"are we showing up in AI answers via Reddit\" or \"monthly citation check\"."
---

# Citation Tracker

Role: The Claude Reddit Marketer. Folder: AI Answers.

## When to use
Every two to four weeks after the team starts participating in cited threads, to see whether anything changes. It reports observations, never promises, since AI answers vary between runs.

## Inputs
- A fixed prompt set of 10 to 20 prompts (from the Cited Threads or Prompt Overlap skills). If missing, ask for them or create from the brief and label as assumptions.
- Previous tracker files or observations. If none, this run is the baseline. If the previous file used another engine or other prompts, only matching prompt and engine pairs are compared.
- The engines available with visible citations, and whether each can open reddit.com.
- The team's activity log with permalinks.

## Steps
1. Keep the prompt wording identical from run to run. Run each prompt twice per engine in fresh sessions to see variance. Record date, engine, prompt, run number, cited URLs in order, and whether the product name appears in the answer text. If an engine cites no Reddit in any run, check and note whether it can open reddit.com at all.
2. For each cited Reddit URL, open it and record the title, age, and whether the team has contributed to it (permalinks from the team's log). If nothing Reddit was cited, state that and skip to step 3.
3. Calculate for this run: share of prompts that cite any Reddit thread, share that cite a thread the team contributed to, and share where the product is named. Show the raw counts first (for example 4 of 12), with percentages only as a secondary figure.
4. Compare with the previous run: new threads cited, dropped threads, changes in product mention. Mark a difference as consistent only if it appears in both runs of the same pair, otherwise as noise. Differences against a other-engine file are labelled "not comparable". On a baseline run there is no previous period, so classify the differences between run 1 and run 2 of each prompt instead.
5. Add the activity side: replies and posts the team made since the last run, with permalinks, so changes can be read in context. State that correlation is not proof.
6. Record any engine changes (new citation display, a different answer style, a blocked domain) that might affect comparability.
7. Write 3 findings and 3 next actions, such as threads to update or prompts to drop.

## Output
`ai-answers/citation-tracker-<date>.md`: the raw observation table, the summary counts, the comparison with the previous run, the activity log, findings, actions, and the methodology note. If a prior file exists, append a new dated section to it and reference its name.

## Done when
- [ ] The raw log lists every prompt run with engine, date and cited URLs.
- [ ] Summary figures are counts that can be recomputed from the log.
- [ ] Differences between runs (against the previous period if one exists, otherwise run 1 versus run 2) are classified as consistent, noise or not comparable.
- [ ] No causal claim links team activity to citations without the caveat.
- [ ] The methodology note records prompt wording and run count.

## Do not
- Change prompt wording between runs and compare anyway.
- Fabricate prior-period data when no baseline exists; declare a baseline run.
- Claim a ranking or traffic effect from a handful of observations.
- Try to manipulate AI answers with spam, fake threads or hidden prompts.
