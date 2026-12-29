---
name: ai-search-llms-txt-writer
description: "Writes an llms.txt file (and optionally llms-full) that points models to the best pages of the site, following the published llmstxt.org format. Use when asked to \"write our llms.txt\", \"make a file for LLMs\" or \"help AI find our docs\"."
---

# llms.txt Writer

Role: The Claude AI Search Lead. Folder: Site Fixes.

## When to use
The site has a docs set and the team wants a curated index at `/llms.txt`. It is a proposed convention, not a standard that every engine honours, so the file is cheap insurance and a useful forcing function for page quality, not a ranking trick.

## Inputs
- Site domain and the page inventory (sitemap or docs navigation). If missing, fetch `/sitemap.xml`; if unavailable, use the docs navigation or ask for the main docs URLs.
- Brief with the product description. Use it for the H1 and blockquote only when the file is for that product; otherwise take the summary from the home page you opened.
- Priority pages: answer pages, quickstart, pricing, comparison pages. If missing, choose from the inventory and state the criteria.

## Steps
1. Open the llms.txt proposal at llmstxt.org and read its format rules; record the URL, the version it states and the date opened. Never rely on memory for the format. Use the section names and ordering rules in the text you opened (for example whether H1 and H2 are reserved, any Base URL line, whether an Optional section is defined); if a convention you remember is absent, do not claim it is in the spec.
2. Check whether the site already has `/llms.txt`. A real file returns plain text starting with `# `; a 200 that returns an HTML page is a soft 404 and means there is no file. If a file exists, read it and plan edits instead of replacing.
3. Open the 15 to 30 most important pages and write a one-line description for each, true to what the page contains.
4. Structure the file per the proposal you read: an H1 with the project name, a blockquote summary of 1 to 2 sentences, optional plain paragraphs (no H1 or H2 inside them), then H2 sections of link lists such as Docs, Guides, Comparisons, Reference. Each item is `- [name](absolute URL): note`. Put lower priority pages in their own H2 section, named "Optional" only if the proposal text you opened defines it.
5. Make links absolute and verify each returns a successful response by opening it; remove any that fail.
6. Check whether the key pages are also served as Markdown (for example append `.md`, or look for a source file). Link to Markdown versions only if they return 200; otherwise link the HTML pages and record, as a recommendation with dev effort, adding Markdown versions.
7. State honestly in the output what is not known: which engines read the file. Search the web for current statements from engine operators and cite only what you opened.

## Output
Write `site-fixes/llms-txt-<date>.md` containing the full file content in a code block, a table `URL`, `Description`, `Verified status`, install instructions (path `/llms.txt`, plain text or Markdown content type), a maintenance rule, and a "What we know and do not know" section.

## Done when
- [ ] The file follows the format rules read from llmstxt.org.
- [ ] All links are absolute and each was opened and recorded as working.
- [ ] Each description is based on the opened page.
- [ ] The honesty section says no engine support is guaranteed and cites sources, or says none found.
- [ ] A maintenance rule is given.

## Do not
- Promise that llms.txt will increase citations.
- List pages behind login or noindex pages.
- Include marketing superlatives in descriptions.
