# Example run: Schema Markup

A recorded run of `/ai-search-schema-markup` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Audit our structured data and write JSON-LD for our docs site so AI search can read it. Home, product, pricing, a blog post and the FAQ are the key pages.

## The result

# Schema markup audit and JSON-LD, 2026-12-29

Labels: the audit in section 1 is on the **stand-in site https://atlasgo.io (real, not the client)**. The JSON-LD in section 3 is for **Lattice, built from the fictional brief (product-brief.md)**; the Lattice site cannot be fetched, so its visible-text check is **not run**.

## 1. Audit of existing markup (stand-in atlasgo.io; JSON-LD extracted from raw HTML and parsed)
| Page | Existing markup | Problems |
|---|---|---|
| https://atlasgo.io/ (home) | 1 block: SoftwareApplication (name, alternateName, description, image, url, applicationCategory "Database Management", operatingSystem "Cross-platform", offers price "0" USD, publisher Organization "Ariga", sameAs, softwareHelp). No Organization/WebSite entity of its own. | applicationCategory "Database Management" is not in Google's list of supported app types (opened page lists e.g. DeveloperApplication, BusinessApplication). No aggregateRating or review, which Google's SoftwareApplication page says one of them must be present (so no Google app rich result; adding invented ratings would be wrong). The string "Cross-platform" was not found in the visible text of the page (found only in markup). |
| https://atlasgo.io/getting-started (product/docs page) | 2 blocks: BreadcrumbList (1 item, "Getting Started") and the same sitewide SoftwareApplication. | Breadcrumb has one item only and no Home parent; sitewide app block repeated on every page. |
| https://atlasgo.io/pricing | 1 block: the same sitewide SoftwareApplication with offers price "0". | Mismatch to check: the visible pricing page text lists paid amounts ($9/month, $59/month and others appear in the page text), but the only Offer in markup is price 0. The CLI may be free while paid plans exist, but the markup does not reflect the plans shown on this page. |
| https://atlasgo.io/blog/2025/08/25/snowflake-cicd-atlas-vs-schemachange-snowddl (blog post) | 2 blocks: BlogPosting (headline, description, datePublished 2025-08-25, author Person "Dat Dao" with url, image ImageObject, isPartOf Blog, keywords) and sitewide SoftwareApplication. Visible `<time>` is August 25, 2025 and the H1 equals the headline, so those match. | No dateModified; no publisher on the post. Otherwise consistent. |
| https://atlasgo.io/faq (FAQ index) | 2 blocks: Blog and SoftwareApplication. No FAQPage. | No FAQPage on the FAQ section; see Google status below (feature deprecated). No microdata (`itemtype`) on any audited page. |

## 2. Documentation opened for required and recommended properties
- https://schema.org/SoftwareApplication (properties incl. applicationCategory, operatingSystem, softwareHelp, offers, license, downloadUrl), https://schema.org/Organization (sameAs, logo, url, legalName), https://schema.org/TechArticle (headline, author, datePublished, proficiencyLevel, dependencies), https://schema.org/FAQPage (mainEntity), https://schema.org/BreadcrumbList (itemListElement), https://schema.org/Offer. schema.org marks no property as required.
- Google: https://developers.google.com/search/docs/appearance/structured-data/software-app: required `name`, `offers.price` (0 for free apps; add priceCurrency when above 0) and one of `aggregateRating` or `review`; applicationCategory must be a supported type (DeveloperApplication is listed).
- https://developers.google.com/search/docs/appearance/structured-data/article: no required properties; recommended author, datePublished, etc.
- https://developers.google.com/search/docs/appearance/structured-data/breadcrumb: required `itemListElement` ListItems.
- https://developers.google.com/search/docs/appearance/structured-data/organization: recommended properties (address, etc.); no required ones.
- https://developers.google.com/search/docs/appearance/structured-data/sd-policies: "Don't mark up content that is not visible to readers of the page" and no fake reviews.
- FAQ status: the FAQ doc URL redirects to https://developers.google.com/search/updates, which states the FAQ rich result "is no longer shown in Google Search results" (feature no longer appearing from May 7, 2026). FAQPage remains a valid schema.org type, but expect no Google rich result; it is an optional clarity aid only.
- AI features: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide says "Structured data isn't required for generative AI search, and there's no special schema.org markup you need to add", while it still helps eligibility for rich results. So this work is not a citation lever.

