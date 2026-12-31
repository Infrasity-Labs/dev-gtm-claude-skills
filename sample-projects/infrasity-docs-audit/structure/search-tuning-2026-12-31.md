# Docs search tuning: Infrasity Content Hub docs

Run on: the public docs at https://app.infrasity.com/docs on 2026-12-31 (75 pages saved as Markdown, plus the live site's search endpoint). Written by the docs-search-tuning skill.

## Summary

- No search provider, config, export or tickets were supplied. The test queries are therefore **synthetic**: built from page titles and vocabulary in the docs plus the terms you named (GEO, AEO, AI visibility, citation rate). They are not real reader queries. Replace them with the top 30 real queries as soon as an export exists.
- The live site does have a working search. It answers `GET https://app.infrasity.com/docs/api/search?query=...` with JSON (page, heading and text hits, breadcrumbs, `<mark>` highlighting). I ran 88 queries against it (read-only GET requests, no sign-in, about 0.4 s apart), so the "before" column is **measured**, not guessed. Raw responses: `structure/raw_search_2026-12-31.json` and `structure/raw_search_titles_2026-12-31.json`.
- The response shape matches the default search route of Fumadocs. [INFERENCE] I could not confirm the engine behind it, so the provider is treated as unknown. Config is given as a generic change list plus worked examples in Algolia synonym format and in front matter.

## Findings that matter most

1. **Six pages are missing from the search index.** `/changelog` and all five `/mcp-integrations/*` pages (overview, available-tools, connecting-claude-desktop, faq-and-troubleshooting, security-and-access) never appeared in any result across 88 queries, including their exact titles. All six return HTTP 200 and are listed in `llms.txt` and `sitemap.xml`, so the pages exist; they are not in the search index. Cause is unknown from outside (candidates: the build step that feeds the index skips these sections, or they are excluded by a filter). This single fix is worth more than any synonym.
2. **Page titles are not unique.** 8 pages are titled just "Overview", and "Sources" and "Clusters" are each used twice. Search results show the page title plus breadcrumb, so readers see identical rows. Title changes are listed below.
3. **Vocabulary gaps.** Readers' likely words (quickstart, SOW, LLMO, content decay, release notes, mention rate, rank tracking) do not match the docs' words (Quick Start Guide, statement of work, GEO, freshness and stale, changelog, citation rate, citation rank). The synonym list below covers these.
4. **Matching is loose.** Multi-word queries behave like OR searches (for example "how do I connect Claude" returns 571 hits and the top page is Sources). Ranking among them is weak, so boosts matter more than synonyms for long queries. Stemming and typo tolerance were not tested.

## Diagnosis codes

Change IDs used in the table: C1 = re-index `/changelog` and `/mcp-integrations/*`. G1 to G11 = synonym groups below.

## Test set (43 queries, before measured on 2026-12-31)

"Before" = number of hits returned, then the first three distinct page paths in result order. "After / expected" is **expected, not measured**: no change has been applied. Queries 8, 27, 28 and 29 returned zero results.

