# Example run: Internal Links

A recorded run of `/ai-search-internal-links` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Fix internal linking for our docs. Our answer pages (how-to guides, e.g. 'roll back a failed migration') are not linked from anywhere useful. Give me a concrete list of links to add. I can edit page content and the guides index template.

## The result

# Internal links audit, 2026-12-29

Labels: this run is on the **stand-in site https://atlasgo.io (real, not the client)**. Lattice pages do not exist to open, so nothing here describes Lattice. The method and edit format are what the client would receive.

## 1. Scope of the sample
- Sitemap: https://atlasgo.io/sitemap.xml (opened, HTTP 200, 729 absolute URLs, no lastmod).
- Cap rule: 729 > 150, so a sample of **150 URLs** was crawled (all returned HTTP 200): 4 hubs (/, /guides, /docs, /blog), all 52 pages under /guides/postgres, /guides/testing and /guides/deploying, and 94 other non-blog sitemap URLs taken at every 5th position (mix of guides, changelog, faq, cloud, hcl, and top-level pages). Blog posts were excluded from the sample.
- Links were extracted from raw HTML; relative links resolved, fragments dropped, trailing slash normalised. In-content = inside the `<article>` element. Global = anywhere on the page (sidebar, navigation, footer included).
- Counts are inbound links from other pages **in the 150-page sample only**. Pages outside the sample may link to these pages; the sitemap alone was not used to call anything an orphan (the sitemap lists these pages, but listing is not linking).
- Priority-page assumption: no intent tiers exist in the sample files, so "highest priority" = how-to guides in the Deploying and PostgreSQL sections. Editing rights stated by the user: page content and the guides index template.

## 2. Inbound count table
| Page | In-content inbound (sample) | Global inbound (sample, incl. sidebar) | Status |
|---|---|---|---|
| https://atlasgo.io/guides/postgres/rds-extensions | 0 | 25 | orphan (navigation-only) |
| https://atlasgo.io/guides/deploying/helm | 0 | 39 | orphan (navigation-only); page is marked deprecated |
| https://atlasgo.io/guides/deploying/k8s-init-container | 0 | 1 | orphan; page says "no longer recommended" |
| https://atlasgo.io/guides/deploying/aws-ecs-fargate | 1 (/guides) | 11 | weak |
| https://atlasgo.io/guides/deploying/fly-io | 1 (/guides) | 11 | weak |
| https://atlasgo.io/guides/deploying/on-premise | 1 (/guides) | 11 | weak |
| https://atlasgo.io/guides/deploying/remote-directories | 1 (/guides) | 11 | weak |
| https://atlasgo.io/guides/postgres/pgtap-with-atlas | 1 (/databases) | 26 | weak |
| https://atlasgo.io/guides/postgres/supabase | 2 (/databases, /guides/postgres/automatic-migrations) | 26 | weak (2) |

Across all 52 pages in /guides/postgres, /guides/testing and /guides/deploying (in-content inbound within the sample): 3 pages with 0, 13 with 1, 17 with 2, 19 with 3 or more.

Observations: the orphans and weak pages are mostly reached only from index listing pages (/guides, /databases) and the sidebar. The Helm page and the init-container page both say they are deprecated and both link to https://atlasgo.io/integrations/kubernetes (HTTP 200) for the replacement; they are deliberately absent from the /guides listing.

## 3. Orphans: decision per page
- rds-extensions (live page, title "AWS RDS Extensions in the Atlas Dev Database"): proposed links E4, E5, E6 below.
- helm (deprecation notice: "This method of running schema migrations is deprecated an no longer recommended. Please use the Kubernetes Operator"): **no link proposed**, reason: deprecated. Action: keep the existing link to /integrations/kubernetes; consider noindex or a redirect to that page (owner decision). 
- k8s-init-container ("This method of running schema migrations is no longer recommended"): same; no link proposed. Action as above.

## 4. Edit list (6 edits; every source sentence was found in an opened page)
| # | Source URL | Location sentence | Anchor | Destination | Reason |
|---|---|---|---|---|---|
| E1 | https://atlasgo.io/guides/deploying/image | "To integrate schema migrations into pipelines that deploy to container management systems (such as Kubernetes, AWS ECS, Google Cloud Run, etc.) it is recommended to create a dedicated container image per version..." | run schema migrations on AWS ECS and Fargate | https://atlasgo.io/guides/deploying/aws-ecs-fargate | Names ECS; the destination is the step-by-step ECS guide; weak page. |
| E2 | https://atlasgo.io/guides/postgres/versioned-migrations | "...the migration directory is pushed to the Atlas Registry after merge." | push the migration directory to the Atlas Registry | https://atlasgo.io/guides/deploying/remote-directories | Destination is "Working with Atlas Registry"; weak page. |
| E3 | https://atlasgo.io/guides/deploying/k8s-cloud-versioned | "This guide will walk you through deploying versioned migrations in Kubernetes from Atlas Schema Registry." | how to work with the Atlas Registry | https://atlasgo.io/guides/deploying/remote-directories | Second, differently worded link to the same weak page from a deploy guide. |
| E4 | https://atlasgo.io/concepts/dev-database | "Sometimes, you might want to use a running database as a dev-database, like AWS RDS or another managed service, but still need to set up a baseline state that your schema or migrations depend on." | using AWS RDS extensions in the dev database | https://atlasgo.io/guides/postgres/rds-extensions | Same topic (RDS and dev database); orphan. |
| E5 | https://atlasgo.io/guides/deploying/rds-iam-migration-role | "This guide shows how to use Atlas and Terraform to manage both roles and application schema on AWS RDS PostgreSQL." | related: RDS extensions that stock Postgres cannot create | https://atlasgo.io/guides/postgres/rds-extensions | Shared RDS PostgreSQL audience; medium confidence (topic is adjacent, not identical). |
| E6 | https://atlasgo.io/databases | In the PostgreSQL list, after the entry "Schema Tests with Template Databases: Run every schema test group on a fresh clone of the dev database" | AWS RDS extensions in the dev database | https://atlasgo.io/guides/postgres/rds-extensions | Hub listing; the page currently has no RDS-extensions entry (checked for the URL in the page source). |

Anchors differ per edit and describe the destination. No anchor repeats across sources.

No natural source sentences were found in the 150-page sample for fly-io, on-premise (searched "offline license", "on-prem", "self-hosted": only a self-hosted runners sentence about a different topic) or pgtap-with-atlas (searched "pgTAP": no other page mentions it). No links were guessed for them; see the template fix.

## 5. Template and hub fixes (user can edit the guides index template)
1. Add a "Related guides" block at the end of each guide, rendered from the same section, so that weak pages (1 in-content link) gain 3 or more sibling links without writing each by hand.
2. /databases: add the rds-extensions entry (E6).
3. Keep the deprecated Helm and init-container pages out of /guides (as today); optionally add noindex.
4. Re-check /guides: it already lists aws-ecs-fargate, fly-io, on-premise and remote-directories, which is why each has exactly 1 in-content link.

## 6. Recheck plan
- After deploying, re-run the same 150-URL crawl and confirm rds-extensions has 3 or more in-content inbound links and remote-directories 3 or more.
- Open every changed page and confirm the anchor sits in the quoted sentence and the destination returns 200.
- Re-sample monthly, since new guides add orphans; expand to the pages outside this sample (blog, other sections) before declaring any page orphaned site-wide.

## Pages opened
Sitemap, 150 sample pages (all HTTP 200), plus https://atlasgo.io/integrations/kubernetes and the destination pages above (HTTP 200).
