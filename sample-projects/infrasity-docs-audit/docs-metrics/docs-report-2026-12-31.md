# Docs report: Infrasity Content Hub, first edition (2026-12-31)

Run on the public docs at https://app.infrasity.com/docs as saved on 2026-12-31 (75 Markdown pages). This is the first monthly report. It uses only what the files show. No funnel, search, ticket or rating data exists, so those sections are marked not available.

## Executive summary

The docs hold 75 pages and 69,418 words in 9 areas plus top-level pages. GEO dashboard is the largest area, with 22 pages and 25,230 words. The changelog lists 15 monthly releases, October 2025 to December 2026, with 80 headline entries. 74 of them link to a docs page and 6 do not. The only docs change log entry is dated 2026-11-26: 7 new pages, 1 section removed. It was written 35 days before this report. The December 2026 release has features that I could not find in the docs by text search. One number conflicts: the changelog says a cluster holds up to 45 prompts, while two docs pages say 40. Traffic, signups, activation, paying customers, search, tickets and ratings are not available. Section 7 lists what to collect first.

## 1. Funnel

Not available. No docs visits, signups, activated or paying numbers were provided for this period or the previous one.

| Step | This period | Previous period | Conversion | Change |
|---|---|---|---|---|
| Docs visits | not available | not available | n/a | not available (no previous period) |
| Signups | not available | not available | not available | not available |
| Activated | not available | not available | not available | not available |
| Paying | not available | not available | not available | not available |

No conversions are computed, because there are no inputs. Weakest funnel step: unknown.

## 2. Docs metrics

### 2.1 What is known: size and coverage (counted from the files)

| Area | Pages | Words |
|---|---|---|
| GEO dashboard | 22 | 25,230 |
| Content planning | 14 | 13,019 |
| Top-level pages (home, hubs, changelog, documentation updates) | 9 | 10,059 |
| Performance reporting | 6 | 4,816 |
| Dev Intelligence | 6 | 3,714 |
| Getting started | 4 | 4,049 |
| MCP integrations | 5 | 3,815 |
| Guides | 5 | 2,356 |
| Integrations | 3 | 1,671 |
| Settings | 1 | 689 |
| Total | 75 | 69,418 |

The 9 areas are the 9 rows above that are not top-level pages (the 9 top-level pages are listed separately).

- Words are whitespace-separated tokens in the Markdown, including JSX tags and front matter. They are a size indicator, not a quality measure.
- The changelog (7,246 words) and documentation updates (342 words) are two of the top-level pages. The other 73 pages hold 61,830 words.
- Longest content page: content-planning/sprints (3,290 words), then geo-dashboard/overview (2,242). Shortest hubs: guides (32 words), integrations (32), performance-reporting (41), getting-started (51).
- Settings is one page of 689 words in the Markdown set (the page documentation-updates says each tab was checked).
- Of the 75 pages, 38 are linked from a changelog "Docs:" line. 37 are not. Those 37 include the home page, hubs, the changelog itself and documentation-updates, so not every one is a gap. Content pages in that group that no release entry points to include: content-planning/calendar, content-planning/chat, content-planning/freshness, geo-dashboard/distribution, geo-dashboard/listicles, geo-dashboard/publication-tracker, dev-intelligence/citation-check, dev-intelligence/agent-citations, performance-reporting/sprint-performance-report, performance-reporting/marketing-mis-report, performance-reporting/sources and the guides. A page not named in a release is not necessarily stale. I could not check that.
- All 74 changelog "Docs:" links point to a page that exists in the 75 files: 0 dead links.

### 2.2 Not available

| Metric | Status | Why |
|---|---|---|
| Top pages (views) | not available | No analytics export. docs-site.md says analytics is not known. |
| Search zero-result rate | not available | No search logs. Search provider not known. |
| Ratings | not available | No feedback widget data. Widget not known. |
| Support tickets mentioning docs | not available | No ticket export. |
| Time to first success | not available | Not measured, or not provided. |
| Docs-gap requests | not available | The docs-gap endpoint was not called, by rule. |

