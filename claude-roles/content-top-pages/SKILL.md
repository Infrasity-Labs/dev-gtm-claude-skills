---
name: content-top-pages
description: "Ranks the pages that matter by traffic, conversion contribution and search performance, and classifies each as star, leak, hidden gem or low value. Use when asked \"which pages are our best\", \"top performing posts\" or \"where should we double down\"."
---

# Top Pages

Role: The Claude Content Engineer. Folder: Measurement.

## When to use
A site has dozens of pages and the team needs a priority list. Traffic alone is misleading; a page with modest traffic that produces signups matters more than a viral post with none.

## Inputs
- Page-level search export.
- Signup attribution export or any page conversion data. If missing, rank on search metrics only and say conversion is unknown.
- Page type and publish date, if available.

## Steps
1. Join the two datasets by page path. Report pages present in one source and missing in the other.
2. Compute per page: clicks, impressions, CTR (clicks divided by impressions), average position, signups credited, and signup rate per 100 clicks (signups credited divided by clicks, times 100) when both exist. Use the latest period clicks. Define signups credited as distinct signups where the page is the first or last touch, and show first-touch alone beside it. Pages with no signup rows get 0 only if the export covers them; say so.
3. Classify with rules you write down: star (high clicks and high signup rate), leak (high clicks, low signup rate), hidden gem (low clicks, high signup rate or high impressions with a good position), low value (low on all). "High" means at or above the median of the joined pages in the data (ties count as high). Pages without search data (docs, pricing, home) are listed as "not classified: no search data".
4. Open the live page for each leak and each hidden gem. Record what differs: the call to action, link to docs, intent mismatch, slow load, or missing next step. If the site is unreachable, write "not opened" for that URL, use the local supplied draft if one exists, and open one real public page on the same topic as a labelled comparator, citing its URL. Never describe a page you did not open.
5. Write one action per page in the top and leak groups: add a CTA, improve the title, add a quickstart link, refresh, expand, or leave.
6. Note small-sample warnings where a page has fewer than about 10 signups or 100 clicks.
7. Produce the ranked table and the action list ordered by expected impact.

## Output
Write `measurement/top-pages-<date>.md` with the method and definitions, the joined table, the class assignment, the live-page observations with URLs, an action list and sample-size warnings.

## Done when
- [ ] The table includes clicks, impressions, CTR, position and signups per page with the stated formulas.
- [ ] Classification rules are stated and each page has a class.
- [ ] Leak and hidden-gem pages have a live observation with an opened URL, or are marked "not opened" with a labelled comparator page that was opened.
- [ ] Each action is specific to the page.
- [ ] Small-sample warnings are applied where relevant.

## Do not
- Do not rank only by pageviews.
- Do not invent signup counts for pages without data.
- Do not call a page a star on one conversion.
- Do not recommend deleting a page that earns links without checking.
