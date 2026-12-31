---
name: ai-search-competitor-wins
description: "Explains, prompt by prompt, why a named competitor beats the brand in AI answers, based on the pages cited and what they say. Use when asked \"why does Flyway get named and we do not\", \"competitor wins analysis\" or \"what are rivals doing in AI search\"."
---

# Competitor Wins

Role: The Claude AI Search Lead. Folder: Citation Gaps.

## When to use
Observation logs show a competitor named or cited where the brand is not. The team wants causes it can act on, not a score. Use after Mention Tracker or when the user has pasted answers.

## Inputs
- Observation log with prompts where the competitor wins (named, cited, or both). If missing, run Mention Tracker for 10 prompts first.
- Competitor name. If unspecified, pick the competitor named in the most observations in the log and say how many that was.
- Brief for the brand's real capabilities.

## Steps
1. Filter the log to the observations (one prompt on one engine) where the competitor is named and the brand is not. Count them out of all observations, and also state how many prompts have at least one such observation. Include an observation where the brand's own page is cited but the brand is not named, flagged as such.
2. For each, list the pages cited. Open each page and record URL, type, date, and how the competitor is described. If a cited page cannot be opened, or the engine showed no citations, write "not read" and run the same prompt text through web search; open the top results that name the competitor and record them as "proxy pages". Never present a proxy page as something the engine cited.
3. Search the web for the competitor's own page on the prompt's topic and open it (the vendor docs, not a summary). Note: does it have a direct answer in the first paragraph, a comparison table, code samples, a dated changelog or "last updated" date? Check the raw page for tables and code blocks rather than guessing.
4. Identify the winning factor per observation, picking one primary from: owned page directly answers; third-party list includes them; community thread recommends them; older, long-established footprint; docs depth; the brand lacks a page entirely; the brand's page is cited but the answer does not name the brand. Mark each "evidenced" (a page you opened shows it; add "(proxy page)" if that page was not cited by the engine) or "inferred" (no opened page shows it, including anything resting on an unread cited page or a model with no citations).
5. Tally the factors across observations, and show which are most common. Break ties by evidence level, then by tier of the prompt.
6. Check the competitor's weaknesses visible in the opened pages (limitations, edition limits, complaints) for honest positioning angles. Quote under 20 words, with the URL, and say whether the source is the competitor itself, a neutral page, or a rival's marketing page.
7. Produce a response plan: for the three most common factors, one action the brand can take and one thing it should not try to copy. Every action must rest on capabilities in the brief.

## Output
Write `citation-gaps/competitor-wins-<date>.md` with the counts (observations and prompts), a table `Prompt`, `Engine`, `Competitor outcome`, `Cited pages`, `Winning factor`, `Evidence level`, then the factor tally, a "Proxy pages and unread pages" list, competitor weaknesses (with URLs and source type), and the response plan.

## Done when
- [ ] The count of observations (and prompts) the competitor wins is stated against the total examined.
- [ ] Each winning factor is labelled evidenced or inferred.
- [ ] Every evidenced factor cites an opened URL.
- [ ] A response plan has actions tied to the top three factors.

## Do not
- Assume the competitor paid for placement or gamed anything without evidence.
- Describe a competitor's features from memory.
- Recommend copying claims the brand cannot support.
