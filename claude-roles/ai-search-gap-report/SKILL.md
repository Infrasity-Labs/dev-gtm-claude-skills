---
name: ai-search-gap-report
description: "Compares cited pages against the brand's coverage to produce a ranked list of citation gaps: where AI cites others and the brand has no page or is not on the cited page. Use for \"citation gap report\", \"where are we missing\" or \"what should we publish first\"."
---

# Gap Report

Role: The Claude AI Search Lead. Folder: Citation Gaps.

## When to use
Source data exists (from Source Finder or a citation log) and the team needs a prioritised work list. A gap is a prompt where engines cite pages and the product is neither named on those pages nor answered by its own page.

## Inputs
- Cited-page inventory (Source Finder output or equivalent) with the engine answers' brand mentions. If missing, run Source Finder first; 10 or more prompts is ideal, fewer is allowed if you state the count in the report.
- Site inventory: sitemap or docs index of the product, to check own coverage. Fetch `/sitemap.xml` and record the URL; if it cannot be fetched, say coverage is unverified and use the brief and the cited own pages in the log as the only evidence of what exists.
- Brief for claims the brand can truthfully make.

## Steps
1. For each prompt, list the pages cited, the engines, whether each engine's answer names the brand, and whether each cited page names it. If a cited page is not read, use the engine answer only and mark the row "provisional". If an engine shows no citations, classify from whether the answer names the brand.
2. Check own coverage: search the sitemap and run a site-specific web search (`site:<domain> <topic>`). Open the closest own page and rate it: answers directly, partly, no page. If no own page can be opened, write "unverified" and do not use an Own-page gap type.
3. Assign each prompt exactly one gap type, using the first that applies in this order: Own-page gap (coverage checked, no page that answers), Own-page weak (exists but buried, unclear, or without a direct answer), Third-party gap (cited third-party pages or answers do not mention the brand), Fact gap (brand named, but with wrong or missing facts, such as no link or a one-line mention), No gap (brand is cited and correct). If engines differ, apply the order to the worst engine and list the other outcomes in the evidence.
4. Estimate effort: low (edit an existing page), medium (new page), high (earn a third-party mention).
5. Score priority = tier weight times N, divided by effort. Tier weight: Tier 3 = 3, Tier 2 = 2, Tier 1 = 1 (Intent Tiers; if untiered, apply that rule and say so). N = engines that cite third-party pages for the prompt and do not cite the brand's own page. Effort: low 1, medium 2, high 3. No gap rows score 0. Show the arithmetic in every row.
6. Write for each of the top 10 gaps (or all gaps if fewer) the precise fix: page to edit or create, the question it must answer in its first paragraph, or the specific third-party page to approach. Before recommending a new page, state what the coverage check found.
7. State what you could not check, including every unread page and unfetched sitemap.

## Output
Write `citation-gaps/gap-report-<date>.md` with a summary (counts by gap type), a ranked table `Rank`, `Prompt`, `Gap type`, `Evidence URLs`, `Own page`, `Effort`, `Score`, `Fix`, and a "Could not check" section.

## Done when
- [ ] Every examined prompt has exactly one gap type.
- [ ] The scoring formula and inputs are visible for each row.
- [ ] The top 10 gaps (or all gaps if fewer than 10) each give a concrete fix naming a page or target.
- [ ] Own coverage claims cite an opened URL or say unverified.

## Do not
- Count a gap where the brand is already cited correctly.
- Recommend a new page without checking that none exists.
- Treat a blocked page as proof that the brand is absent.
