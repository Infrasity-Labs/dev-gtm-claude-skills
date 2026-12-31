# Ticket deflection: setup and candidate pages

Run on the public Infrasity Content Hub docs (https://app.infrasity.com/docs, 75 pages saved as Markdown) on 2026-12-31. No ticket data, ticket dates, shipped-fix log, cost per ticket or support hours were provided. Every ticket number below is therefore zero or "not available". Nothing here is a measured deflection result. The candidate ranking comes from page content only and is a hypothesis to test against tickets, not evidence of ticket volume.

## 1. Classification counts

| Class | Count |
|---|---|
| Answerable by an existing page | 0 |
| Answerable by an existing page that is wrong or incomplete ("repair") | 0 |
| Answerable by a page that should exist | 0 |
| Not a docs matter | 0 |
| Total tickets supplied | 0 |

Counts add to the total (0 = 0). No ticket could be classified. To run this step, export 3 months of tickets with: ticket id, created date, category (or free-text subject), first agent reply, whether a docs link was sent, resolution date.

Tagging rule to apply to each ticket once supplied (one tag per ticket, set at triage):
- `docs-existing`: a current page answers it. Record the page URL.
- `docs-repair`: a page exists but is wrong, stale or incomplete. Record the URL and what is wrong.
- `docs-missing`: no page covers it. Record the proposed page.
- `not-docs`: bug, billing, account action, feature request, outage.
- Also tag a stable `category` (see section 7) and `product-release-week` if the ticket began within 7 days of a release in the changelog.
- Two people tag the first 30 tickets; compare, and settle disagreements before tagging the rest.

## 2. Deflection indicators (measurable)

| Indicator | Definition | Where the count comes from | Status today |
|---|---|---|---|
| Tickets per category per month | Count of tickets with tag X created in a calendar month, before and after a fix | Support tool export | Not available |
| Docs-link reply share | Tickets where the agent's first reply contains a docs URL / all tickets in the category | Support tool (reply text search) | Not available |
| Help-page session without ticket | Sessions on the page that answers category X, with no ticket created by that user or company within 24 hours | Docs analytics joined to ticket tool | Docs analytics not known; PostHog not connected |
| Page rating on the fix page | Helpful votes / all votes | Feedback widget | Widget not known |
| Docs-gap reports | Count of `docs-gap` GitHub issues per month (the docs describe an endpoint that opens one issue per distinct unanswered agent question) | The docs repository | Repo not provided |

Notes: "session then no ticket" alone is weak (most readers never file a ticket). Read it only next to the per-category ticket counts. The docs-gap issues cover AI agent questions only, not human tickets.

## 3. Before and after per fix

No docs fix has been logged with a ticket target, and there are no ticket dates: **no comparison possible.**

The docs do record a change history (docs/documentation-updates.md, newest entry 2026-11-26, a broad rewrite of many pages). It names no ticket category it was meant to reduce, so it cannot be used as a test fix. It is a possible baseline date only.

Comparison to run later, for each fix:

| Field | Rule |
|---|---|
| Category | The one tag the fix targets, fixed before the fix ships |
| Fix date | Date the page change is live (log it in the table below) |
| Window length | Equal before and after. Default 8 weeks each, excluding the 7 days around the fix date. Use 4 weeks if volume per category is above about 30 per month |
| Before count | Tickets in the category, window ending 7 days before the fix |
| After count | Tickets in the category, window starting 7 days after the fix |
| Control | Same-length counts for 2 categories no fix touched, same dates |
| Source | Support tool export filtered by tag and created date |
| Minimum volume | If the before count is under 10, report the counts and say the comparison is too small to read |

Fix log template (fill at ship time):

| Date live | Page URL | Change | Category targeted | Ticket ids that motivated it | Before count and window | After count and window | Control categories' change |
|---|---|---|---|---|---|---|---|
| (none yet) | | | | | | | |

## 4. Confounders

Each applies unless shown otherwise.
- **Product releases:** the changelog is monthly and several entries fix visible faults (for example Perplexity and Gemini data, Grok failures, GA4 AI referrals not loading, Add to Sprint failing). A bug fix can lower tickets in a category with no docs change. Mark any window containing a release that touches the category and prefer windows without one.
- **User growth:** new accounts drive more tickets in setup categories. Report tickets per 100 active accounts next to raw counts (account counts not supplied).
- **Seasonality:** the product serves marketing teams planning in sprints; quarter starts and year end may shift volume. With under 12 months of data seasonality cannot be ruled out. Use the same calendar months in a prior year if available.
- **Docs changed in bulk:** the 2026-11-26 rewrite touched many pages at once, so any category affected cannot be attributed to a single page.
- **Support behaviour:** a change in how agents reply (more docs links) shifts the indicators without any docs change.
- **Onboarding or UI change:** the docs say Settings has three tabs not yet wired up and some labels differ from the app; if the app itself changes the symptom may vanish.

Causal claim rule: a fall in a category's ticket count after a fix is reported as "fell from A to B over equal windows, with confounders X, Y". It is not reported as deflection unless the control categories stayed flat and no release in the windows touched the category. Falling total volume alone is never counted as deflection.

## 5. Potential deflection

Not computed. The basis is "tickets answerable by docs (existing, repair, missing) x assumed deflection rate", and that count is 0 here because no tickets were supplied. Inventing a ticket count or a cost per ticket would be fabrication.

Formula to use once tickets arrive (all outputs are estimates):

- Low = N(docs-existing + docs-repair) x 10%
- Mid = same x 25%
- High = same x 40%, plus the same range applied to docs-missing only after those pages ship
- Report the whole range. Do not quote the High end as the result.
- The 10, 25 and 40 percent rates are placeholders to be replaced by the rate observed in your own before-and-after tests (section 3). They are not taken from this site or from any benchmark.
- If you supply cost per ticket or minutes per ticket, multiply each end of the range by it and label the result as an estimate. Until then report counts only.

## 6. Top 5 candidate pages (docs-based hypotheses, no ticket evidence)

The docs contain two Q&A pages (guides/faq.md with 10 questions, mcp-integrations/faq-and-troubleshooting.md with 10 questions) and many "gotcha" callouts (87 across the files). These show where the docs authors expected confusion. They are the best candidates for deflection tests because the question is already answered in writing. Ranking is by how likely the confusion is to arrive as a ticket (fails at a gate, or looks like a bug) and how easy it is to find. Confirm each against ticket counts before spending effort.

| # | Repeat question likely to be asked | Evidence in the docs | Page action |
|---|---|---|---|
| 1 | "I can't sign up or sign in with my Gmail / Google account" | sign-up-and-sign-in.md: personal addresses are blocked with "This platform is for business use only"; Google Workspace works, gmail.com does not. onboarding.md: Google sign-in does not return to the wizard | Repair/surface: add these to a single "Sign-in troubleshooting" section, and add them to guides/faq.md (the FAQ has no sign-in question today) |
| 2 | "My numbers are 0, blank or `-`; is the integration broken?" | guides/faq.md covers MSV 0 and Freshness dash; topics.md says 0 can mean not fetched; sprints.md says `-` shows when GSC or GA4 is not connected; referrals.md says empty table on a fresh site and expired-token banners | Write one cross-linked "Why is my data empty" page (Settings integrations, date range, fetch delay); link it from each of those pages and from the FAQ |
| 3 | "Google Search Console or GA4 won't connect, or lost access" | connect-google-search-console.md and connect-ga4.md describe property picking, Reconnect and write access via Checklist. GA4 page covers "No GA4 properties found"; referrals.md has the expired-session banners. No single troubleshooting section collects these | Write a "Integration troubleshooting" section: no properties, wrong Google account, not a verified owner, expired token, Reconnect steps |
| 4 | "Blog source detection finds nothing" | connect-blog-cms.md: Detect fails on JS-rendered sites, homepage URL, needs sitemap or RSS URL. meta-checks.md: sites that block automated readers fail checks (403) | Repair: add "Detect found no posts" and "Meta check fails with 403" to the FAQ and cross-link both pages |
| 5 | "I connected MCP and it fails or shows Disabled/Offline" | mcp-integrations/faq-and-troubleshooting.md already answers 10 cases, but ends with "reach out to your Content Hub contact" and gives no support route, plus MCP_ENABLED is a server setting a customer cannot change | Repair: state who to contact and what to include; add a symptom-to-cause table at the top; keep Disabled vs Offline explanation first |

Pages that document app behaviour that may itself generate "is this a bug?" questions (repair candidates only after ticket evidence): sprint-insights.md (shows sample sprints, not user data), settings.md (Team, Defaults, Data tabs with buttons that do nothing), sprints.md (header Insights button points to a missing page), docs-audit.md and single-page-audit.md (helper text says 7 sections or 50 checks, real numbers are 9 and 48), reddit-threads.md (Send to Threadflow disabled), listicles.md (sample contacts are placeholders). These are product facts the docs state; they cannot be deflected by docs alone if the cause is the product.

Gaps found while reading (not checked against tickets): the FAQ has no questions on sign-in, billing, plans or pricing (the docs contain none of these), data deletion, or how to contact support. No page in the docs gives a support contact other than "your Content Hub contact".

## 7. Ongoing tracker definition

Categories (starting set, adjust after the first 100 tickets): sign-in and account; onboarding wizard; Search Console connect; GA4 connect; blog source; sprints and topics; checklist and indexing; GEO dashboard data (prompts, citations, engines); AEO audit; reports and notifications; MCP connect; Dev Intelligence keys; other.

Monthly table (one row per category per month):

| Month | Category | Tickets | Of which docs-existing / docs-repair / docs-missing / not-docs | Tickets with docs link in first reply | Active accounts | Tickets per 100 accounts | Releases touching category | Fixes live in month |
|---|---|---|---|---|---|---|---|---|

Also each month: sessions on the target page for each category (when analytics exist); page rating; count of new `docs-gap` issues; list of docs fixes shipped.

Cadence:
- Weekly (15 minutes): tag new tickets, add any `docs-missing` question to the fix queue, log shipped fixes.
- Monthly: fill the table, run the before and after for every fix with full windows, review confounders.
- Quarterly: re-check the deflection-rate assumptions against observed results, re-rank the top 5, retire categories with no tickets.

## 8. Caveats

- Zero ticket data: all counts are 0, no comparison was run, and no deflection or money estimate is made. No cost per ticket was assumed.
- The top 5 are from page content only. The docs show where confusion was anticipated, not where tickets exist. A page absent from the list may still be the biggest ticket source.
- The FAQ and troubleshooting pages were read in the saved Markdown files; live site rendering and search behaviour were not tested.
- The product has no documented support channel in these docs, so "docs link used in a reply" depends on how your team actually answers tickets.
- The deflection rates in section 5 are placeholders, not findings.

## What to provide next

1. 3 months of tickets: id, date, subject or category, first reply text, resolution date.
2. A dated list of docs changes with the pages and any ticket ids they targeted (documentation-updates.md gives dates only for the 2026-11-26 rewrite).
3. Optional: cost per ticket or support minutes per ticket; active account counts per month; docs analytics (page sessions) and page ratings.
