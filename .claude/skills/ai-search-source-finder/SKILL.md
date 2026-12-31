---
name: ai-search-source-finder
description: "Lists the pages AI answers cite for a set of category prompts, with page type and what each page says about the competitors. Use when asked \"what sources does AI trust in our space\", \"which pages get cited\" or \"find the pages behind these answers\"."
---

# Source Finder

Role: The Claude AI Search Lead. Folder: Citation Gaps.

## When to use
Before deciding where to publish or pitch, the team needs to see which exact URLs engines use as evidence for the prompts that matter. This is the page-level inventory; the Domain List skill later rolls it up to domains.

## Inputs
- Priority prompts (10 to 25 is ideal), preferably Tier 2 and Tier 3 (Tier 1 awareness, Tier 2 evaluation, Tier 3 decision, as in Intent Tiers). If missing, take the top clusters from the brief or ask. If the log has fewer than 10, use what it has and state the count in the method note.
- Captured answers with source URLs (a log), or the ability to browse Perplexity or a search-enabled assistant. Where an engine shows no citations, record "no citations shown". Web search results for the same prompts are allowed only as a labelled proxy: "proxy: search results, not AI citations". Proxy can supplement real logs but is never merged into real counts.
- Brand and competitor names.

## Steps
1. For each prompt, collect cited URLs from the real answers available. Record engine and date. For proxy, search the exact prompt text, take the top 10 results, record their position, and say so in the header. Tag every row `Source` = real or proxy.
2. Open every distinct URL (not just the snippet), for example with the read tool or a fetch. Record the final URL (after redirects) and the page title. If a page fails to load, is behind a login, or cannot exist (a placeholder domain), mark it "not read" and write the error seen. Do not describe an unread page.
3. Classify page type: vendor docs, vendor blog, independent blog, comparison or listicle, community thread, Q and A, review site, news, academic or reference, repository. For a not-read page, give a type guessed from the URL and mark it "(from URL)".
4. For each read page, note which brands it names and how (recommended, neutral, criticised), with a short quote of under 20 words. For a not-read page write "not read" and put the brands the engine's answer named in Notes.
5. Note the page's publish or update date if visible (write "none visible" otherwise), and whether the page names the user's product.
6. Count how many prompts and engines each URL appears under, real citations and proxy appearances in separate columns or clearly marked. Sort real citations first by prompts, then engines; then proxy rows by prompts, then best search position, then recency.
7. Mark the top 10 third-party URLs as "target pages" (list the brand's own cited pages separately as "own pages cited") and give each a reason: appears across engines, directly answers the prompt, recent. For a not-read page, base the reason only on the counts and write "content unverified".

## Output
Write `citation-gaps/source-finder-<date>.md` with a table `URL`, `Source` (real or proxy), `Type`, `Prompts (numbers)`, `Engines`, `Date on page`, `Brands named`, `Stance toward us`, `Notes`, then a "Target pages" section, an "Own pages cited" list, a "Not read" list with the errors seen, and a method note stating real versus proxy data and the prompt count.

## Done when
- [ ] Each listed URL was opened and the opening is recorded, or it is labelled "not read".
- [ ] Every row has a page type and the brands it names (or "not read" for the brands of an unread page).
- [ ] URLs are ranked by number of prompts and engines they support.
- [ ] A method note says whether data is real citations or a proxy.
- [ ] Ten target pages (or all if fewer) have a stated reason.

## Do not
- Report a URL as cited by an AI engine unless a real answer or log cites it; proxy rows are "search results".
- Summarise a page from its title.
- Quote more than 20 words from any page.
