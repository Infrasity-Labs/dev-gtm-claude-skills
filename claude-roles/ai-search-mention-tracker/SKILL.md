---
name: ai-search-mention-tracker
description: "Runs a fixed prompt set against the AI engines you can reach and logs for each answer whether the brand was mentioned, cited, or absent. Use when asked to \"check if we show up in ChatGPT\", \"run our prompts\" or \"track our AI mentions this week\"."
---

# Mention Tracker

Role: The Claude AI Search Lead. Folder: Visibility.

## When to use
There is a prompt list and someone wants to know, this week, where the product is named. This skill produces the raw observation log that Share of Voice, Weekly Snapshot and Mention vs Cite read from. A mention and a citation are different events and are logged in separate columns.

## Inputs
- Prompt set, ideally the weekly set from Intent Tiers (10 to 30 prompts). If missing, use up to 10 prompts from the brief and say so.
- Brand names and aliases plus the owned domain, from the product brief.
- Competitor names to log alongside.
- Engine access. Decide in step 1. For testing, a pasted log is acceptable. Such logs may hold a summary of each answer (brands named, URLs shown) instead of full text; say so in the appendix and never fill in wording that was not given.

## Steps
1. List the engines you can really query this session (a browsable Perplexity page, a search-enabled assistant, answers the user pasted). For each engine you cannot query, write "not run" and never guess its answer. If nothing can be queried, use web search as a clearly labelled proxy.
2. For each prompt and engine, enter the exact prompt text, capture the full answer text (or the pasted summary, labelled "summary only"), and note the date, engine, and mode (web search on or off). Write "not recorded" when the mode is not visible; "no sources shown" means no live web.
3. Extract every brand named in the answer in order of appearance, and its position (1st, 2nd, later).
4. Extract every URL shown as a source, exactly as written. Mark each as owned domain, competitor domain (a domain that clearly belongs to a named competitor, such as its docs site), or third party. State any domain ownership you assumed.
5. Classify the outcome per row: Cited and mentioned; Mentioned only; Cited only (page used but brand not named); Absent.
6. Record any factual error about the brand in the answer (wrong price, wrong database support) verbatim, next to the correct fact from the brief.
7. Repeat a prompt twice if the answer looks unstable and note the variance; do not average silently. If you could not repeat a prompt, write "single capture, variance unknown".

## Output
Write `visibility/mention-tracker-<date>.md` with a table `Prompt #`, `Engine`, `Mode`, `Brands named in order`, `Our position`, `Our URL cited (Y/N)`, `Sources shown`, `Outcome`, `Errors`, then totals by engine, an "Engines not run" list, and the raw answers in an appendix.

## Done when
- [ ] Every prompt x engine row is either filled from a real answer or marked "not run".
- [ ] The outcome column uses the four defined labels and distinguishes mention from citation.
- [ ] Source URLs are listed exactly as shown in the answer.
- [ ] Factual errors about the brand are listed with the correct fact.
- [ ] Totals per engine match the table.

## Do not
- Write an answer from memory of what an engine "usually says".
- Count a cited page as a mention if the brand name is not in the text.
- Mix proxy web search results into the engine totals without labelling them.
