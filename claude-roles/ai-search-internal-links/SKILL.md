---
name: ai-search-internal-links
description: "Audits internal links between answer pages, docs and product pages and writes a concrete list of links to add, with anchor text. Use when asked to \"fix internal linking\", \"link our answer pages together\" or \"orphan pages in our docs\"."
---

# Internal Links

Role: The Claude AI Search Lead. Folder: Site Fixes.

## When to use
Answer pages, comparisons and glossary entries exist but are not linked from anywhere crawlers or readers go. Pages that are orphaned are rarely fetched or cited. The user wants a specific edit list, not advice.

## Inputs
- Site domain and sitemap or page list. If missing, fetch `/sitemap.xml` and record the URL; if there is none, say so and crawl from the home and docs home instead.
- A list of priority pages (answer, comparison, FAQ, glossary, quickstart, pricing). If missing, use the pages from earlier Answer Pages work or choose from the inventory and state the criteria. If no prompt tiers exist, state the assumption you use for "highest priority" (for example pages answering how-to or comparison prompts).
- Whether the user can edit templates (navigation, footer) or only page content.

## Steps
1. List all URLs from the sitemap (cap at 150; if more, sample by section and say so).
2. Build the link graph: open each priority page and the main hub pages (home, docs home, blog index) and extract internal links, normalising URLs (resolve relative links, drop fragments, treat `/` and `/index.html` as one page). Split links into two groups: in-content links inside the article body, and global links from navigation, sidebar and footer. Record URLs opened.
3. Count inbound internal links for each priority page, in-content and global separately. Global links appear on every page, so judge status on in-content counts: 0 is an orphan, 1 to 2 is weak. If a page has global links only, say "navigation-only". Pages you did not crawl cannot add counts: state "not seen in sample". Open each orphan and read it: if it says it is deprecated or superseded, do not link to it; recommend a redirect, noindex or leaving it as is, and check that it links to its replacement.
4. Find natural link opportunities: search the content of related pages for mentions of the topic (open them; do not guess) and note the exact sentence where a link belongs.
5. Choose anchor text that describes the destination in plain words (for example "roll back a failed migration"), not "click here" or the keyword repeated.
6. Add hub fixes: a docs index section for "Guides", a related-links block on the quickstart, and links from the glossary to the answer pages, with a template change if the user can do one.
7. Prioritise the edits: orphans first, then weak pages, then pages tied to the highest-priority prompts (Tier 3 prompts if tiers exist, otherwise the assumption you stated). Provide at most 40 edits, each with source page, sentence, anchor text and destination. If there are no orphans, say so and spend the edits on weak pages.

## Output
Write `site-fixes/internal-links-<date>.md` with the inbound count table (`Page`, `Inbound links`, `Status`), the edit list (`Source URL`, `Location sentence`, `Anchor`, `Destination`, `Reason`), template fixes, and a recheck plan.

## Done when
- [ ] Inbound link counts are listed for every priority page.
- [ ] Every orphan has at least one proposed link, or a stated reason to leave it orphaned (for example a deprecated page) with the action to take instead.
- [ ] Each edit shows the exact source sentence from a page that was opened.
- [ ] Anchors are descriptive and varied.
- [ ] The scope of the sample is stated.

## Do not
- Propose links to pages that do not exist, return errors, or are marked deprecated.
- Over-link the same anchor everywhere.
- Rely on the sitemap alone to claim a page is orphaned.
