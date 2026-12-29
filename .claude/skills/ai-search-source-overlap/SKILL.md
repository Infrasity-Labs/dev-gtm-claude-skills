---
name: ai-search-source-overlap
description: "Shows which cited sources are shared between the brand and each rival, and which only the rival has, to find the pages worth earning. Use when asked for \"source overlap\", \"where do rivals get cited that we do not\" or \"citation overlap with Flyway\"."
---

# Source Overlap

Role: The Claude AI Search Lead. Folder: Competitor Watch.

## When to use
A rival is cited from pages the brand does not appear on. Overlap analysis splits sources into groups so the team knows where it already has a footing and where it is missing. It uses citation data from engines.

## Inputs
- Citation inventory with URLs per prompt and engine (Source Finder output or an answers log). If missing, run Source Finder first.
- Brand and rival names, plus owned domains of each.
- Optional: page content, to check actual mentions on each page.

## Steps
1. List every cited URL once, with the prompts and engines that cited it. Try to open each one with the read tool. Any URL that fails goes straight into a "Could not open" list with the reason. It is never grouped and never counted.
2. For each URL you opened, search the page text for the brand and each rival, and record which are named: brand only, rival only, both, neither. Decide from the page body, not the title or snippet.
3. Build groups per rival: Shared (both named), Rival-only (rival named, brand absent), Brand-only (brand named, rival absent), Neutral (neither). Each opened page sits in exactly one group per rival. Count each group and list top domains.
4. If fewer than 5 cited pages could be opened, find stand-in pages: web search the same prompts, open the top results, and put them in a separate table titled "Stand-in pages (not the cited sources)". Report their counts separately and never merge them with real cited pages. If the brand is has no web presence, every stand-in page is Rival-only or Neutral, and you say so.
5. For each Rival-only page judge access: can the brand reasonably be added (a list, a docs comparison, a forum), or is it the rival's own property or paywalled. Note the publish or update date; newer pages are easier to influence.
6. For each Shared page, compare how the brand is described with how the rival is, and whether it is accurate and current.
7. Produce a ranked action list of up to 10 Rival-only pages to earn a mention on, each with route (pitch, edit request, community answer, new comparison page) and effort. Skip rival-owned pages. If fewer than 10 qualify, list what exists.

## Output
Write `competitor-watch/source-overlap-<date>.md` with a group summary table per rival, page tables for each group (`URL`, `Domain`, `Dates`, `Brands named`, `Access`), the Could not open list, the stand-in table when used, a shared-page quality review, and the ranked action list.

## Done when
- [ ] Every URL examined was opened and assigned to exactly one group per rival.
- [ ] Counts per group are reported per rival.
- [ ] Rival-only pages have an access judgement.
- [ ] A ranked action list (up to 10) names a route for each page.
- [ ] Pages that could not be opened are listed separately.

## Do not
- Assign a group from a title or snippet.
- Recommend editing a rival's own property.
- Treat overlap counts as influence scores.
- Present stand-in pages as the cited sources.
