---
name: cmo-content-refresh
description: "Audits an existing blog post or doc page for staleness, rank decline and accuracy, then produces a refresh brief and rewrite plan. Use when someone says 'refresh our old posts', 'this article is out of date' or 'which content should we update first'."
---

# Content Refresh

Role: The Claude Devtool CMO. Folder: Technical Content.

## When to use
The blog has older posts that once drew traffic and now underperform or contain stale information. The user wants to decide what to refresh, merge or retire and get a concrete rewrite brief for each.

## Inputs
- Post URL or file. If missing, ask for 1 to 5 URLs.
- Traffic data from analytics or search console if available. If missing, mark the data 'not available' and use a manual search check instead.
- Current product version and docs. If missing, find them on the product site and record URLs.

## Steps
1. Record the post's title, publish date, last update, target query and the product version it describes. If the target query is unclear, infer it from the title and say it is inferred.
2. Search the target query and note the post's rank if it appears in the first 20 results (record the date and search method). If your search tool gives no ranked results page, write 'rank not available' and do not guess. Open the top 5 current results by fetching each page, list what they include that the post lacks, and note any page that failed to load.
3. Compare the post to the current product: list every outdated command, version, screenshot, link and claim, and verify each with the docs you opened (URLs).
4. Decide the action per post: update in place, rewrite and redirect, merge into another page or retire (with redirect). State the reason using the evidence.
5. Write the refresh brief: new angle, sections to keep, sections to add, claims to remove or cite, code to re-test, internal links to add, and the new title and meta description.
6. Define the update note shown to readers ('Updated on <date> for version X') and the success measure with a review date, 30 and 90 days after publish.
7. If several posts were given, rank them by value: traffic or rank potential times effort.

## Output
Write `technical-content/content-refresh-<date>.md` with sections: Inventory table (post, date, version described, action, reason), Per-post findings with URLs, Refresh briefs, Priority ranking, Measurement plan.

## Done when
- [ ] Each post has a decision of update, rewrite, merge or retire with a stated reason.
- [ ] Outdated items are listed individually and checked against opened docs.
- [ ] The brief names what competing results include that the post lacks.
- [ ] A measurement date and metric are given for each refresh.
- [ ] Any missing analytics are stated as not available rather than estimated.

## Do not
- Do not claim rank or traffic without a source; use not available.
- Do not keep unsupported superlatives from the old post.
- Do not change the URL without a redirect plan.
- Do not refresh everything; some posts should be retired.
