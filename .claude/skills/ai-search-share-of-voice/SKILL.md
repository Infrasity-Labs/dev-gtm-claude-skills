---
name: ai-search-share-of-voice
description: "Calculates the brand's share of voice versus named competitors from a mention log, split by engine and intent tier. Use when asked for \"our share of voice in AI answers\", \"how do we compare to Flyway in ChatGPT\" or \"who gets named most\"."
---

# Share of Voice

Role: The Claude AI Search Lead. Folder: Visibility.

## When to use
A mention log exists (from Mention Tracker, a spreadsheet, or pasted answers) and leadership asks how the brand compares to rivals. Share of voice is only meaningful over a fixed prompt set, so this skill states its denominator every time.

## Inputs
- Observation log with prompts, engines, brands named per answer. If missing, run the Mention Tracker method first or ask the user to paste answers.
- Brand and competitor list. If competitors are missing, take them from the log and the brief.
- Optional tier labels per prompt.

## Steps
1. Count the prompts and engines in scope. Write the denominator: number of answers examined (prompts x engines). Exclude "not run" rows.
2. For each brand, count answers where it appears at least once (mention rate = answers with brand / answers examined).
3. Compute share of voice as brand mentions divided by all brand mentions in the set (counting each brand once per answer). Show both measures, because mention rate can sum above 100 percent and share of voice cannot.
4. Add position: count how often each brand is first named.
5. Split the same numbers by engine and, if tiers exist, by tier. If no tiers are labelled, write "no tiers in the log" and skip that split. Show cells with fewer than 5 answers in italics or mark "small n".
6. Compare citations separately: count cited URLs (each URL once per answer) and the share that belong to each brand's owned domain. Report third-party URLs as their own row so shares add to 100 percent.
7. Write three observations that follow from the numbers, and one sentence on what the data cannot say (sample size, prompt selection, model variance).

## Output
Write `visibility/share-of-voice-<date>.md` with the denominator statement, a table `Brand`, `Answers with brand`, `Mention rate`, `Share of voice`, `First-named count`, `Owned-domain citations`, then the engine and tier splits, the three observations and the limits paragraph. Show the formula with the real numbers in one worked example.

## Done when
- [ ] The denominator (answers examined) is stated and excludes unrun rows.
- [ ] Mention rate and share of voice are both reported and defined.
- [ ] Mentions and citations are in separate columns.
- [ ] Small-sample cells are flagged.
- [ ] A limits paragraph is present.

## Do not
- Report percentages without the counts behind them.
- Extrapolate from a few prompts to "the market".
- Compare numbers across weeks if the prompt set changed, without saying so.
