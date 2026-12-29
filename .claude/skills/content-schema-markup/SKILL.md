---
name: content-schema-markup
description: "Writes valid JSON-LD structured data for a post or docs page (Article, BlogPosting or TechArticle, plus BreadcrumbList when a breadcrumb shows) and checks it against the page and current Google guidance. Use when asked \"add schema markup\", \"write JSON-LD for this tutorial\" or \"structured data for the article\"."
---

# Schema Markup

Role: The Claude Content Engineer. Folder: SEO & AI.

## When to use
A page is ready and needs structured data that reflects visible content. Schema that does not match the page can be ignored or penalised, and some types no longer produce rich results, so the guidance must be read fresh.

## Inputs
- The page content or URL (for example the tutorial draft output).
- Author, publisher, publish and modified dates, and canonical URL. If missing, state which fields are left out rather than invented. A "never updated" page gets no `dateModified`.
- Where JSON-LD will be placed (CMS field or template).

## Steps
1. Open Google structured data documentation for Article and the other candidate types and record the URLs. Open the search gallery and the Search Central updates page too: pages for retired types may redirect there. Note which types currently give rich results, which were removed, and which are limited; do not rely on memory.
2. Choose types that match the visible page: `Article`, `BlogPosting` or `TechArticle` for posts (Google's Article page lists Article, NewsArticle and BlogPosting; TechArticle is a schema.org subtype, so say which you chose and why), `BreadcrumbList` only if a breadcrumb is visible, `FAQPage` only when the page shows Q and A pairs, and `HowTo` only for non-Google consumers. If Google has removed a type, do not add it for rich results.
3. Write the JSON-LD with required and recommended properties: headline, description, image, author (Person with URL), publisher (Organization with logo), datePublished, dateModified, mainEntityOfPage.
4. Ensure every value is visible on the page or in its metadata. Remove properties you cannot support.
5. Validate: run the JSON through a parser (`jq .`), check each property against the opened Google property list, then use the Schema.org validator or Rich Results Test only if you can run it; both are browser tools, so otherwise record "not run" and say what you checked by hand.
6. Provide the script tag ready to paste and a rule for updating `dateModified` only on material edits.
7. List risks: marking up hidden content, fake ratings, reviews not on the page.

## Output
Write `seo-and-ai/schema-markup-<date>.md` with the guidance sources (URLs), the chosen types with reasons, the JSON-LD block, validation results, and update rules.

## Done when
- [ ] JSON-LD parses without error and the validation step is recorded as run or not run.
- [ ] Every property value is traceable to visible content or provided metadata.
- [ ] The type choice cites an opened Google or Schema.org page.
- [ ] No fabricated author, rating or date appears.
- [ ] An update rule for dateModified is stated.

## Do not
- Do not add review or rating markup without real visible reviews.
- Do not mark up content that is not on the page.
- Do not claim rich results will appear.
- Do not copy schema from competitors without checking it fits the page.
