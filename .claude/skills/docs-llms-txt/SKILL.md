---
name: docs-llms-txt
description: "Writes an llms.txt (and llms-full.txt plan) for a docs site that points AI tools at the best pages with accurate summaries. Use when asked 'add llms.txt', 'make our docs AI friendly' or 'what goes in llms.txt'."
---

# llms.txt

Role: The Claude Docs Lead. Folder: Docs for AI.

## When to use
The team wants AI assistants and coding agents to find and use the right docs. The owner has a live docs site or sitemap and can publish a file at the site root.

## Inputs
- Docs URL or sitemap and the page list. If missing, ask for the docs URL.
- The llms.txt format: read llmstxt.org and record the URL. If unreachable, say the format is unverified.
- Priority tasks developers do with AI help. If unknown, use the quickstart, API reference and error pages.

## Steps
1. Open llmstxt.org and read the current format and its changes page. Record the URLs and the rules: H1 title (the only required part), a blockquote summary, an optional `Base URL:` line, detail blocks, H2 sections with link lists and short notes. Note that newer versions dropped the special `Optional` section; use ordinary descriptive headings. Note whether llms-full.txt is defined there; if not, call it a local convention.
2. Open the docs site and crawl the sitemap. Classify pages as essential, useful or skip (marketing, changelog archive, old versions).
3. Write the H1 and a summary blockquote of 2 to 3 sentences that say what the product is, who it is for and the supported platforms, using the brief.
4. Create sections for Getting started, Concepts, Guides, API reference, Errors and a last secondary section (for example "Secondary"). Each entry is a link plus a one-line note saying what question the page answers.
5. Check every link by opening it, preferring Markdown versions of pages if the site offers them. Remove dead or redirected links. If the site is unreachable, mark the link check "not run", write the notes from page titles and stated purpose only, and label the file "draft: pages not opened". Check the file's structure with a small parser instead.
6. Decide the llms-full.txt plan: which pages to concatenate, size limit, update trigger in the build.
7. Write the publishing steps: file location at the site root, content type, sitemap and robots considerations, and a build step to regenerate.

## Output
Write `docs-for-ai/llms-txt-<date>.md` containing the complete llms.txt content, the llms-full.txt plan, link check results, publishing steps and the URLs opened.

## Done when
- [ ] The llms.txt text follows the format confirmed from llmstxt.org with the URL recorded.
- [ ] Every link was opened and works or is removed; if the site could not be reached, the link check is labelled not run with the reason, and the file is labelled a draft.
- [ ] Each entry has a one-line note describing the question it answers.
- [ ] The summary matches the brief with no invented claims.

## Do not
- Do not include pages that are private or gated.
- Do not describe pages you did not open.
- Do not paste the whole site into llms.txt.
