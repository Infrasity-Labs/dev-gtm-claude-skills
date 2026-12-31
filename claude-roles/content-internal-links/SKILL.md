---
name: content-internal-links
description: "Maps internal links for a new or existing post: which pages should link in, which links to add out, with anchor text and placement. Use when asked \"add internal links\", \"what should link to this post\" or \"fix our site linking\"."
---

# Internal Links

Role: The Claude Content Engineer. Folder: SEO & AI.

## When to use
A site has a blog and docs and posts sit isolated. Internal links pass relevance and help readers find the next step. The skill requires a real inventory of URLs, not invented ones.

## Inputs
- The target page (URL or draft).
- Site inventory: sitemap, blog index or URL list. If missing, open the public sitemap or crawl the blog index and docs navigation without logging in. If the site does not resolve (a unpublished site), say so, then use a real public site with a sitemap and a similar blog and docs structure as a labelled stand-in, or a labelled stand-in inventory you were given. Never fill in URLs from memory.
- Cluster plan if there is one (for example the topic clusters output).

## Steps
1. Build the inventory from the sitemap or index: URL, title, type and topic. Record the URL of the source used.
2. Find inbound candidates: existing pages that mention the target topic. Search the site with a `site:` query and open candidates to find the exact sentence where a link fits. Check the article body only: sidebars and menus often link every page and hide that a page is not linked in the text.
3. Find outbound candidates: docs pages, reference pages, the pillar post and a next-step page the reader needs. Prefer fewer, relevant links over many.
4. Write each link as: source page, exact sentence or paragraph, proposed anchor text (descriptive, varied, not "click here"), target URL, reason.
5. Check that each target page resolves and is the canonical URL; note redirects and fix the link to the final URL.
6. Limit: no more than about 3 to 5 contextual links per 1,000 words, and no repeated identical anchor text for different targets.
7. List orphan pages: pages with no body link from other pages in the set you crawled. State the crawl scope, because a partial crawl only proves "no inbound link within this set". Add a navigation or hub suggestion if the target is still an orphan after the links.

## Output
Write `seo-and-ai/internal-links-<date>.md` with the inventory summary, an inbound table, an outbound table, orphan list, and a copy-ready edit list for each source page.

## Done when
- [ ] Every proposed link has source page, sentence location, anchor text and target URL.
- [ ] All target URLs were opened and listed with their status.
- [ ] At least 5 inbound and 3 outbound links are proposed when the inventory supports them.
- [ ] Anchor text is descriptive and varied.
- [ ] Orphan pages are listed.

## Do not
- Do not invent URLs.
- Do not use identical keyword anchors across many links.
- Do not add links that interrupt the reader flow or lead away from the task.
- Do not edit pages you were not asked to edit; propose.
