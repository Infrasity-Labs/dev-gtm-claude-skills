# Search logs report: Infrasity Content Hub docs

Run on the public docs at https://app.infrasity.com/docs on 2026-12-31 (75 Markdown pages in docs/, 332 level-2 headings).

## 1. Status: no search export, so no query findings

No search export was provided. This report therefore contains no query counts, no click-through rates, no zero-result rates, no clusters with totals and no ranked Top 10 by searches. The skill's Done-when checks that need an export (counts match the file, zero-result actions, cluster totals, ranking by searches) are not met and are marked pending. Nothing below is a claim about what people actually search for.

What this report does contain: (a) what to export, (b) what the docs alone can say about findability, (c) a probe list checked against the docs, (d) a ready checker script for the day an export exists.

## 2. What I need

| Item | Detail |
|---|---|
| Search export | 30 to 90 days. Columns: query, searches, clicks, zero_results (a flag or a count). Source: whichever search tool the docs site uses (Algolia/DocSearch, Mintlify, Docusaurus, plain logs). The search provider is not known from the public site. |
| Optional | Google Search Console queries for app.infrasity.com/docs (these are web searches, not site search; keep them in a separate file) |
| Period and total sessions | Needed for rates. Without sessions, only counts are reported |
| Competitor list | Not provided. Needed for the competitor list (step 4). Pass names via the COMPETITORS variable |
| Privacy | The script masks emails and 6+ digit IDs in queries. Mask them at export too |

Template: docs-audit/search-export-template.csv

## 3. What the docs alone say (computed from the files)

Findings that are about naming and structure, each verified in docs/.

| # | Observation | Evidence | Likely search effect [INFERENCE] | Proposed action |
|---|---|---|---|---|
| 1 | 8 pages share the title "Overview" | content-planning, dev-intelligence/overview, geo-dashboard/overview, getting-started, guides, integrations, mcp-integrations/overview, performance-reporting | Results lists show eight identical titles; a query like "overview" or "mcp overview" cannot be told apart | Rename titles to "Content Planning overview", "MCP overview" etc. or set a search-result breadcrumb |
| 2 | Two pages titled "Sources" | /geo-dashboard/citation-domains (AI citation sources) and /performance-reporting/sources (blog/CMS sources) | Ambiguous query "sources" | Rename: "Citation Sources (GEO)" and "Content Sources (reporting)" |
| 3 | Two pages titled "Clusters" | /geo-dashboard/clusters and /content-planning/sprints/clusters | Ambiguous query "clusters" | Rename with the area: "GEO Clusters" and "Sprint Clusters" |
| 4 | Old name kept only in the URL | The Sources page (slug citation-domains) says it "replaces the old Citation Domains page" | Users with the old term "citation domains" may rank the page low, since the title is "Sources" | Add "Citation Domains" as a search synonym or keyword; keep the redirect from any older URL if one existed (not verifiable from the files) |
| 5 | Numeric error code 429 appears only for the docs-gap report | when-the-docs-dont-have-the-answer lists 429 as "Too many reports from this address". The MCP rate limit is on security-and-access under "Rate limits" (120 per minute, 2,000 per hour) and does not mention 429 | A search for "429" lands on the gap-report page, not the MCP limit | Add "429", "too many requests" and "throttling" to the Rate limits section of security-and-access |
| 6 | No error-code page | No pages for 401, 403 (only one mention on meta-checks), billing, or a general troubleshooting index. MCP troubleshooting is a FAQ with question-style headings | Error and exact-string queries likely fail or land on partial matches | Wait for the export before writing; then decide on one "Errors and troubleshooting" page |
| 7 | Topics the docs never mention | Zero matches in docs/ for: billing, 401, Cursor, Semrush, Profound, WordPress, delete account. Pricing appears only as an intent filter and an audit checklist item, not as plan pricing. No CLI, REST API or SDK pages (product-brief.md says none exist) | Queries for these terms will return nothing relevant. Whether anyone searches for them is unknown | If the export shows them: add a "What Content Hub does not have" or pricing link page, a "Connect other MCP clients" page (today only a heading "Using a different client" in connecting-claude-desktop), integration pages |
| 8 | Product words used as headings but not as titles | "Freshness", "Scope", "Chat", "Calendar" are good short titles; "Marketing MIS", "AEO", "GEO", "Listicles" are jargon. glossary page exists (Core Concepts & Glossary) | New users may search plain words ("blog report", "AI visibility") that appear only in body text | Add synonyms from the export: e.g. Marketing MIS to "monthly traffic report" |
| 9 | Change history ranks as a match for almost any term | changelog.md (126 headings) and documentation-updates mention most feature words | Without boosting, search may return the changelog first | Lower the changelog's search weight; confirm in the export |

