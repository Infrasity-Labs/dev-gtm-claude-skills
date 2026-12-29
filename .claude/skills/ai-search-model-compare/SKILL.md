---
name: ai-search-model-compare
description: "Compares how ChatGPT, Claude and Perplexity answer the same prompts for a product: who is named, what is cited, and how they differ. Use when asked \"why do we show in Perplexity but not ChatGPT\", \"compare the models\" or \"which engine should we focus on\"."
---

# Model Compare

Role: The Claude AI Search Lead. Folder: Visibility.

## When to use
The brand's visibility differs by engine and someone needs to understand why and where to act first. Engines differ: some always search the web and show sources, some answer mostly from training data. This skill explains the pattern, not just the counts.

## Inputs
- Observation log with the same prompts across at least two engines, such as the output of Mention Tracker. If only one engine is available, say the comparison cannot be made and stop.
- Brief with brand and competitor names.
- Engine behaviour notes: gather from official product pages for each engine (search the web for each engine's own help or blog page on how it uses web search and citations); record URLs. If a help page is blocked (for example a 403 from bot protection), try the same URL with `.md` appended or another official article, and list only pages you actually opened. Add the site's `robots.txt` if available, to check crawl access.

## Steps
1. Build a matrix of prompts (rows) by engines (columns). In each cell record: brands named, sources cited, outcome label.
2. For each engine, record whether search was on for the captured answers. Mark answers without sources as "no live web" and treat them as training-data answers.
3. Count per engine: mention rate, citation rate to owned domain, number of distinct source domains.
4. Find prompts where engines disagree about the brand (named in one, absent in another), using only prompts captured on both engines. List at least three, or all if fewer. Prompts captured on one engine only go in the matrix but not in the count of disagreements.
5. For each disagreement, explain with evidence: a source page present for one engine but not the other, a competitor with a stronger training-era footprint, a recently published page, or an unknown. Label the cause "supported" or "hypothesis".
6. Open the official help pages for each engine and add one line per engine on how it cites, plus the crawler name the engine documents for search, if any. Never rely on memory for this. If a crawler name is not on a page you opened, write "not verified".
7. Recommend which engine to work on first and which lever (new page, third-party mention, crawl access) applies to each.

## Output
Write `visibility/model-compare-<date>.md` with the matrix table, per-engine counts, a "Disagreements" section, an "Engine behaviour (sourced)" section with URLs, and a "Where to act first" section with 3 ranked actions.

## Done when
- [ ] At least two engines are compared on the same prompts and the prompt count is stated.
- [ ] Training-data answers are separated from web-sourced answers.
- [ ] Each disagreement has a cause labelled supported or hypothesis.
- [ ] Engine behaviour claims carry URLs that were opened.
- [ ] Recommendations name a lever for each engine.

## Do not
- Describe an engine's retrieval method from memory.
- Compare answers captured on different days as if simultaneous without stating dates.
- Present a hypothesis as a finding.