| # | Query | Before (measured) | Diagnosis | Change | After (expected) |
|---|---|---|---|---|---|
| 1 | GEO | 90 hits; /getting-started/core-concepts-glossary, /geo-dashboard/aeo-audit/domain-wide-audit, /getting-started/quick-start-guide | Acceptable: glossary first. GEO Dashboard overview is not in the top 3 | Optional: keywords and clearer title on geo-dashboard/overview | geo-dashboard/overview in top 3 [expected] |
| 2 | AEO | 35 hits; /getting-started/core-concepts-glossary, /content-planning/checklist, /geo-dashboard/aeo-audit/domain-wide-audit | Ranking: Checklist ranks above AEO Audit | Boost AEO Audit title; synonym AEO to AEO audit | /geo-dashboard/aeo-audit in top 3 [expected] |
| 3 | AI visibility | 205 hits; /guides/faq, /getting-started/core-concepts-glossary, /geo-dashboard/aeo-audit | Ranking: FAQ first, not the GEO overview (the page opens with 'The AI visibility overview' but its title is only 'Overview') | Retitle geo-dashboard/overview to 'AI visibility overview (GEO Dashboard)' | geo-dashboard/overview first [expected] |
| 4 | citation rate | 189 hits; /dev-intelligence/citation-check, /geo-dashboard/all-prompts, /geo-dashboard/content-map | Ranking: Citation Check (Dev Intelligence) first; the metric is defined in glossary and GEO Overview | Synonym group G1; keywords on glossary and GEO overview; retitle GEO overview | GEO overview or glossary in top 3 [expected] |
| 5 | share of voice | 400 hits; /geo-dashboard/competitors, /geo-dashboard/engines, /geo-dashboard/overview | OK: Competitors first | None | Unchanged |
| 6 | brand mention | 38 hits; /geo-dashboard/reddit-threads, /geo-dashboard/publication-tracker, /geo-dashboard/all-prompts | Wording differs: Reddit Threads and Publication Tracker first; the definition of a counted mention is in changelog, which is not indexed | Fix changelog indexing (C1); synonym group G1 | Overview, Prompt Detail near top [expected] |
| 7 | AI Overview | 266 hits; /geo-dashboard/publication-tracker, /geo-dashboard/distribution, /geo-dashboard/aeo-audit | OK for the feature (Publication Tracker first). Ambiguous with 'AI visibility overview' | Synonym G6 (AI Overviews = Google AI Overview), keep distinct from G1 | Unchanged |
| 8 | LLMO | 0 hits; no results | No result: term not used in the docs | Synonym LLMO to GEO (G1); no page needs new text | Glossary or GEO page returned [expected] |
| 9 | generative engine optimization | 138 hits; /getting-started/core-concepts-glossary, /geo-dashboard/engines, /geo-dashboard/filters-and-date-ranges | Wording: glossary first (correct) but then Engines and Filters, not GEO overview | Synonym G1; description on GEO overview | Glossary then GEO overview [expected] |
| 10 | visibility score | 87 hits; /getting-started/onboarding, /geo-dashboard/aeo-audit/domain-wide-audit, /guides/faq | Wording: docs have no 'visibility score'; closest are citation rate and AEO audit score. Top hit is Onboarding | Synonym visibility score to citation rate and AEO audit score is a judgment call: add as a suggestion, owner confirms | GEO overview or AEO audit in top 3 [expected] |
| 11 | mention rate | 117 hits; /geo-dashboard/reddit-threads, /geo-dashboard/publication-tracker, /geo-dashboard/prompt-detail | Wording differs: citation rate is the metric name | Synonym G1 | Citation-rate pages in top 3 [expected] |
| 12 | competitor tracking | 104 hits; /geo-dashboard/citation-domains, /geo-dashboard/competitors, /getting-started/core-concepts-glossary | Acceptable: Sources, Competitors, glossary all relevant | Title fix for the duplicate 'Sources' title (see title table) | Unchanged |
| 13 | rank tracking | 130 hits; /content-planning/sprints/analytics, /geo-dashboard/all-prompts, /geo-dashboard/prompt-detail | Wording: docs say citation rank and Avg Position; first hit is sprint Analytics | Synonym G2 (rank tracking, citation rank, avg position) | All Prompts or Prompt Detail first [expected] |
| 14 | content decay | 223 hits; /geo-dashboard/content-map, /content-planning/chat, /guides/when-the-docs-dont-have-the-answer | Wording: docs say freshness, stale, aging; top hit is Content Map | Synonym G3 (content decay, stale, freshness) | Freshness first [expected] |
| 15 | quickstart | 7 hits; /geo-dashboard/aeo-audit/docs-audit, /getting-started | Wording: docs say 'Quick Start Guide' (two words); one-word query misses it | Synonym quickstart, quick start, getting started; keywords front matter | Quick Start Guide first [expected] |
| 16 | getting started | 27 hits; /content-planning/sprints, /documentation-updates, /content-planning/scope | Ranking: lands on Sprints, Documentation updates, Scope; Quick Start and Onboarding absent from top 3 | Boost getting-started pages; keywords 'getting started' on quick-start-guide and getting-started overview | getting-started/* in top 3 [expected] |
| 17 | MCP server | 33 hits; /guides/faq, /getting-started/core-concepts-glossary, /settings | Not indexed: all 5 mcp-integrations pages are missing from the index | C1 first (index the MCP section); then boost mcp-integrations/overview | mcp-integrations/overview first [expected after reindex] |
| 18 | MCP tools | 24 hits; /guides/faq, /getting-started/core-concepts-glossary, /settings | Not indexed: available-tools page missing from the index | C1; keywords on available-tools: tools, MCP tools, list of tools | mcp-integrations/available-tools first [expected after reindex] |
| 19 | OAuth | 7 hits; /settings, /integrations/connect-ga4, /integrations/connect-google-search-console | Not indexed: Security & Access and Connecting Claude Desktop missing | C1 | mcp-integrations/security-and-access in top 3 [expected after reindex] |
| 20 | revoke access | 38 hits; /geo-dashboard/aeo-audit/docs-audit, /integrations/connect-google-search-console, /dev-intelligence/install-keys | Not indexed: the 'How do I revoke access?' answer is in the unindexed MCP FAQ | C1; keep the question as the heading | mcp-integrations/faq-and-troubleshooting in top 3 [expected after reindex] |
| 21 | search console | 154 hits; /guides/when-the-docs-dont-have-the-answer, /performance-reporting/referrals, /settings | Ranking: connect page ranks 6th page; top is docs-gap guide | Boost Integrations pages; synonym G7 (GSC, search console) | integrations/connect-google-search-console first [expected] |
| 22 | google analytics | 138 hits; /settings, /content-planning/sprints/analytics, /content-planning/sprints | Ranking: Settings first; connect-ga4 not in top 3 | Synonym G7 (GA4, Google Analytics); retitle 'Connect GA4' to 'Connect GA4 (Google Analytics)' | integrations/connect-ga4 first [expected] |
| 23 | changelog | 8 hits; /documentation-updates, /geo-dashboard/aeo-audit/docs-audit, /geo-dashboard/aeo-audit/single-page-audit | Not indexed: /changelog missing; Documentation updates wins | C1; synonym G8 (changelog, release notes, what's new) | changelog first [expected after reindex] |
| 24 | release notes | 26 hits; /geo-dashboard/filters-and-date-ranges, /guides/when-the-docs-dont-have-the-answer, /content-planning/sprints | Not indexed and wording differs: site says changelog | C1; G8 | changelog first [expected after reindex] |
| 25 | Docs compare | 144 hits; /guides/when-the-docs-dont-have-the-answer, /geo-dashboard/competitors, /geo-dashboard/all-prompts | Not indexed: feature is described in the changelog only, so only unrelated pages match | C1; consider a feature page (content gap, not a search fix) | changelog entry in results [expected after reindex] |
| 26 | statement of work | 439 hits; /guides, /geo-dashboard/all-prompts, /dev-intelligence/agent-benchmark | Wording: only content-planning/scope mentions it; top hits unrelated (Guides, All Prompts) | Description and keywords on content-planning/scope: SOW, statement of work, contracted, delivered, quota; synonym G9 | content-planning/scope first [expected] |
| 27 | SOW | 0 hits; no results | No result: abbreviation not used in docs | G9 | content-planning/scope first [expected] |
| 28 | sentiment | 0 hits; no results | No matching page: 0 mentions of sentiment in docs | No search fix. Log as content-gap candidate if it shows in real logs | Still zero results; correct |
| 29 | backlinks | 0 hits; no results | No matching page: 0 mentions of backlink in docs | No search fix. Log as gap candidate | Still zero results; correct |
| 30 | delete account | 114 hits; /content-planning/sprints/reddit, /geo-dashboard/clusters/cluster-detail-view, /geo-dashboard/clusters/managing-prompts | No matching page; results are unrelated deletion text (Reddit, Clusters). Docs describe no account deletion | Do not add synonyms. Give a 'no results' state that links to the docs-gap route | Unchanged |
| 31 | team members invite | 31 hits; /settings, /guides/when-the-docs-dont-have-the-answer, / | Page exists but is a placeholder: Settings says Team buttons do nothing. Top hit Settings is correct | None for search; content owner to confirm status | Unchanged |
| 32 | pricing | 16 hits; /settings, /geo-dashboard/overview, /performance-reporting/marketing-mis-report | Not in the docs (product brief lists pricing as not provided). Top hits unrelated | No synonyms. Empty state linking out | Unchanged |
| 33 | Site can't be reached | 362 hits; /content-planning/scope, /dev-intelligence/agent-benchmark, /dev-intelligence/overview | Error string not indexed in useful form: the exact phrase lives in the unindexed MCP FAQ heading | C1; keep headings as exact error text | mcp-integrations/faq-and-troubleshooting first [expected after reindex] |
| 34 | 403 | 2 hits; /content-planning/sprints/meta-checks | OK: Meta Checks first and only page. Error codes are matched | None | Unchanged |
| 35 | scan health | 140 hits; /geo-dashboard/filters-and-date-ranges, /geo-dashboard/overview, /getting-started/core-concepts-glossary | OK: Filters & Date Ranges, Overview, glossary | None | Unchanged |
| 36 | margin of error | 401 hits; /getting-started/core-concepts-glossary, /geo-dashboard/clusters/cluster-detail-view, /geo-dashboard/overview | OK: glossary first. n=401 shows broad OR matching of two common words | Ranking: exact phrase boost | Unchanged |
| 37 | topic cluster | 334 hits; /performance-reporting/sources, /content-planning/sprints/clusters, /geo-dashboard/filters-and-date-ranges | Ranking: Sources page first; clusters pages in 2nd and 3rd | Synonym G4 (topic cluster, cluster, theme); retitle duplicate 'Clusters' pages | geo-dashboard/clusters first [expected] |
| 38 | llms.txt | 20 hits; /geo-dashboard/aeo-audit/docs-audit, /guides/when-the-docs-dont-have-the-answer, /geo-dashboard/aeo-audit/single-page-audit | OK (n=20). Docs Audit first, which covers it; no page explains the docs site's own llms.txt | None for search | Unchanged |
| 39 | schema markup | 10 hits; /geo-dashboard/aeo-audit/domain-wide-audit, /geo-dashboard/aeo-audit/single-page-audit, /content-planning/sprints/analytics | OK-ish: AEO audits; term in docs is 'structured data' and 'JSON-LD' | Synonym G10 (schema markup, structured data, JSON-LD) | Same pages [expected] |
| 40 | marketing report | 106 hits; /performance-reporting/reports, /settings, /performance-reporting/marketing-mis-report | OK: Reports, Settings, Marketing MIS. MIS abbreviation is unexplained | Synonym G11 (MIS, marketing report); retitle 'Marketing MIS' to 'Marketing MIS report' | Marketing MIS first [expected] |
| 41 | export CSV | 39 hits; /geo-dashboard/all-prompts, /geo-dashboard/overview, /geo-dashboard/aeo-audit/docs-audit | Ranking: All Prompts, Overview, Docs Audit; 'Export CSV' appears on 8+ pages so this is inherently broad | No change; accept | Unchanged |
| 42 | Slack alerts | 39 hits; /content-planning/sprints, /geo-dashboard/competitors, /settings/notifications | Ranking: Sprints and Competitors before Notifications & Alerts | Boost Settings/Notifications title and keywords Slack, alerts, notifications | settings/notifications first [expected] |
| 43 | connect GA4 | 121 hits; /integrations/connect-ga4, /guides/set-up-your-workspace, /integrations/connect-blog-cms | OK (control): connect-ga4 first | None | Unchanged |

Query provenance: all 43 are synthetic (docs vocabulary and the terms in the request). There are no top-volume, zero-result or ticket queries because none were provided; "before: not recorded" applies to all ticket phrases.

## Synonym list

Rules: one-way or two-way as stated, and never merge distinct concepts. Where two terms are near but not the same, they are kept apart on purpose.

| ID | Group | Direction | Note |
|---|---|---|---|
| G1 | GEO, generative engine optimization, LLMO, AI search optimization, AI visibility | two-way | The docs use GEO and "AI visibility" together (glossary heading "AI visibility (GEO)"). LLMO and "AI search optimization" never appear in the docs; add them as one-way inputs to GEO. |
| G1b | AEO, answer engine optimization | two-way, but **not** merged with G1 | The docs define AEO separately: the AEO Audit scores content readiness. Searching AEO should reach the audit first. |
| G1c | citation rate, mention rate, citation share | one-way into citation rate | Do not map to "share of voice": that is share of all citations in a cluster, a different metric. |
| G2 | citation rank, rank tracking, ranking, avg position | one-way into citation rank | Glossary: Citation rank is the position among cited sources. |
| G3 | stale, aging, content decay, outdated content, freshness | one-way into freshness | The Fresh/Aging/Stale pills are the feature. |
| G4 | topic cluster, cluster, theme | one-way into cluster | Two cluster types exist (GEO prompt clusters and sprint topic clusters); the title fix keeps them apart. |
| G5 | quickstart, quick start, getting started, first steps, tutorial | two-way | Maps to Quick Start Guide and getting-started pages. |
| G6 | AI Overview, AI Overviews, Google AI Overview | two-way | **Not** merged with "AI visibility overview". |
| G7 | GSC, Google Search Console, search console; GA4, Google Analytics 4, Google Analytics | two-way inside each; the two products are never merged | |
| G8 | changelog, release notes, what's new, updates | one-way into changelog | Keep "documentation updates" separate: it lists docs changes, not product releases (the page says so). |
| G9 | SOW, statement of work, contracted quota, delivered | one-way into scope | Scope compares contracted and delivered counts. |
| G10 | schema markup, structured data, JSON-LD | two-way | All three appear in the docs. |
| G11 | MIS, marketing MIS, marketing report, monthly report | one-way into Marketing MIS | Do not merge with generic "Reports" (a template gallery). |
| G12 | MCP, Model Context Protocol, MCP server, Claude connector | two-way | MCP appears 135 times in 13 files. |
| G13 | sources (blog), blog sources, CMS source | one-way into performance-reporting/sources | Distinct from GEO "Sources" (citation domains); see title fix. |
| G14 | agent traffic, AI agent traffic, bot traffic, AI crawler visit | one-way into agent analytics | Referrals page also counts AI crawler visits; keep both reachable. |

Deliberately **not** added: sentiment, backlinks, pricing, delete account. They have no matching page (0 hits in the docs for sentiment and backlink). A synonym would send readers to a wrong page. "Dry run" and "plan" (the example in the skill) do not apply: the docs have no dry-run concept.

Worked example, Algolia synonym format (adapt for Typesense, Pagefind or Orama equivalents):

```json
[
  {"objectID": "g1", "type": "synonym", "synonyms": ["GEO", "generative engine optimization", "AI visibility"]},
  {"objectID": "g1-llmo", "type": "oneWaySynonym", "input": "LLMO", "synonyms": ["GEO", "generative engine optimization"]},
  {"objectID": "g1b", "type": "synonym", "synonyms": ["AEO", "answer engine optimization"]},
  {"objectID": "g1c", "type": "oneWaySynonym", "input": "mention rate", "synonyms": ["citation rate"]},
  {"objectID": "g3", "type": "oneWaySynonym", "input": "content decay", "synonyms": ["freshness", "stale"]},
  {"objectID": "g5", "type": "synonym", "synonyms": ["quickstart", "quick start", "getting started"]},
  {"objectID": "g8", "type": "oneWaySynonym", "input": "release notes", "synonyms": ["changelog"]},
  {"objectID": "g9", "type": "oneWaySynonym", "input": "SOW", "synonyms": ["statement of work", "scope"]},
  {"objectID": "g11", "type": "oneWaySynonym", "input": "MIS", "synonyms": ["marketing MIS"]}
]
```

## Title and front matter changes

Evidence: the saved Markdown front matter of all 75 pages holds only `title` and `url`. No `description` or `keywords` field is exported for any page. [NOT VERIFIED] whether the live site stores descriptions that the export drops; check the source files.

Title fixes (proposed titles; breadcrumb stays as is):

| Page (path) | Current title | Proposed title | Why |
|---|---|---|---|
| /geo-dashboard/overview | Overview | AI visibility overview (GEO Dashboard) | One of 8 identical "Overview" titles; this page holds citation rate, biggest content gap and Do these next |
| /dev-intelligence/overview | Overview | Dev Intelligence overview | duplicate title |
| /mcp-integrations/overview | Overview | MCP overview: connect Claude to Content Hub | duplicate title |
| /content-planning | Overview | Content Planning overview | duplicate title |
| /getting-started | Overview | Getting Started overview | duplicate title; helps "getting started" |
| /guides | Overview | Guides overview | duplicate title |
| /integrations | Overview | Integrations overview | duplicate title |
| /performance-reporting | Overview | Performance and Reporting overview | duplicate title |
| /geo-dashboard/citation-domains | Sources | Sources: cited domains (GEO) | collides with the blog Sources page |
| /performance-reporting/sources | Sources | Blog Sources (import blog posts) | the page is headed "Blog Sources" in the app |
| /geo-dashboard/clusters | Clusters | GEO Clusters (prompt groups) | collides with sprint Clusters |
| /content-planning/sprints/clusters | Clusters | Sprint Clusters (topic groups) | collides with GEO Clusters |
| /content-planning/sprints/analytics | Analytics | Sprint Analytics | generic title |
| /integrations/connect-ga4 | Connect GA4 | Connect GA4 (Google Analytics) | synonym in title |
| /performance-reporting/marketing-mis-report | Marketing MIS | Marketing MIS report | add the noun readers type |
| /getting-started/quick-start-guide | Quick Start Guide | Quickstart: Quick Start Guide | one-word variant |
| /geo-dashboard/aeo-audit | AEO Audit (nav label) | AEO Audit (GEO Audit) | the page calls itself "GEO Audit (documented here as AEO Audit)" |
| /performance-reporting/content-freshness-audit-report | Freshness Audit | Content Freshness Audit | the page uses the longer name in its body |

Description and keywords to add (each description 1 sentence, under about 160 characters, led by the reader's wording; keywords are extra tokens the body does not already hold). Page paths, then keywords:

| Page | Keywords to add |
|---|---|
| /getting-started/quick-start-guide | quickstart, getting started, first steps |
| /getting-started/core-concepts-glossary | glossary, terms, definitions, LLMO, GEO, AEO |
| /geo-dashboard/overview | AI visibility, citation rate, GEO, mention rate, visibility score, biggest content gap |
| /content-planning/scope | SOW, statement of work, contracted, delivered, quota |
| /content-planning/freshness | content decay, stale content, outdated content, aging |
| /settings/notifications | Slack alerts, notifications, alerts |
| /mcp-integrations/available-tools | MCP tools, tool list, Claude tools |
| /mcp-integrations/security-and-access | OAuth, permissions, revoke access, security |
| /mcp-integrations/faq-and-troubleshooting | site can't be reached, disabled, reconnect, revoke access |
| /changelog | release notes, what's new, Docs compare, updates |
| /geo-dashboard/aeo-audit/* | schema markup, structured data, JSON-LD, llms.txt, robots.txt |
| /dev-intelligence/agent-analytics | agent traffic, AI crawler visits, bot traffic |

Descriptions: no page has a stored description to rewrite, so write a new one per page from its first paragraph. I did not draft 75 descriptions; the pages above come first because they carry the failing queries.

## Ranking config (generic, name the fields in your provider)

| Rule | Change | Evidence |
|---|---|---|
| Index completeness | Add `/changelog` and `/mcp-integrations/*` to the index; run a count check that index URLs equal sitemap URLs (75) | 69 of 75 pages seen |
| Title weight | Rank title matches above heading matches above body text (Algolia `searchableAttributes` order: `title`, `keywords`, `headings`, `content`) | multi-word queries return top hits from body text |
| Keywords | Add a `keywords` attribute, ranked just under title | no keywords field today |
| Boost | Boost getting-started pages and the reference pages for GEO, Integrations and MCP tools (custom ranking: a `weight` of 2 for the Getting Started section) | "quickstart" and "getting started" miss the Quick Start Guide |
| Demote | Demote `/changelog` and `/documentation-updates` for non-changelog queries (weight 0), but keep them findable for G8 terms | "changelog" returns Documentation updates first |
| Exact strings | Index headings and quoted UI strings as exact phrases (for example "Site can't be reached", "Something went wrong", "403") and rank an exact phrase above partial matches | OR-like matching on long queries |
| Versions | No versioned docs observed, so no old-version rule is needed | 75 pages, one version |
| Empty state | On zero results, show the docs-gap route, which the docs describe at `/guides/when-the-docs-dont-have-the-answer` | LLMO, SOW, sentiment, backlinks return 0 |

## Monitoring routine

- Weekly: export the zero-result queries and the top 30 queries by volume with clicks; re-run the test set from the table below against `/docs/api/search` and compare the top 3.
- Weekly check: indexed URL count equals sitemap URL count (75 on 2026-12-31).
- Monthly threshold review: any query with 3 or more zero-result searches in 30 days becomes a synonym, title change or docs-gap item. Any query with a click-through rate under 20 percent on its top result gets a diagnosis. These thresholds are starting points, not tested values.
- After each docs release (see the changelog), re-run the 43 queries and note moved results.

Re-run script: the loop in `structure/q.py` queries the endpoint and saves JSON; extend its list with real queries.

## Verification status

- Measured: before results for all 43 table queries (plus 45 other queries) on 2026-12-31 against the live endpoint; the absence of 6 pages from results; the duplicate title counts (computed from the files).
- Expected, not measured: every "after" cell. No config could be applied, so no after test ran. Test procedure: apply changes, re-index, re-run `structure/q.py`, check each expected result.
- Not verified: which search engine runs behind the endpoint; why the 6 pages are missing; whether descriptions exist outside the export; stemming and typo handling; the effect of synonyms on ranking.
- Not available: search export, click data, tickets, zero-result log. A 30-day export with columns query, searches, clicks, zero_results, and the provider config file, would replace the synthetic queries.
