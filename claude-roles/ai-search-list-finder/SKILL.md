---
name: ai-search-list-finder
description: "Finds the \"best tools\" listicles and roundups in a category that AI engines cite or that rank for evaluation queries, and checks which accept additions. Use when asked to \"find the lists we should be on\", \"best X tools articles\" or \"who writes the roundups\"."
---

# List Finder

Role: The Claude AI Search Lead. Folder: Listicles.

## When to use
Evaluation prompts get answered with names pulled from "best tools" articles. The team wants the shortlist of lists worth pursuing, with the author, freshness and update policy. It feeds Pitch Writer.

## Inputs
- Category phrases and competitors, from the brief. If missing, ask for one sentence describing the category.
- Cited URLs from earlier work (Source Finder or Domain List), if any.
- Product brief for fit assessment: stack support, licence, stage.

## Steps
1. Search the web for at least 8 phrasings: "best <category> tools", "<category> tools compared", "top <category> software <year>", "<competitor> alternatives", and similar. Open the first 3 pages of results as needed. A page that fails to open (blocked, empty, 404) is not counted; replace it.
2. Keep only listicles that are real editorial or community lists. Exclude pages that are obvious vendor-written lists of their own product unless they rank highly, and mark those "vendor list". Also check the list is about the right job (for example schema change tools versus whole-database data movers); lists about a different job go to "Skipped and why" or get a low relevance score.
3. For each, open the page and record: URL, title, author or outlet, publish and last updated date (write "not stated" if the page shows none), number of items, which competitors are included, whether the brand is included.
4. Check how to be considered: find the contact page, submission policy, a "suggest a tool" form, or the author's public contact route. Record the URL. If the page says it does not accept submissions or pay-to-play only, note it.
5. Check for sponsorship or affiliate disclosure on the page. Flag lists that are paid placements; recommend a decision, not a silent purchase.
6. Check whether the list is cited by engines: match each URL or domain against the citation data you were given (answer logs, Source Finder or Domain List output). Mark "cited" with the engine and prompt, "not seen cited in supplied data" if data exists but has no match, or "unknown" if you have no data. You cannot query the engines yourself; say so.
7. Score each list: freshness (updated in last 12 months), relevance, citation evidence, accessibility. Choose the top 10.

## Output
Write `listicles/list-finder-<date>.md` with a table `List`, `URL`, `Author or outlet`, `Updated`, `Items`, `Competitors`, `Brand included`, `Cited by AI`, `Access route`, `Disclosure`, `Fit score`, then a "Top 10" section with one line each, and a "Skipped and why" list.

## Done when
- [ ] At least 15 lists were opened and recorded, and the top 10 are chosen with scores.
- [ ] Each has a date and an access route with a URL, or "no route found".
- [ ] Paid or affiliate lists are flagged.
- [ ] The cited-by-AI column reflects data provided or says "unknown".

## Do not
- Add a list you did not open.
- Treat dated lists (older than 2 years) as top targets without saying so.
- Recommend buying placement without labelling it sponsored.
