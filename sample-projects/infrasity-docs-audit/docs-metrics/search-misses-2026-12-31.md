# Search misses: baseline setup, 2026-12-31

Run on: the public Infrasity Content Hub docs (https://app.infrasity.com/docs, 75 Markdown pages saved in docs/) on 2026-12-31.
Request: one period of nothing, no search data. Set the report up so it works from the first export, and say what can be predicted from the docs vocabulary.

## Status: BASELINE SETUP, NO DATA

- Search logs: none provided. The docs search provider, analytics and feedback widget are not known (docs-site.md).
- Previous period: none. No previous miss list, no record of fixes.
- Therefore every metric below is "n/a, no data". No miss rate, no-click rate, trend or resolved list is stated, and none is invented. Once the first export is loaded this file becomes the baseline: every miss is labelled "baseline" and gets a planned fix with status "not shipped".
- The predictions in section 6 come from reading the docs, not from user behaviour. They are hypotheses to test against the first export, not misses.

## 1. Metric definitions

| Metric | Definition | Formula |
| --- | --- | --- |
| Miss rate | Share of searches that returned zero results | zero-result searches / total searches |
| No-click rate | Share of searches where the user clicked nothing | searches with no click / total searches |
| Top 20 miss queries | Normalised queries ranked by number of zero-result searches (tie-break: no-click count, then alphabetical) | count per normalised query |
| Repeat-miss rate (extra, optional) | Share of zero-result searches made by queries that also missed last period | recurring-miss searches / zero-result searches |

Both rates use total searches in the same period, after the same filters, as the denominator.

A "no-click miss" (results shown, nothing clicked) is a weaker signal than a zero-result miss. Keep the two lists separate: the zero-result list is mostly content or wording gaps, the no-click list is often ranking, snippet or title problems.

## 2. Normalisation method (fixed; never change between periods)

Apply in this order to the raw query string:
1. Trim, collapse runs of whitespace to one space.
2. Lowercase.
3. Replace hyphens, underscores and slashes with a space (so "multi-cluster", "multi cluster" match).
4. Remove all other punctuation (quotes, ?, !, ., commas, brackets). Keep digits and `+`/`#` only if the export shows they matter (note any exception here).
5. Collapse whitespace again.
6. No stemming, no stop-word removal, no synonym merging. "alerts" and "alert" stay separate; they are listed as variants in the review step, not merged in the metric.

Same method as the docs-gap endpoint, which matches questions "after ignoring case, punctuation and extra spaces" (guides/when-the-docs-dont-have-the-answer), so a search query and a gap report can be compared. If the period compared uses a different method, recompute the older period first.

Filtering to decide and record on every run (unknown today):
- Bots and crawlers: filtered? yes / no / unknown.
- Internal searches (team, staging): filtered? yes / no / unknown.
- Searches under 2 characters or empty: filtered? yes / no.
- AI agent traffic does not use the site search; agents use llms.txt and the gap endpoint, so it is out of this metric.

## 3. Export columns needed

Minimum (works from the first export):

| Column | Why |
| --- | --- |
| date (or week) | Period split |
| query (raw) | Normalise ourselves |
| searches | Volume per query |
| results_count or zero_result flag/count | Miss rate. If only a total is given per query, it must be 0 results to count |

Better:

| Column | Why |
| --- | --- |
| clicks (or click-through count) | No-click rate |
| clicked URL | Map a query to the page that resolved it |
| unique users / sessions | Separate one person retrying from many people |
| is_bot / is_internal | Filtering |
| locale, page the search started on | Context for classification |

Click handling rule (from the skill): if the export has click counts and not per-search flags, assume at most one click per search, compute no-click searches as max(searches - clicks, 0), and label the rate "approximate".

Worked arithmetic template (fill from the export):

```
Total searches            T = ____
Zero-result searches      Z = ____    Miss rate     = Z / T = ____ %
Clicks (capped at searches per query)  C = ____
No-click searches         N = T - C (not below 0 per query) = ____
No-click rate             = N / T = ____ %  (approximate if click counts only)
```

## 4. Classes, owners, fixes

| Class | Test | Typical fix | Suggested owner |
| --- | --- | --- | --- |
| Content gap | The docs have no page or section that answers it (check docs/ and llms.txt) | Write the page or section; close the matching docs-gap issue | Docs lead assigns a writer; product owner for facts |
| Wording gap | The answer exists under other words | Add synonym or alias, rename heading/title, add the term in the first paragraph | Docs writer / search admin |
| Indexing problem | The page exists, matches by title, but is not returned | Check the page is in the index and sitemap, re-crawl | Docs engineer / search admin |
| Typo | One edit away from a known term | Enable typo tolerance, or add a synonym | Search admin |
| Out of scope | The product does not do it, or it is not a docs topic (account billing, support) | Add a "not supported" statement if asked often, else link to the right place | Product owner |

The owners are proposed roles; the docs owner confirms real names. No people are known to this project.

Rule for deciding class: search the docs for the exact term and for its likely synonyms first. If found under another word it is a wording gap, never a content gap.

## 5. Current and previous table (empty until the first export)

| Metric | Previous period | Current period | Change |
| --- | --- | --- | --- |
| Total searches | none | n/a, no data | n/a |
| Zero-result searches | none | n/a | n/a |
| Miss rate | none | n/a | n/a |
| No-click rate | none | n/a | n/a |
| Distinct miss queries | none | n/a | n/a |
| Bots filtered | n/a | unknown | n/a |
| Internal filtered | n/a | unknown | n/a |

Resolved / new / recurring lists: cannot be produced. No previous period exists. At the first export: all misses are labelled "baseline", the lists are skipped, and each miss gets a planned fix with status "not shipped".

Top 20 miss queries template:

| # | Normalised query | Raw variants | Searches | Zero-result | Class | Owner | Planned fix | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 to 20 | | | | | | | | not shipped (baseline) |

## 6. What the docs vocabulary predicts (hypotheses, not data)

Derived from the 75 pages. Counts are page counts from grep over docs/ on 2026-12-31.

### 6a. Likely content gaps or out of scope: things users will ask for that the docs do not cover

| Predicted query | Evidence in docs | Predicted class | Planned fix |
| --- | --- | --- | --- |
| billing, invoice, cancel subscription, credits | 0 pages mention billing, invoice or credits; pricing is not documented (product-brief.md lists pricing as not provided) | Out of scope or content gap (needs product owner decision) | Product owner decides whether the docs should state where plans and billing live |
| forgot password, reset password | 0 pages. Sign-up page covers Google and email+password only | Content gap | Add a short section to Sign up and sign in, once the product behaviour is confirmed |
| delete account, delete workspace | 0 pages. "Delete All Data" is shown in Settings but does nothing (settings.md) | Content gap | Add a line to Settings stating what exists today |
| REST API, public API, API reference | Docs say the surfaces are web app and MCP; the only REST/SDK mentions are in Agent Benchmark and Citation Check, about testing other people's docs | Out of scope, but likely asked | State once, on a visible page, that there is no public REST API (check with product owner first) |
| CLI | Not mentioned (product-brief.md: no CLI) | Out of scope | Same statement as above |
| Zapier, n8n, automation | 0 pages | Out of scope | Same |
| Claude Code, Cursor, VS Code, ChatGPT connector | 0 pages. Only Claude Desktop is documented (mcp-integrations/connecting-claude-desktop) | Content gap for other MCP clients | Product owner confirms supported clients, then add pages or a note |
| sentiment, backlinks | 0 pages | Content gap or out of scope | Check against product features |
| team members, invite, roles, permissions | Settings > Team exists but its buttons do nothing and sample rows are fixed (settings.md) | Content gap (what users want does not exist) | State the limit near the top of Settings |
| export CSV / import | 24 pages mention export; but Settings > Data > Export CSV does nothing (settings.md) while per-page exports are documented elsewhere | Wording or scope mix-up: results will exist yet may mislead | Link the per-page export pages from the Data section |

### 6b. Likely wording gaps: the product term differs from the likely user term

| Likely user query | Docs term | Pages | Planned fix |
| --- | --- | --- | --- |
| login, log in, sign in vs sign up | "Sign up and sign in" only appears as that title; "login" in 3 pages, mostly unrelated | getting-started/sign-up-and-sign-in | Add "log in" to the page text/title alias |
| visibility score, AI visibility score | "citation rate" (glossary, Overview); "visibility score" in 1 page (onboarding) | geo-dashboard/overview | Add "visibility score" as alias of citation rate in glossary |
| brand mentions, mention rate | "citation" in docs; "mention" appears in Reddit and Agent Citations | glossary | Alias line in glossary |
| share of voice | Used in 13 pages (fine); users may search "SOV" | citation-domains, clusters | Add "SOV" as alias |
| ranking, keyword rank, position | "citation rank", "Avg Position", "MSV" | glossary, all-prompts | Alias lines: "rank" to citation rank |
| LLM tracking, AI search tracking, prompt tracking | Docs use GEO and AEO (glossary) | geo-dashboard/overview | Glossary entries already define GEO and AEO; add the plain phrases as aliases |
| GEO vs AEO difference | Both defined separately; no comparison | glossary | Add one comparison sentence |
| competitor tracking, benchmark | "Competitors" and "Agent Benchmark" (different meanings) | competitors, dev-intelligence/agent-benchmark | Disambiguation line on both pages |
| monthly report, marketing report, MIS | "Marketing MIS" (jargon), "Reports", "Sprint Performance" | performance-reporting | Add "monthly report" to Marketing MIS and Reports descriptions |
| stale content, content decay, outdated | "Freshness" and "Freshness Audit" (two pages) | content-planning/freshness, performance-reporting/content-freshness-audit-report | Link them to each other and add "stale / outdated" in headings |
| alerts, email alerts, Slack alerts | "Notifications & Alerts" (59 pages mention Slack, mostly for other topics) | settings/notifications | Confirm result 1 is Notifications |
| connect Google Analytics | "GA4" is used in titles | integrations/connect-ga4 | Add "Google Analytics" in title text |
| docs audit vs AEO audit vs page audit | Four audit pages under AEO Audit, plus Meta Checks and Freshness Audit | geo-dashboard/aeo-audit/* | Disambiguation table on AEO Audit |
| Perplexity Sonar, citation check | Used on Citation Check only | dev-intelligence/citation-check | Check title match |

### 6c. Ambiguous titles likely to produce no-click misses

Page titles repeat across sections, so the result list will show several same-named pages and users may not click:

| Title | Count | Where |
| --- | --- | --- |
| Overview | 8 | content-planning, performance-reporting, integrations, getting-started, guides, geo-dashboard/overview, dev-intelligence/overview, mcp-integrations/overview |
| Sources | 2 | performance-reporting/sources, geo-dashboard/citation-domains |
| Clusters | 2 | geo-dashboard/clusters, content-planning/sprints/clusters (Cluster Mapping is a third, similar title) |
| Analytics | 2 | content-planning/sprints/analytics, dev-intelligence/agent-analytics |
| Reddit | 2 | content-planning/sprints/reddit, geo-dashboard/reddit-threads |
| FAQ | 2 | guides/faq, mcp-integrations/faq-and-troubleshooting |

Fix once data shows it: show the section as a breadcrumb in results, or retitle ("GEO Overview", "Performance Overview"). Owner: docs engineer. Class if seen: indexing or wording problem, depending on whether the right page ranks.

### 6d. Likely indexing issues: pages not reachable in the nav

- content-planning/calendar and content-planning/sprint-insights state they have no sidebar item and no links from other pages (calendar.md, sprint-insights.md). Expect low or zero clicks even when searched; check they are in the search index.
- Sprint tabs Topics, Calendar, Insights and Recommendations show "coming soon" (sprints.md); searches for them will return pages that say the feature is not ready.
- Reports gallery lists "Coming Soon" templates and Google AI Mode is "Coming soon" (reports.md, engines.md). Searches for these terms will find pages about missing features.

### 6e. Likely typos and odd forms

Brand and product terms: Infrasity / Infrasty, GA4 / GA 4 / "google analytics 4", "AEO"/"A.E.O.", "llm.txt" vs llms.txt (5 pages), "robot.txt" vs robots.txt (5 pages), "search console" vs "GSC", "MCP" vs "model context protocol". The normalisation method does not merge any of these; the typo class is decided by hand.

## 7. Fix verification (how to do it from the first run)

For each recurring miss in later periods:
1. Record the fix, the date shipped, the page URL and the index refresh date.
2. Confirm the page is in the index (search for its exact title; it should appear).
3. Compare the query's zero-result searches before and after, using the same normalisation.
4. Mark: worked (zero-result falls to 0 and clicks rise), partial (results show but no clicks), not indexed, or not shipped.

In this baseline run: every fix is "not shipped" and nothing is verified.

## 8. Thresholds (guidance; owner confirms)

| Signal | Guidance |
| --- | --- |
| Miss rate rises by a third (relative) vs the previous period | Review within the week |
| Any single normalised query with 3 or more consecutive weeks of misses | Escalate to the owner |
| A query in the top 20 with 10 or more searches in the week, zero results | Fix in the next docs sprint |
| No-click rate rises by 10 percentage points | Check titles and result snippets |
| Fewer than about 200 searches in a period | Rates are noisy; read the list, do not trust the percentage |
| A shipped fix with no change after two index refreshes | Check indexing |

These are starting values chosen without data. The owner must confirm or replace them after the first two periods.

## 9. Actions

This week (baseline setup):
1. Docs owner: find out which search provider the docs use and whether it can export queries, results count and clicks. Not known today.
2. Docs owner: switch on logging of zero-result queries if it is off.
3. Docs engineer: export at least four weeks if the provider keeps history, or start the weekly export now.
4. Docs lead: confirm the normalisation method (section 2), the filtering of bots and internal searches, and the thresholds (section 8).
5. Docs lead: run the first export through this file's tables to make the baseline.
6. Product owner: answer the out-of-scope questions in 6a (billing, API, other MCP clients, password reset) so those queries get a consistent answer.
7. Optional, before any data: run the glossary alias and disambiguation fixes in 6b and 6c, but record them as "shipped before baseline" so they are not counted as fixes against measured misses.

Next week: load export 2, compute resolved, new and recurring, and verify fixes with section 7.

## 10. Tracking row for the next period

| Period | Searches | Zero-result | Miss rate | No-click rate | Bots filtered | Internal filtered | Top miss | New | Resolved | Recurring | Fixes shipped | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Baseline (first export, date TBD) | ? | ? | ? | ? | ? | ? | ? | n/a (baseline) | n/a | n/a | 0 | normalisation v1 |
| Period 2 (a week later) | | | | | | | | | | | | |

## Limits and what was not verified

- No search data exists, so no rate, trend or ranking is reported.
- The predictions in section 6 are inferred from the docs text. They were not checked against user behaviour, and the site's own search was not run (the provider is unknown).
- Page counts are from keyword searches over the saved Markdown files and can include unrelated uses of a word (for example "Slack" appears in 59 mentions, most about notifications or other topics).
- Statements about "not wired" Settings tabs and "coming soon" items are as written in the docs on 2026-12-31. The product itself was not opened.
- Owners are proposed roles; the project has no names.
- Thresholds are guidance until the owner confirms them.
