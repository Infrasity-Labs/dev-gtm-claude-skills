---
name: content-gap-finder
description: "Finds topics where competitors or the wider web have useful content and the product site has none, with proof from opened pages. Use when asked \"what are competitors writing that we are not\", \"run a content gap analysis\" or \"where are we missing?\"."
---

# Gap Finder

Role: The Claude Content Engineer. Folder: Topic Research.

## When to use
A team has a blog and docs and wants to know which valuable topics they miss compared with named competitors. They can list competitors and their own URLs or sitemap.

## Inputs
- Product brief with named competitors (: Flyway, Liquibase, Atlas, Alembic).
- Own content inventory: sitemap, blog index or URL list. If missing, open the public site and build the inventory from the sitemap or blog index and record it.
- Optional keyword list to check against.
- Count of competitors to review. Assume 4.

## Steps
1. Build your inventory first: URL, title, type, publish or update date. Open the sitemap or blog index and record every URL source you used. If the own site cannot be opened, build a partial inventory from what the user supplied (Search Console and analytics exports, the brief) and label it partial: write how many URLs are known and how many the brief says exist.
2. For each competitor open the blog, docs and guides index and the sitemap if public. Record the URL of every index page opened.
3. List competitor pages by topic and type, with the date on the page when visible. Mark each page P (opened and read from the top), L (entry read inside an index you opened) or X (search extract only). Only P pages count toward the 20 required. Limit to what you can see publicly; do not use paid tools unless the user supplies an export.
4. Compare to your inventory. A gap is a topic where at least one competitor has a page and you have none. With a partial inventory write "none in known inventory" instead of "we have none". A weakness is where you have a page that is older, thinner or less specific.
5. For each gap open the competitor page and note what it covers, its date (write "date not visible" if the page shows none), and what is missing or outdated, so you can say how to beat it.
6. Check search demand evidence for each gap with a search results visit (does the page rank, are there forum threads asking). Mark demand as visible, weak or unknown.
7. Rank gaps by demand evidence, product fit and effort. Recommend the top 10 with page type and an angle that the competitor page lacks.

## Output
Write `topic-research/gap-finder-<date>.md` with: Method and sources opened, own inventory summary, a gap table (topic, competitor, their URL, their date, our status, demand evidence, effort, priority), the top 10 recommendations, and a Not verified section.

## Done when
- [ ] The report lists at least 20 competitor pages with URL and type, all opened in this run.
- [ ] Each gap row states which competitor covers it and the date on the page when visible.
- [ ] Own inventory is listed so that "we have none" is checkable.
- [ ] The top 10 each carry a differentiating angle, not just the same topic.
- [ ] Demand is marked visible, weak or unknown with no invented volumes.

## Do not
- Do not claim a competitor lacks a page without checking their index and a site search.
- Do not copy competitor wording or structure wholesale.
- Do not describe competitor features from memory.
- Do not count a topic as a gap when the product cannot honestly cover it.
