# Example run: Schema Markup

A recorded run of `/content-schema-markup` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are about to republish our Postgres zero-downtime migration tutorial. Add schema markup for it: write the JSON-LD and check it is right against what Google says today. We would like FAQ and HowTo markup if it still helps.

## The result

# Schema markup: "How to run a zero-downtime Postgres migration"

Date: 2026-12-29. Based on sample data (FICTIONAL page and site). Google guidance below was read on 2026-12-29.

## 1. Guidance sources (all opened)
- Article structured data: https://developers.google.com/search/docs/appearance/structured-data/article
- Structured data search gallery (what Google Search currently supports): https://developers.google.com/search/docs/appearance/structured-data/search-gallery
- FAQ page (opened; it now carries a deprecation notice): https://developers.google.com/search/docs/appearance/structured-data/faqpage
- How-to page (the URL now redirects to the updates log, so the page was removed): https://developers.google.com/search/docs/appearance/structured-data/how-to
- Search Central updates log: https://developers.google.com/search/updates
- Breadcrumb: https://developers.google.com/search/docs/appearance/structured-data/breadcrumb
- schema.org TechArticle type: https://schema.org/TechArticle

What the sources say:
- Article page: "There are no required properties"; Google lists author, author.name, author.url, dateModified, datePublished, headline and image as recommended. The types it names are `Article`, `NewsArticle` and `BlogPosting`.
- FAQ page: "As of May 7, 2026, FAQ rich results are no longer appearing in Google Search." The updates log also records that the FAQ rich result documentation was removed after the feature stopped showing.
- How-to: the updates log says the How-to structured data documentation was removed because the rich result is no longer shown in search results (log entry points to the 2023 Google blog post "howto-faq-changes"; I read only the log entry, not the blog post).
- The search gallery lists Article and Breadcrumb as supported features. It does not list FAQ or How-to.

## 2. Chosen types and reasons
| Type | Decision | Reason |
|---|---|---|
| `BlogPosting` | Use | The page is a blog tutorial (slug is under `/blog/`). Google's Article page names `BlogPosting` as a supported Article type. `TechArticle` exists on schema.org (a subtype of Article) but Google's page does not list it, so I chose the type Google names. |
| `BreadcrumbList` | Skip | The draft shows no breadcrumb. Markup must match visible content. Add it when the template renders a breadcrumb. |
| `FAQPage` | Skip | The page has no Q and A pairs, and Google no longer shows FAQ rich results (sources above). |
| `HowTo` | Skip | Google removed the feature. The page has code steps, but the requester's wish for HowTo would add markup with no Google benefit. I would only add it for a non-Google consumer that is named; none was named. |

## 3. JSON-LD (paste into the CMS custom head field)
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "How to run a zero-downtime Postgres migration",
  "datePublished": "2024-02-10",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://lattice-sample.example/blog/postgres-zero-downtime-migrations"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Lattice",
    "url": "https://lattice-sample.example"
  }
}
</script>
```

### Property traceability
| Property | Value source |
|---|---|
| headline | Visible H1 of the draft |
| datePublished | Visible line "Published: 2024-02-10" (date only; no time zone was given, so none was invented) |
| mainEntityOfPage.@id | Provided metadata: site name from the product brief plus slug from the Search Console export (fictional domain) |
| publisher.name, publisher.url | Product brief (Lattice, `lattice-sample.example`) |

### Fields deliberately left out
- `author`: the draft names no author. Google recommends it, but a made-up name would be fabricated. Add a real Person with a profile URL once the page shows a byline.
- `image`: no image exists on the page.
- `description`: the draft has no meta description or visible summary to copy from.
- `dateModified`: the draft says "Updated: never". See the rule in section 5.
- `publisher.logo`: no logo file was provided.
- `BreadcrumbList`, ratings, reviews: nothing on the page supports them.

## 4. Validation
- `jq . ld.json`: run, parsed with no error (JSON body only, without the script tag).
- Key check: output of `jq keys` was `@context, @type, datePublished, headline, mainEntityOfPage, publisher`, all valid for `BlogPosting` and consistent with Google's property list above.
- Google Rich Results Test: **not run** (browser tool, and the page URL is fictional and does not resolve, so there is nothing to test live).
- Schema.org validator (validator.schema.org): **not run** (browser tool, not available in this session).
- Checked by hand: every value in section 3 appears in the traceability table; no property from the guidance requires a value I lack, since Google lists no required Article properties.

## 5. Update rule for `dateModified`
Set `dateModified` only when the post changes materially: a corrected command, a new version or a changed recommendation, and only after the visible "Updated:" line on the page changes to the same date. Never bump it for typo, layout or comment fixes. Use ISO 8601 with a time zone once the CMS stores one. The draft says "Updated: never", so no `dateModified` is emitted today.

## 6. Risks and pre-publish notes
- Do not add rating, review or FAQ markup: the page has none of that content.
- Do not mark up text that is not rendered. Everything in section 3 maps to visible text or provided metadata.
- Content problem outside this skill: the draft says Postgres 14 is the newest version. The PostgreSQL versioning page (https://www.postgresql.org/support/versioning/, opened 2026-12-29) lists 19 as the current release and 14 as no longer supported. Refresh the post before you publish, and only then set `dateModified`.
- Google does not guarantee any rich result from this markup, and none is promised here.