Limits: I cannot see the site's search behaviour. Rows 4 to 9 are about what the files contain; the effect on search is an inference.

## 4. Probe check (hypothetical queries, not real searches)

docs-audit/probe-queries.txt holds 44 candidate queries written from docs vocabulary and common developer phrasing. They are not real searches and carry no counts. The checker found these landing statuses (title match, heading match, body only, partial, none) with the changelog ranked last:

| Status | Count | Examples |
|---|---|---|
| TITLE | 13 | connect claude desktop, ga4, freshness, listicles, content gap, agent analytics |
| HEADING | 4 | rate limit (security-and-access), share of voice (competitors), citation rate |
| BODY only | 16 | pricing, api key, sdk, webhook, 429, chatgpt, llms.txt, delete account |
| PARTIAL | 4 | cancel subscription, 403 forbidden, cursor mcp, data retention |
| NONE | 7 | billing, cli, 401 unauthorized, wordpress, sso, semrush, profound |

Run the script to reproduce the table row by row: `python3 docs-audit/search-query-check.py --probe docs-audit/probe-queries.txt`. The status is a keyword match on page title, headings and body, not the site's own search, so treat it as a first-pass guide. The slug-only title match for "citation domains" is itself a finding (row 4 above). Notable: BODY-only for "api key" lands on agent-benchmark while the real answer is in dev-intelligence/install-keys (heading "API keys"), so the checker's best page can be wrong; check by hand when a status is BODY or PARTIAL.

## 5. Prepared for when the export arrives

1. Save the export as CSV with header `query,searches,clicks,zero_results` (extra columns ignored; sessions optional).
2. Run `python3 docs-audit/search-query-check.py export.csv` (add `COMPETITORS="name1,name2"` to list competitor queries).
3. The script lower-cases, trims, stems plural variants, merges, and prints per query: variants merged, searches, CTR, zero-result rate, landing status and page. Missing columns print n/a, never a made-up number.
4. Apply the skill steps by hand to the output:
   - Clusters: install, config, error codes, integrations (GSC, GA4, blog/CMS, MCP clients), concepts (GEO, AEO, clusters, sprints), pricing or cloud, comparisons.
   - Lists: zero-result; over 100 searches and under 40 percent CTR; competitor names; error codes and exact strings.
   - Action per entry: write page, rename title or add synonyms, add redirect, add search keyword, ignore, each with a one-line reason.
   - Top 10 actions ranked by searches affected; name the dominant cluster.
   - List every ignored long-tail query with the reason.
5. Replace section 1 of this file with the data summary (rows, period, caveats).

Method notes on merges: no export, so no variants found, nothing merged. The script's stemming only removes trailing "ing", "es", "s" (words longer than 4 letters); spelling variants must be merged by hand and listed in the merge column.

## 6. Not verified

- The site's search provider, ranking rules and synonyms (not visible from the public docs).
- Whether older URLs for renamed pages redirect.
- Any behaviour of the live search box; I did not open the live site for this run and used only the saved Markdown.
