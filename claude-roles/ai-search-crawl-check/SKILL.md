---
name: ai-search-crawl-check
description: "Checks whether AI crawlers and search engines can reach and read the site: robots.txt rules, sitemap, status codes, rendering and blocks. Use when asked \"can ChatGPT crawl us\", \"check our robots.txt for AI bots\" or \"why can't AI read our docs\"."
---

# Crawl Check

Role: The Claude AI Search Lead. Folder: Site Fixes.

## When to use
Before investing in content, confirm that the pages can be fetched. A robots.txt that blocks AI user agents, pages that need JavaScript to show text, or a broken sitemap can hide a whole docs site. The user has a domain and wants a diagnosis and exact fixes.

## Inputs
- Site domain. If missing, ask for it. Run the sitemap and page steps (4 and 5) on a real public docs site of a comparable product as a stand-in, labelled "stand-in site, not the client". Never present stand-in findings as the client's.
- Key pages to test (docs home, pricing, a blog post, a comparison page). If missing, pick 5 from the sitemap.
- Intent: allow AI search retrieval, allow training, or both. If unknown, ask once; otherwise report both separately.

## Steps
1. Fetch `/robots.txt` and record the full text and URL. Check that the response is really a robots.txt (plain text with `User-agent` lines). A 200 that returns an HTML page is a soft 404: report "no robots.txt", which crawlers treat as no restrictions.
2. Open the official documentation of each major AI crawler operator (search the web for the OpenAI, Anthropic, Perplexity and Google crawler documentation pages) and list the user agent tokens they publish and what each is used for (search retrieval, user-initiated fetch, training). Record URLs. Do not rely on memory for names. If an opened page does not state a token's purpose, write "purpose not stated on the opened page" instead of filling it in.
3. For each user agent, work out whether robots.txt allows or blocks it, including wildcard and path rules. Present a table.
4. Fetch `/sitemap.xml`, check it lists the key pages, uses absolute URLs, and has recent lastmod values.
5. For the 5 key pages, fetch the raw HTML (a short script using curl or Python is fine) and check: HTTP status, canonical tag, meta robots or X-Robots-Tag noindex, whether the main text is in the HTML or only injected by JavaScript (count visible words after stripping script and style tags), and whether the response is gated by a login or bot challenge. Attributes may be unquoted in minified HTML, so match them loosely.
6. Note the difference between blocking training crawlers and blocking retrieval crawlers, and recommend the setting that matches the intent.
7. Write exact robots.txt lines to change, and a retest plan.

## Output
Write `site-fixes/crawl-check-<date>.md` with a bot-by-bot table, the page checks table, a sitemap verdict, a prioritised fix list with exact lines, and a retest checklist. Cite documentation URLs.

## Done when
- [ ] The robots.txt was read in full and each major AI user agent has an allow or block verdict.
- [ ] Bot names and purposes cite official documentation pages that were opened.
- [ ] At least 5 key pages have status, canonical and text-in-HTML results.
- [ ] Fix lines are exact and tied to the stated intent.
- [ ] Retest steps are listed.

## Do not
- Use remembered user agent names without checking.
- Recommend blocking or allowing everything without asking about intent.
- Treat a missing llms.txt as a crawl failure.
