# Deprecations check, 2026-12-31

Run on: the public Infrasity Content Hub docs (75 Markdown pages saved from https://app.infrasity.com/docs), read on 2026-12-31. Request: check docs/changelog.md and docs/documentation-updates.md for anything deprecated, renamed or removed, find every docs page that still mentions it, and if nothing is deprecated, say so and draft a policy and notice template.

## Result in one paragraph

Nothing is formally deprecated. The words "deprecated", "deprecation" and "sunset" appear nowhere in docs/changelog.md or docs/documentation-updates.md. The only hit in all 75 pages is a rubric row in docs/geo-dashboard/aeo-audit/docs-audit.md (line 61) that says good docs carry "deprecation notices (if multi-version)". It is about customers' docs, not Content Hub. No page announces a removal date, a warning phase or a replacement window. The two sources together record 13 items as removed, replaced, renamed, raised or lifted (section 1). Those are product removals made in one step, not deprecations with notice. Section 4 lists 6 pages (items 1 to 6) that conflict with the changelog or still use an old name, and 4 more that depend on the classic route. Per the request, sections 5 to 8 give a policy and notice template. No product feature has a removal date, so sections 1 to 3 hold a record format and one worked example set, not invented dates.

## 1. Deprecation record

No deprecation exists to record. The table lists every removal, replacement or rename found in the two source pages. "Notice given" is what the source shows: in every row below, no advance notice or removal version is stated. All are marked "removed at release" because the changelog states them as done.

| # | Item | Change | Since (changelog month) | Replacement stated | Reason stated | Notice given |
|---|---|---|---|---|---|---|
| 1 | Recommendations section / page | Removed from docs | 2026-11-26 (docs updates) | "Do these next" on GEO Overview, plus Checklist and Freshness | "The app has no separate Recommendations page" | None stated |
| 2 | Citation Domains page | Replaced by Sources (URL kept: /geo-dashboard/citation-domains) | Not dated in the changelog; docs call it "the old Citation Domains page" (citation-domains.md line 12) | Sources | Not stated: reason to confirm with the maintainer | None stated |
| 3 | Fix target cell on Engines page | Removed | Not dated; engines.md callout says "older versions" | Action "Fix target domain on N clusters" in Do these next | Not stated: reason to confirm with the maintainer | None stated |
| 4 | Classic GEO dashboard (Scan Website Themes, Generate Theme Prompts, Last 7 Runs, Refresh) | Replaced as default by redesigned dashboard; still reachable with ?legacy=1 | Nov 2026 redesign (docs updates 2026-11-26) | Generate prompts on the new Overview | Not stated: reason to confirm with the maintainer | None stated, and no end date for ?legacy=1 |
| 5 | Published card (dashboard) | Replaced by Sprints card | Nov 2026 | Sprints card | Not stated | None stated |
| 6 | GEO Citation Rate card (dashboard) | Removed; KPI row has four cards | Nov 2026 | None stated | Not stated | None stated |
| 7 | Pipeline Health card | Replaced by Sprint Clicks | Dec 2025 | Sprint Clicks | "reflects results rather than pipeline counts" | None stated |
| 8 | Per-topic GSC and GA metric columns in sprint table | Removed | Dec 2025 | None stated | "simplified the sprint table" | None stated |
| 9 | Social share fields on topics | Removed | Oct 2025 | None stated | Not stated | None stated |
| 10 | Listicle cap | Removed | Oct 2026 | n/a (limit lifted) | Not stated | n/a |
| 11 | 30-prompt limit in cluster dashboard | Removed | Jun 2026 | n/a (limit lifted) | "every prompt in a cluster is counted" | n/a |
| 12 | Cluster prompt cap 40 | Raised to 45 | Dec 2026 | n/a | Not stated | n/a |
| 13 | Old sign-in and database stack | Moved to Auth.js and Neon | Aug 2026 | n/a | Not stated; "nothing to do on your side" | n/a |

Rows 10 to 13 are not removals of something users depend on; they are limit changes or an internal move. They are listed so the scan is complete. Only rows 1 to 9 can leave stale docs behind.

Affected users for rows 1 to 9: anyone using that screen. Usage data: none provided. Export needed: product analytics for page views of the retired screens (and of ?legacy=1 URLs). PostHog is not connected.

## 2. Timeline

No removal is planned in the sources, so there is no real timeline. Below is the timeline to use for the next deprecation, with every date marked proposed. Nothing here is a commitment.

| Phase | When (proposed) | What happens |
|---|---|---|
| Announcement | Day 0 (proposed) | Changelog entry, docs banner, email or community post. Replacement must already exist. |
| Warning release | Day 0 to Day N (proposed) | In-product notice and docs banner live. Item still works. |
| Removal release | Not before Day N (proposed) | Item removed. Docs page removed or redirected. Changelog entry. |

Minimum notice period N: open decision for the owner. Suggested starting point to discuss, not a rule: 90 days for UI screens, a longer period for anything used through MCP tools or the API. See section 8.

## 3. Replacement guide

The one replacement path in the sources that has a still-live old entry point is the classic dashboard (row 4). Mapping from the docs only:

| Old | New | Behaviour difference stated in the docs |
|---|---|---|
| Classic dashboard, Scan Website Themes + Generate Theme Prompts | Generate prompts on the new GEO Overview | The new page "replaces the theme workflow" (overview.md line 194). Other differences: to confirm with the maintainer. |
| Classic cluster page, Content Map & Comparison via ?legacy=1 | Content Map (new route) | Not stated. To confirm with the maintainer. |
| Classic cluster page publication tracker link via ?legacy=1 | Publication Tracker | Not stated. To confirm with the maintainer. |
| Prompt detail, Create brief (opens ?legacy=1 cluster) | None stated | Content briefs are still generated only in the classic dashboard (prompt-detail.md line 26). This means the replacement for the classic dashboard is not complete. |
| Recommendations page | Do these next on Overview; Checklist; Freshness | Recommended actions only appear in those places. |
| Citation Domains | Sources, Domains tab | Sources also holds the Competitors view. |
| Engines Fix target cell | Fix target domain on N clusters action in Do these next | Action appears when your domain is cited but the cluster target domain does not match. Click Fix, then ... menu, then Edit target domains. |
| Pipeline Health card | Sprint Clicks card | Sprint Clicks is last month's sprint, GSC clicks. |

Command and API before/after pairs: none, because the sources contain no CLI flag or API deprecation. MCP tool changes in the changelog (for example list_geo_competitors now returns ranked main competitors, not the full list) are behaviour changes, not removals.

## 4. Docs pages that mention retired items, and the edit for each

Search method: read both source pages in full (docs/changelog.md, 908 lines; docs/documentation-updates.md). Built a term list from every removed, replaced, renamed, raised or retired item in them (the 13 rows above, plus the words deprecated, sunset, legacy, classic, old, no longer, renamed, removed). Ran case-sensitive and case-insensitive text searches for each term across all 75 files in docs/, product-brief.md and docs-site.md. Read the matching lines and the neighbouring text. Searched: all 75 saved docs pages. Not searched: the live site (not opened for this check; the saved files are the Markdown versions of the live pages), screenshots and images (alt text only), the product UI, and any repo.

Findings. "Conflict" means a docs page says something the changelog contradicts or leaves unclear. "Marked" means the old item is already flagged as old in the page.

| # | Page | Line | What it says | Status | Edit |
|---|---|---|---|---|---|
| 1 | docs/geo-dashboard/clusters/managing-prompts.md | 39 | "A cluster holds at most 40 prompts" | Conflict: changelog Dec 2026 says up to 45, up from 40 | Change 40 to 45 in the sentence and the "past 40" text; confirm the limit with the maintainer first |
| 2 | docs/geo-dashboard/clusters/auto-monitor.md | 42 | "over the 40-prompt limit for auto-monitor. Trim it to 40" | Unclear: auto-monitor limit may be separate from the cluster cap; changelog does not say | Verify with the maintainer; if it moved to 45, update; if not, add one sentence saying the auto-monitor limit is separate from the cluster limit |
| 3 | docs/content-planning/dashboard.md | 14, 31 | KPI cards include "Published (30d)"; screenshot named dashboard-legacy.png | Conflict: changelog Nov 2026 says a Sprints card replaced the Published card and the GEO Citation Rate card was removed (four KPI cards). The page may describe a different dashboard (Content Planning vs home), unconfirmed | Verify against the live Dashboard. If the card was replaced, add the Sprints card section and remove Published (30d). If not, add a note that the changelog item refers to the home dashboard |
| 4 | docs/content-planning/sprints.md | 157 to 163, 200 | Describes GSC Clicks, GSC Position, GA4 Users columns and Refresh Metrics in the sprint table | Conflict: changelog Dec 2025 says per-topic GSC and GA metric columns were removed from the sprint table | Verify. If the columns came back later, add a changelog line for the return; if not, remove the columns and the Refresh Metrics wording |
| 5 | docs/content-planning/sprints.md | 128, 137 | Tabs "Topics, Calendar, Insights, Recommendations" are "coming soon" | Related to removed Recommendations; docs-updates says no Recommendations page exists | Replace the Recommendations tab with a note pointing to Do these next, or confirm the tab still shows in the app |
| 6 | docs/getting-started/onboarding.md | 59 | Step titled "Citation Domains" | Old name; page is now Sources | Rename the step heading to match the wizard label if the wizard still says Citation Domains; else align with Sources and link to /geo-dashboard/citation-domains |
| 7 | docs/geo-dashboard/overview.md | 194 | Classic dashboard still reachable at ?legacy=1, "not covered" | Marked, but no end date, and no replacement for briefs | Add a banner naming the replacement and, once decided, the removal date |
| 8 | docs/geo-dashboard/content-map.md | 21 | Route via classic cluster page ?legacy=1 | Depends on a legacy route | Add note: classic route, will go when the classic dashboard goes; give the new route first |
| 9 | docs/geo-dashboard/publication-tracker.md | 23 | Route via classic cluster page ?legacy=1 | Same | Same edit |
| 10 | docs/geo-dashboard/prompt-detail.md | 26 | Create brief opens the classic dashboard | Only way to make briefs relies on a legacy route | Add banner: depends on classic dashboard; replacement not yet documented |
| 11 | docs/geo-dashboard/engines.md | 65 to 66 | Callout "Fix target is no longer on this page" | Marked, replacement given | No edit |
| 12 | docs/geo-dashboard/citation-domains.md | 12 | "It replaces the old Citation Domains page" | Marked, replacement given. Note the file path and URL still say citation-domains | No edit; optional: add a redirect note if the old URL has inbound links |
| 13 | docs/documentation-updates.md | 30 | Recommendations removed | Marked | No edit |
| 14 | docs/geo-dashboard/overview.md and docs/index.md | 157, 78 | Say there is no Recommendations page | Marked | No edit |
| 15 | docs/geo-dashboard/aeo-audit/docs-audit.md | 61 | Rubric mentions deprecation notices | Unrelated to Content Hub | No edit |

Items with no docs mention: Social share fields on topics (row 9), Pipeline Health (row 7), GEO Citation Rate card (row 6, only in the changelog; but see page 3 above), Auth.js and Neon (row 13). Searches for each returned only docs/changelog.md. The Citation Rate card text in docs/dev-intelligence/citation-check.md is a different card (Dev Intelligence) and is correct.

Pages not searched, to verify: the live site (https://app.infrasity.com/docs) was not opened for this check; llms.txt, llms-full.txt and the sitemap; docs/index.md navigation cards were searched in the saved file only; in-app help text, tooltips and onboarding emails; any marketing site or blog that links to the old Citation Domains or Recommendations pages; screenshot images (dashboard-legacy.png, sprint-overview-v2.png).

## 5. In-product signals (drafts)

Placeholders in angle brackets. No CLI or API exists in the docs for this, so these are for UI, MCP and docs. Dates are proposed until the owner confirms.

In-app banner (UI screens):
> <Feature name> is going away on <removal date, proposed>. Use <replacement> instead. What changes and how to switch: <link to docs page>.

MCP tool description line (while the tool still works):
> Deprecated since <release/date>. Removed after <removal date, proposed>. Use <replacement tool> instead. See <docs link>.

MCP response field: add `deprecation: { "since": "<date>", "removal": "<date, proposed>", "replacement": "<tool>", "docs": "<url>" }` to the structured result.

If an HTTP API is ever added or exposed, use headers: `Deprecation: <date>`, `Sunset: <removal date>` and `Link: <docs url>; rel="deprecation"`. The docs describe no public HTTP API, so this is a design note only.

Docs banner (top of the old page):
> Deprecated. This page describes <feature>, which is removed on <date, proposed>. Use <replacement page> instead.

Every warning must include the replacement and a link to the docs page.

## 6. Announcement template (changelog, email or community post)

Title: <Feature> is deprecated and will be removed on <date, proposed>

Body:
- What is changing: <one sentence>.
- Why: <reason, or "to confirm with the maintainer" until known; do not publish without a reason>.
- What to use instead: <replacement>, with <link>.
- What you need to do: <action> by <date, proposed>.
- What happens if you do nothing: <behaviour after removal>.
- Timeline: announced <date>, warning live <date>, removed <date> (all proposed until confirmed).
- Questions: <contact>.

Do not send until the replacement exists and the dates are confirmed by the owner.

## 7. Deprecation policy page (draft)

Status: draft for owner approval. Every number is a proposal. Nothing here is a current commitment of Infrasity.

Title: Deprecation policy

1. Scope. Applies to dashboard screens, MCP tools and their outputs, and any documented setting or limit users rely on.
2. Definitions. Deprecated: still works, will be removed. Removed: no longer works. Renamed or moved: works under a new name or location; the old name is kept as a redirect for <period, proposed>.
3. Minimum notice. <N days, proposed: 90 for screens; longer for MCP tools> between announcement and removal. Exceptions: security fixes and legal requirements may shorten it.
4. Phases. Announcement, warning (banner, MCP description, docs banner), removal. Each phase appears in the changelog.
5. Replacement first. A feature is not deprecated until its replacement or a stated reason for no replacement is published.
6. Docs. When a deprecation is announced, the old page gets a banner the same day. At removal, the page is removed or redirected, and documentation-updates.md lists it under Removed.
7. Exceptions. The owner approves any shorter period and records the reason in the changelog entry.
8. Where to find notices. Changelog, docs banner, in-app banner, and email to workspace admins <if the owner wants email>.

## 8. Open decisions

1. Does the owner want a formal deprecation process at all, or are one-step removals the intended practice? None of the 13 items had notice.
2. Minimum notice period for screens, MCP tools and limits.
3. Reason for rows 2 to 6 and 9 (not stated in sources): to confirm with the maintainer.
4. End date for ?legacy=1 and the missing replacement for Create brief.
5. Cluster prompt cap: 45 or 40, and whether auto-monitor has its own limit (pages 1 and 2 in section 4).
6. Whether the Published (30d) card and the sprint-table GSC and GA4 columns still exist (pages 3 and 4 in section 4).
7. Whether the old Citation Domains URL needs a redirect, and who links to it.
8. Whether to export usage data (page views for legacy routes, Recommendations and Citation Domains) before deciding any removal date. Connect PostHog or export page analytics.

## Limits

Counts and line numbers come from the saved files. The live site and the app were not opened or tested, so anything stated about current app behaviour comes from the docs only. No dates were chosen.