## 3. Changes shipped

### 3.1 Docs changes (docs/documentation-updates.md)

Only one dated entry exists. It is 35 days before this report (2026-11-26 to 2026-12-31).

| Date | Change | Metric it could move |
|---|---|---|
| 2026-11-26 | 7 new pages: Sign up and sign in, Onboarding, Filters and date ranges, Managing prompts, Confidence validation, Meta Checks, Install keys | Signup to activation (onboarding pages), support tickets on prompts and Meta Checks, search zero-result rate |
| 2026-11-26 | Removed the Recommendations section (the app has no such page); replaced by "Do these next" on GEO Overview | Ratings, search zero-result rate for "recommendations" |
| 2026-11-26 | Rewrote GEO dashboard pages for the redesigned UI; refreshed Quick Start, guides, glossary, Settings, Notifications, integration guides | Time to first success, ratings |

Before and after comparison: unknown, skipped. No traffic, search, ticket or rating data with dates exists, so no window can be compared. The docs change log has no entry for earlier months, so docs activity before 2026-11-26 is unknown. Whether that means no changes or an unlogged history cannot be told from the files.

### 3.2 Product releases (docs/changelog.md), the context docs must keep up with

| Month | Headline entries | With a docs link | Features and fixes bullets |
|---|---|---|---|
| December 2026 | 4 | 3 | 15 |
| November 2026 | 6 | 6 | 15 |
| October 2026 | 6 | 6 | 14 |
| September 2026 | 6 | 6 | 14 |
| August 2026 | 6 | 6 | 9 |
| July 2026 | 5 | 5 | 16 |
| June 2026 | 5 | 5 | 15 |
| May 2026 | 4 | 4 | 15 |
| April 2026 | 6 | 5 | 15 |
| March 2026 | 6 | 6 | 17 |
| February 2026 | 6 | 5 | 14 |
| January 2026 | 5 | 3 | 6 |
| December 2025 | 5 | 5 | 12 |
| November 2025 | 4 | 3 | 11 |
| October 2025 | 6 | 6 | 13 |
| Total | 80 | 74 | 201 |

The changelog gives months only, not days, so exact release dates are unknown. Headline entries without a docs link (6): Content Hub on your phone (Dec 2026), Instant onboarding data (Apr 2026), Premium light theme (Feb 2026), Answer position pills and Clearer Other URLs section (Jan 2026), Growth Coach report (Nov 2025). The Growth Coach pages were later removed from the app (May 2026 changelog), so that one is consistent.

### 3.3 Gaps: product changes with no matching docs text

I searched the 74 non-changelog pages for each term (case-insensitive). These are findings from text search only, not from a feature test.

| Product change (changelog) | Found in docs? |
|---|---|
| December 2026: Docs compare for developers and agents (its changelog "Docs:" link points to dev-intelligence/overview) | No match for "docs compare" in any page, including the linked one |
| December 2026: agent flow Sankey chart in Dev Intelligence | No match for "Sankey" |
| December 2026: email verification and password reset | No match |
| December 2026: Content Hub works on mobile screens | No relevant match (2 pages mention "mobile" in other contexts) |
| November 2026: free trial lasts 3 days | No page mentions a trial |
| November 2026: BoardUI redesign of GEO pages | No match (a UI name; the pages were rewritten on 2026-11-26) |
| Cluster prompt limit | Conflict: December 2026 changelog says up to 45 prompts per cluster; managing-prompts and auto-monitor pages say 40 |

The conflict may be a real difference between the two limits (auto-monitor is a separate setting), but managing-prompts states "A cluster holds at most 40 prompts". That needs an owner to check.

Timing: the docs change log last entry is 2026-11-26. The December 2026 release is later than that entry. The months of Dec 2026 content above are therefore the most likely to be undocumented.

## 4. Insights