## 3. JSON-LD for Lattice (sample; values from the brief only)
**Organization + WebSite (home)**
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://lattice-sample.example/#org",
      "name": "Lattice",
      "url": "https://lattice-sample.example/",
      "sameAs": [
        "https://github.com/lattice-sample/lattice"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://lattice-sample.example/#website",
      "url": "https://lattice-sample.example/",
      "name": "Lattice",
      "publisher": {
        "@id": "https://lattice-sample.example/#org"
      }
    }
  ]
}
```

**SoftwareApplication (product page, with offers)**
```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": "https://lattice-sample.example/#app",
  "name": "Lattice",
  "url": "https://lattice-sample.example/",
  "description": "Lattice is an open-source command line tool that plans a database migration, runs it in a shadow copy, shows lock risk and estimated duration, then applies it with automatic rollback if checks fail.",
  "applicationCategory": "DeveloperApplication",
  "license": "https://www.apache.org/licenses/LICENSE-2.0",
  "sameAs": [
    "https://github.com/lattice-sample/lattice"
  ],
  "offers": [
    {
      "@type": "Offer",
      "name": "Lattice open source core",
      "price": "0",
      "priceCurrency": "USD"
    },
    {
      "@type": "Offer",
      "name": "Lattice Cloud",
      "price": "40",
      "priceCurrency": "USD",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": "40",
        "priceCurrency": "USD",
        "unitText": "seat per month"
      }
    }
  ]
}
```

**TechArticle (blog post /blog/auto-rollback)**
```json
{
  "@context": "https://schema.org",
  "@type": "TechArticle",
  "mainEntityOfPage": "https://lattice-sample.example/blog/auto-rollback",
  "url": "https://lattice-sample.example/blog/auto-rollback",
  "publisher": {
    "@id": "https://lattice-sample.example/#org"
  }
}
```

**FAQPage (publish only if this Q&A is visible on the FAQ page)**
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Which databases does Lattice support?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Lattice supports PostgreSQL and MySQL. SQLite support is in beta."
      }
    }
  ]
}
```

**BreadcrumbList (docs page /docs/shadow-run)**
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Docs",
      "item": "https://lattice-sample.example/docs"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Shadow run",
      "item": "https://lattice-sample.example/docs/shadow-run"
    }
  ]
}
```

Notes: author, dates and headline for the blog post are left out because they are unknown (no page available). Lattice operating systems are not in the brief, so `operatingSystem` is omitted. The repo is expressed through `sameAs` because the schema.org SoftwareApplication page I opened has no `codeRepository` property (that belongs to SoftwareSourceCode); my first draft used it and I removed it. No aggregateRating or review is included: none exists in the brief and none may be invented.

## 4. Field-source table
| Field | Value source |
|---|---|
| name, description | brief: category and "what it does" lines |
| license (Apache-2.0 URL) | brief: "open source core (Apache-2.0)"; the licence URL itself is the standard Apache URL, not opened: not verified |
| sameAs repo URL | brief: github.com/lattice-sample/lattice (fictional) |
| offers (0 USD core; 40 USD per seat per month Cloud) | brief pricing line; visible-price match not run |
| applicationCategory DeveloperApplication | Google software-app page (opened) supported list |
| FAQ Q and A | brief: supported databases line; must be visible on the page before publishing |
| Breadcrumb URLs | sample URL lattice-sample.example/docs/shadow-run seen in answers-log.md |
| Blog URL | answers-log.md: lattice-sample.example/blog/auto-rollback |

## 5. Value vs visible-text check
- Stand-in: compared on atlasgo.io as in section 1 (blog date and headline match; pricing and "Cross-platform" do not).
- Lattice: not run, because pages at lattice-sample.example cannot be opened. Before publishing, confirm the page shows 40 USD per seat per month, the supported databases, and the visible FAQ question.

## 6. Validation checklist
- [x] JSON syntax: all 5 Lattice blocks and all audited Atlas blocks parsed with Python json.loads (run, no errors).
- [ ] schema.org validator (https://validator.schema.org/): not run on a live page (no live Lattice page).
- [ ] Google Rich Results Test (https://search.google.com/test/rich-results): not run.
- [ ] Search Console enhancement reports after launch: not run.
No claim is made that these tools pass.

## 7. Implementation note
Place each block in the page head (or body) as `<script type="application/ld+json">...</script>`, one block per entity or one `@graph`. Home: Organization and WebSite. Product page: SoftwareApplication. Blog posts: TechArticle. FAQ: FAQPage with visible Q&A. Docs pages: BreadcrumbList. Keep the same `@id` across pages for the organisation. Do not promise rich results or citations.
