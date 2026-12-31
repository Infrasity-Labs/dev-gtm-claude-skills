---
name: ai-search-schema-markup
description: "Audits existing structured data and writes valid JSON-LD for the key page types of a developer product site: Organization, SoftwareApplication, Article, FAQPage and BreadcrumbList. Use when asked for \"schema markup\", \"structured data for our docs\" or \"JSON-LD for AI search\"."
---

# Schema Markup

Role: The Claude AI Search Lead. Folder: Site Fixes.

## When to use
Structured data gives crawlers unambiguous facts about the product, author and page type. The team wants correct markup that matches visible content. It is a clarity aid, not a guaranteed citation lever.

## Inputs
- Key page URLs (home, product, pricing, a blog post, a FAQ). If missing, pick them from the sitemap.
- Brief with canonical facts: name, description, licence, repo, price, supported platforms.
- Author details for articles. Leave author fields to fill when unknown.

## Steps
1. Open each key page and extract existing JSON-LD or microdata from the HTML. Record the URL and what exists.
2. Open schema.org documentation pages for the types you plan to use (Organization, SoftwareApplication, Article or TechArticle, FAQPage, BreadcrumbList) and the matching Google Search Central structured data pages, plus Google's structured data general guidelines. Record URLs; confirm required and recommended properties there. schema.org lists properties but marks none as required; Google's pages state its required ones. Also read what Google currently says about structured data for AI features and whether each feature still shows rich results (some, such as FAQ, have been deprecated); report that rather than assuming.
3. Map page to type: home to Organization and WebSite; product page to SoftwareApplication with an offers block matching the visible price; articles to Article or TechArticle; docs to BreadcrumbList; FAQ pages to FAQPage only when the questions and answers are visible on the page (say plainly if Google no longer shows the rich result).
4. Write the JSON-LD blocks using only facts visible on the page or in the brief. Use real URLs. Leave unknown values out rather than guessing.
5. Check that every property value matches the visible text exactly (price, name, dates). Flag any mismatch.
6. Validate the JSON syntax by parsing every block with a JSON parser (run it), and name the validation tools to run on the live page (the schema.org validator and Google's Rich Results Test). Do not claim they passed unless you ran them; if you could not run them, write "not run".
7. Provide an implementation note: place in the head or body as a script tag with type application/ld+json, one block per entity.

## Output
Write `site-fixes/schema-markup-<date>.md` with an audit table (`Page`, `Existing markup`, `Problems`), the JSON-LD per page type in code blocks, a field-source table, and a validation checklist.

## Done when
- [ ] Each key page has an audit row with what exists today.
- [ ] Required properties were checked against opened schema.org or Google pages.
- [ ] All values match visible page text or the brief; unknowns are omitted.
- [ ] JSON is syntactically valid.
- [ ] No claim of validator success without running it.

## Do not
- Mark up content that is not visible on the page.
- Add fake ratings, review counts or awards.
- Promise rich results or citations.
