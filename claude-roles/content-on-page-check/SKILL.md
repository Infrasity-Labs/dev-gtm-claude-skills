---
name: content-on-page-check
description: "Audits a page against on-page SEO and readability criteria for a target query and returns a prioritised fix list with exact replacement text. Use when asked \"SEO check this post\", \"on-page audit\" or \"is this page optimised for its keyword\"."
---

# On-Page Check

Role: The Claude Content Engineer. Folder: SEO & AI.

## When to use
A draft or live post targets a keyword and needs a final pre-publish or post-publish pass. The audit uses what is visible on the page and the current search results, not folklore.

## Inputs
- Page URL or file. A markdown draft has no title tag, meta description or page source: treat the first H1 as the working title, and say which checks need the live page.
- Target keyword and intent. If missing, infer from the title and state it. Search Console data gives the slug and the query for a live page.
- Optional Search Console data for the page.

## Steps
1. Search the target keyword and open the top 3 results. Record the URL, title, headings and format of each to understand intent.
2. Check the title tag: length (roughly under 60 characters so it is not truncated), keyword near the start, a reason to click, no duplication with other pages.
3. Check the meta description (under about 160 characters, states the outcome), the URL slug (short, readable, keyword present), and the H1 (one only, matching intent).
4. Check structure: H2s answer sub-questions, the answer appears in the first 100 words, scannable lists and tables where apt, no skipped heading levels.
5. Check content depth against the top results: missing sub-topics, outdated facts, examples, and unique evidence. List what to add and what to cut.
6. Check images (alt text, file size, dimensions), code block formatting, links (internal count, descriptive anchor text, broken links), and author and date visibility.
7. Check technical basics visible from the page source: canonical tag, robots meta, Open Graph tags, mobile layout, structured data present or not. For a draft or a page that does not resolve, write "not checked: no rendered page" for each item instead of guessing.
8. Write the fixes in priority order with exact new text for title, description, H1 and any missing section intro.

## Output
Write `seo-and-ai/on-page-check-<date>.md` with a checklist table (item, status pass or fix, evidence), intent summary with SERP URLs, prioritised fixes with replacement text, and a metadata proposal.

## Done when
- [ ] The audit lists SERP URLs opened to confirm intent.
- [ ] Title, description, slug and H1 each have a status and proposed text where needed.
- [ ] Content gaps compared to the top results are named specifically.
- [ ] Fixes are ordered by impact with exact replacement text.
- [ ] No claim about ranking factors is made without a source or labelled as an assumption.

## Do not
- Do not recommend keyword stuffing or a density target.
- Do not guess page speed numbers; measure or mark not measured.
- Do not change the meaning of the post for SEO.
- Do not cite ranking-factor myths as facts.
