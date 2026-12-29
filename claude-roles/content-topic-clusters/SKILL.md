---
name: content-topic-clusters
description: "Organises a keyword and topic list into pillar and supporting-post clusters with a publishing order and internal link plan. Use when asked \"build topic clusters\", \"plan a content hub\" or \"what is our pillar and spoke structure\"."
---

# Topic Clusters

Role: The Claude Content Engineer. Folder: Topic Research.

## When to use
There is a keyword list or set of post ideas and the team needs structure: which pages are pillars, which support them, and what to publish first. Often follows the keyword finder and use-case mining skills.

## Inputs
- Keyword list or topic ideas (for example the output of the keyword finder). If missing, ask for it or run a quick seed research and say so.
- Existing posts and URLs (sitemap or blog index). If missing, state that the plan assumes nothing exists.
- Capacity: posts per month. Assume 4 per month and say so.
- Product brief for fit scoring.

## Steps
1. Normalise the keyword list: lowercase, merge plurals and word-order variants, drop duplicates.
2. Run a web search for each candidate pillar term and record the result URLs you read (Google's own results page often cannot be fetched; say so and use the search tool's result list). Two keywords belong together when the same pages rank for both; keywords with disjoint top results get separate pages.
3. Form 4 to 8 clusters. Each cluster has one pillar (broad, high intent, long form) and 5 to 12 supporting posts (specific tasks, errors, comparisons). Existing posts that you map in count as supporting posts.
4. Map existing posts into clusters by URL. Mark each as keep, refresh or merge. Flag cannibalisation where two posts target one query.
5. Assign each supporting post a type (tutorial, troubleshooting, comparison, reference), a funnel stage, and its target keyword.
6. Write the link plan: every supporting post links up to its pillar, the pillar links down to every supporting post, and 2 to 3 sideways links within the cluster.
7. Sequence the work against capacity. Publish the cluster with the best fit and weakest competition first, with the pillar after 3 supporting posts so it can link to live pages. The calendar holds only what capacity allows in 12 weeks (capacity per week times 12, and say whether refreshes count). Everything else goes into a numbered backlog in the same order.

## Output
Write `topic-research/topic-clusters-<date>.md` with: Assumptions, a cluster table (cluster, pillar, supporting posts, keyword, type, stage, status), an unassigned list with reasons, a cannibalisation list, a link map as a bullet tree, a 12-week publishing calendar, the backlog, and sources opened.

## Done when
- [ ] There are at least 4 clusters and each has one named pillar and at least 5 supporting posts.
- [ ] Every keyword appears in exactly one cluster or in an explicit "unassigned" list with a reason.
- [ ] Existing URLs, if any, are mapped with a keep, refresh or merge decision.
- [ ] The link map shows pillar to spoke and spoke to pillar links.
- [ ] The calendar respects the stated capacity.

## Do not
- Do not cluster by guesswork when a SERP check is possible.
- Do not make a pillar out of a keyword that the product has no credible answer for.
- Do not create one post per keyword variant.
- Do not invent existing URLs.
