---
name: ai-search-prompt-scorecard
description: "Scores each tracked prompt on whether the brand is mentioned, cited, accurately described and ranked, and shows which prompts are won, contested or lost. Use when asked for a \"prompt scorecard\", \"which prompts do we win\" or \"score our prompts\"."
---

# Prompt Scorecard

Role: The Claude AI Search Lead. Folder: Reporting.

## When to use
Aggregate rates hide what is happening on single prompts. The team wants one row per prompt with a transparent score, so the weekly work list is obvious. It reads the observation log and tier labels.

## Inputs
- Observation log with outcomes by engine. If missing, ask for it or run the tracker.
- Intent tiers per prompt (Intent Tiers). If missing, assume tier 2 for all and say so.
- Brief, to judge accuracy of statements.

## Steps
1. For each prompt, collect outcomes from every engine that was run.
2. Score each engine answer on four points: mentioned (1), cited from owned domain (1), described accurately (1), named in the first two positions of the listed brands (1). Maximum 4. Accuracy: 1 only if the log records a statement about the brand and you checked it against the brief; 0 with the label "n/a" when not mentioned, and 0 with the label "not assessable" when the log has no description. Citation on an engine that shows no sources scores 0 with the label "not observable", so that score is a floor; list those answers. Position uses the order in the log; say that this is an assumption.
3. Compute the prompt score as the average over engines run, and show the engines run. Keep the raw component counts visible, and the number of not observable citations per prompt.
4. Assign a status: Won (average at least 3), Contested (1.5 to under 3), Lost (under 1.5). State that the cut points are convention, not law, and show them.
5. Sort by tier then status. Highlight Lost prompts in Tier 3 and Tier 2 as the work queue.
6. For each of the top 5 Lost prompts, give the likely lever using Gap Report logic: own page, third-party, community, or fact fix, with a pointer to the relevant skill folder.
7. Add week-over-week status changes if prior scores are provided.

## Output
Write `reporting/prompt-scorecard-<date>.md` with the scoring rules, a table `Prompt`, `Tier`, `Engines run`, `Mention`, `Cite`, `Accuracy`, `Position`, `Score`, `Status`, status counts, the top-5 lever list and the week-over-week changes if available.

## Done when
- [ ] The scoring rubric and status thresholds are stated in the file.
- [ ] Every prompt in the log has a row with component points and a score.
- [ ] Status counts match the table.
- [ ] Each of the top 5 lost prompts has a lever.
- [ ] Engines not run are excluded and listed.

## Do not
- Blend a score that cannot be traced to the log.
- Give credit for accuracy without checking the facts.
- Change thresholds between weeks without noting it.