1. **Claim:** Docs follow product releases closely up to November 2026, with a gap in the latest release.
   **Evidence:** 74 of 80 headline entries link to an existing page; 0 dead links; the 2026-11-26 update brought 7 new pages. In December 2026, 3 of the 4 headline entries link a page, but the linked pages do not mention Docs compare or the Sankey chart.
   **Confidence:** medium. Text search can miss a feature written under another name, and I did not test the app.

2. **Claim:** The docs are weighted toward the GEO dashboard and content planning.
   **Evidence:** 22 + 14 = 36 of 75 pages; 25,230 + 13,019 = 38,249 of 69,418 words (55%).
   **Confidence:** high for the counts. Whether this weighting matches what readers need is unknown, with no traffic data.

3. **Claim:** The docs cannot yet show their impact on activation or support, because nothing is measured.
   **Evidence:** docs-site.md records search, analytics and feedback tooling as not known; no funnel, search, ticket or rating files were provided; docs changes carry one date.
   **Confidence:** high.

## 5. Limits

- No causation: nothing here shows that docs caused signups, activation or fewer tickets. Even with data later, a before and after comparison of a docs change would show correlation only, without attribution.
- No samples: there are no visits, tickets or ratings, so there are no sample sizes and no significance to report.
- Seasonality and other launches (the product shipped 80 headline entries in 15 months) will confound any later comparison. Docs and product changes landed in the same months.
- The dates of docs changes are limited to one entry. The changelog has months, not days.
- Word and page counts measure volume, not quality or freshness.
- The gap check is text matching on the public Markdown. I did not open the app, and I did not verify claims against the live product.
- I did not check external links or the live site beyond the saved files, and I did not call any endpoint.
- No metric went down in this report, because no metric was available. Nothing was hidden.

## 6. Plan for next month

The weakest funnel step is unknown, so the first action is to make it knowable. Targets are goals, not forecasts.

1. **Close the December 2026 docs gaps.** Document Docs compare, the Sankey agent flow, email verification and password reset, mobile support and the trial length, and settle the 40 versus 45 prompt limit. Add a dated entry in documentation-updates. Metric: December 2026 headline entries with a matching docs page. Goal: 4 of 4 (now 3 of 4 linked, none found in text).
2. **Switch on measurement.** Connect docs analytics, record search queries with zero results, and enable page ratings. Metric: weeks of data for each of the four sources. Goal: at least 4 weeks by the next report.
3. **Set up a docs-to-signup link.** Tag docs links to signup and define activated, so one funnel table can be filled. Metric: funnel table cells filled (4 volumes and 3 conversions for the period). Goal: all 7 filled in the next report. This also makes the weakest step visible.

## 7. Metrics to start collecting

| Metric | Source to export or connect | Why |
|---|---|---|
| Docs visits by page, weekly | Analytics on /docs | Top pages, funnel top |
| Visits from docs to signup page | Analytics with campaign tag or referrer | Attribution evidence |
| Signups, activated, paying, monthly, with the definition of activated | Product database or analytics | Funnel conversions |
| Search queries and zero-result rate | Docs search provider (provider unknown) | Content gaps |
| Page ratings with comments | Feedback widget (widget unknown) | Quality per page |
| Support tickets tagged "docs" or citing a docs URL | Help desk export | Support impact |
| Time to first success (signup to first dashboard or first MCP call) | Product events | Docs effect on activation |
| Docs-gap requests | Docs-gap endpoint log (owner only) | Unanswered questions |
| Dated docs change list (day, page, reason) | Docs repo history | Before and after windows |
| AI agent visits to docs | Dev Intelligence agent analytics, from the product itself | Agent readers |

## 8. Data sources

- docs/ : 75 Markdown pages of https://app.infrasity.com/docs, saved 2026-12-31 (counts, links, text search).
- docs/changelog.md: 15 monthly releases, October 2025 to December 2026.
- docs/documentation-updates.md: one entry, 2026-11-26.
- docs-site.md and product-brief.md: site setup notes and product description.
- Not available and not used: funnel, analytics, search, tickets, ratings, repo history. PostHog is not connected.
