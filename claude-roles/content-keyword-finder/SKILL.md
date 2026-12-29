---
name: content-keyword-finder
description: "Produces a ranked keyword list of what developers actually search for around a product category, with intent, evidence URLs and a recommended page type for each. Use when asked \"what keywords should we target\", \"find search terms for our docs and blog\" or \"build a keyword list\"."
---

# Keyword Finder

Role: The Claude Content Engineer. Folder: Topic Research.

## When to use
A content lead or founder needs a defensible list of search terms before commissioning posts. They have a product and a category but no keyword tool export, or only a free-tool view of the data. The list feeds the cluster, brief and comparison skills.

## Inputs
- Product brief: category, language, competitors, audience. If missing, ask for the one-sentence product description.
- Seed topics: 3 to 8 phrases the team thinks of. If missing, derive them from the brief and say so.
- Optional keyword tool or Search Console export. If absent, state that no volume data exists and rank by evidence strength instead of invented volume.
- Target market and language. Assume English, global, and say so.

## Steps
1. Write the seed list from the brief: category noun, the job the tool does, the stack (language, database, framework), and each named competitor.
2. Run a web search for every seed and read the result list. Google's own results page often cannot be fetched by tools; if it cannot, say so under Assumptions and use the search tool's result list instead. "Opened" means you fetched the page or its extract with the search or read tool in this run. Record only those URLs. Note autocomplete, People Also Ask and related searches only if you saw them, otherwise write "not seen".
3. Open the top 3 ranking pages for each of the 8 to 12 most promising seeds. Record title, URL, page type (docs, tutorial, comparison, forum, listicle) and who owns the page.
4. Mine developer sources for real phrasing: Stack Overflow question titles, GitHub issue titles on competitor repos, Reddit and Hacker News threads. Public no-login APIs and search pages are fine (Stack Exchange API, GitHub issue search, Hacker News search API). Quote the title verbatim and keep the URL. If a site blocks you (Reddit often returns 403), list it as blocked under Not verified and do not work around it. Do not log in anywhere.
5. Build the table. One row per keyword: keyword, intent (learn, fix, compare, choose, buy), evidence (URL plus what you saw), SERP difficulty guess (weak pages in the top 5 such as forum threads or thin posts, or strong ones such as official docs), page type to publish, and a priority of high, medium or low with a one-line reason.
6. If an export was provided, add its clicks, impressions and position values as given for the matching queries, labelled with the export name. If not, or for queries the export does not cover, write "not available" rather than estimating.
7. Mark the 10 best opportunities: high intent, weak SERP, product fit. Name the single page you would write first and why.

## Output
Write `topic-research/keyword-finder-<date>.md` with: Assumptions, Method and sources opened (URL list), the keyword table (at least 30 rows when evidence supports it), a Top 10 section with reasons, and a Not verified list. Mention supplied use if the <product> brief was the input.

## Done when
- [ ] The table has at least 25 keywords, each with intent, evidence URL, page type and priority.
- [ ] Every evidence cell points to a page that was opened in this run and is listed in the sources section.
- [ ] No search volume number appears unless it came from a provided export; otherwise the column says "not available".
- [ ] A Top 10 section names the first page to write and gives a reason tied to the product.
- [ ] Keywords come from at least three source types (search results, Q and A sites, repos or forums).

## Do not
- Do not invent monthly volumes, difficulty scores or CPCs.
- Do not list a keyword with no page you actually saw.
- Do not pad with generic head terms like "database" that the product cannot win.
- Do not scrape pages behind a login or paywall.
