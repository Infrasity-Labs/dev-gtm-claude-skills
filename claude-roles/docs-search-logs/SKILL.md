---
name: docs-search-logs
description: "Turns raw docs search logs into a report of what developers look for, which searches fail and which pages to write or rename. Use when asked 'what are people searching for in our docs', 'analyse docs search queries' or 'which searches return nothing'."
---

# Search Logs

Role: The Claude Docs Lead. Folder: Docs Audit.

## When to use
A docs owner has an export of site-search queries (Algolia, DocSearch, Mintlify, Docusaurus, Google Search Console or plain logs). They want actionable findings, not a word cloud.

## Inputs
- Search export with query, count and, if available, clicks and zero-result data, either a flag or a count. If missing, ask the user to export 30 to 90 days from their search provider.
- Page list or sitemap to check where a query should land. If missing, read the docs navigation from the site URL; if there is no live site, use the page list from an analytics export and say so.
- Period covered and total sessions if known. If not, report counts only and no rates.

## Steps
1. Load the file and normalise queries: lower-case, trim, merge plural and spelling variants. Keep a raw-to-merged map so counts can be audited. If no variants exist, write 'no variants found, nothing merged' in the method notes.
2. Compute per query: searches, click-through rate (clicks divided by searches) and zero-result rate (zero-result count divided by searches). Flag the data you lack instead of filling it in.
3. Group queries into intent clusters: install, config, error codes, integrations, concepts, pricing or cloud, comparisons with other tools. Show total searches per cluster.
4. Build four lists: zero-result queries, high-volume low-click queries (over 100 searches and under 40 percent click-through is a guide), queries that name a competitor, queries that are error codes or exact strings.
5. For each list entry check the docs: does a page exist, is it titled with the user's words, is it findable? Record the URL or none.
6. Assign one action per entry: write page, rename title or add synonyms, add redirect, add search keyword, ignore. Give a one-line reason.
7. Summarise the top 10 actions in order of searches affected and name the cluster that dominates.

## Output
Write `docs-audit/search-logs-<date>.md` with: data summary (rows, period, caveats); cluster table; the four lists with page found or none; action table (query, searches, action, target page); Top 10 actions; method notes on merges.

## Done when
- [ ] Counts in the report match the input file and merged variants are listed.
- [ ] Each zero-result query has an action and a target page or title.
- [ ] Queries are grouped into named intent clusters with totals.
- [ ] The Top 10 actions are ranked by searches affected.

## Do not
- Do not invent click or session figures that the export lacks.
- Do not drop long-tail queries silently; list what was ignored and why.
- Do not include personal data if the logs contain emails or IDs; mask it.
