# Docs gap report: Infrasity Content Hub

Run date: 2026-12-31. Run on the public docs at https://app.infrasity.com/docs (75 pages saved as Markdown in `docs/`), compared with `product-brief.md`. Role: Docs Lead, folder Docs Audit.

## 1. Scope and sources opened

Question asked: what is missing from the docs, and why might a new user stall before their first dashboard fills?

Demand data: none. No tickets, search queries, analytics, ratings or sales questions were available. Every gap below is therefore judged from the user journey, the docs themselves, and competitor docs. Each gap is labelled "judgment only" or cites the docs text or a competitor URL. No counts of user demand are given because none can be computed.

Sources read in full or in part (all local, in `docs/`):
- Journey pages: `getting-started/quick-start-guide`, `getting-started/onboarding`, `getting-started/sign-up-and-sign-in`, `getting-started.md`, `index.md`.
- Setup pages: `integrations/connect-google-search-console`, `integrations/connect-ga4`, `integrations/connect-blog-cms`, `guides/set-up-your-workspace`, `settings.md`.
- First-dashboard pages: `geo-dashboard/overview`, `geo-dashboard/clusters`, `geo-dashboard/clusters/auto-monitor`, `geo-dashboard/clusters/managing-prompts`, `geo-dashboard/engines`, `geo-dashboard/filters-and-date-ranges`.
- Support pages: `guides/faq`, `guides/when-the-docs-dont-have-the-answer`, `mcp-integrations/faq-and-troubleshooting`, `guides/weekly-ai-visibility-review`, `guides/close-a-content-gap`.
- Searched by keyword across all pages (changelog excluded unless stated): invite, role, seat, pricing or quota, schedule or cadence, delete account, rate limit, error or stuck, country or region, public API, other MCP clients.
- Live site, read-only fetch: `https://app.infrasity.com/docs/sitemap.xml` (75 `<loc>` entries, matches the 75 local files) and `https://app.infrasity.com/docs/llms.txt` (HTTP 200, opening text read).

Other pages in the inventory were not read line by line. Their type and word count come from the files; their quality is not judged here.

## 2. Page inventory

75 pages. Type is inferred from the page content and URL, not stated by the site. The site shows no last-updated date on any page; the only dated record is `changelog` (monthly entries, December 2026 newest). Counts by inferred type: reference 46, how-to 14, landing 5, concept 5, changelog 2, troubleshooting or FAQ 2, quickstart 1.

| URL | Title | Type (inferred) | Words | Last updated |
|---|---|---|---|---|
| https://app.infrasity.com/docs | Infrasity Content Hub | landing | 531 | not shown |
| https://app.infrasity.com/docs/changelog | Changelog | changelog | 7246 | not shown |
| https://app.infrasity.com/docs/content-planning | Overview | reference | 114 | not shown |
| https://app.infrasity.com/docs/content-planning/calendar | Calendar | reference | 479 | not shown |
| https://app.infrasity.com/docs/content-planning/chat | Chat | reference | 325 | not shown |
| https://app.infrasity.com/docs/content-planning/checklist | Checklist | reference | 726 | not shown |
| https://app.infrasity.com/docs/content-planning/cluster-mapping | Cluster Mapping | reference | 1236 | not shown |
| https://app.infrasity.com/docs/content-planning/dashboard | Dashboard | reference | 931 | not shown |
| https://app.infrasity.com/docs/content-planning/freshness | Freshness | reference | 966 | not shown |
| https://app.infrasity.com/docs/content-planning/scope | Scope | reference | 801 | not shown |
| https://app.infrasity.com/docs/content-planning/sprint-insights | Sprint Insights | reference | 593 | not shown |
| https://app.infrasity.com/docs/content-planning/sprints | Sprints | reference | 3290 | not shown |
| https://app.infrasity.com/docs/content-planning/sprints/analytics | Analytics | reference | 916 | not shown |
| https://app.infrasity.com/docs/content-planning/sprints/clusters | Clusters | reference | 630 | not shown |
| https://app.infrasity.com/docs/content-planning/sprints/meta-checks | Meta Checks | reference | 813 | not shown |
| https://app.infrasity.com/docs/content-planning/sprints/reddit | Reddit | reference | 583 | not shown |
| https://app.infrasity.com/docs/content-planning/topics | Topics | reference | 730 | not shown |
| https://app.infrasity.com/docs/dev-intelligence/agent-analytics | Agent Analytics | reference | 592 | not shown |
| https://app.infrasity.com/docs/dev-intelligence/agent-benchmark | Agent Benchmark | reference | 703 | not shown |
| https://app.infrasity.com/docs/dev-intelligence/agent-citations | Agent Citations | reference | 582 | not shown |
| https://app.infrasity.com/docs/dev-intelligence/citation-check | Citation Check | reference | 547 | not shown |
| https://app.infrasity.com/docs/dev-intelligence/install-keys | Install & Keys | how-to | 859 | not shown |
| https://app.infrasity.com/docs/dev-intelligence/overview | Overview | concept | 431 | not shown |
| https://app.infrasity.com/docs/documentation-updates | Documentation updates | changelog | 342 | not shown |
| https://app.infrasity.com/docs/geo-dashboard/aeo-audit | AEO Audit | reference | 502 | not shown |
| https://app.infrasity.com/docs/geo-dashboard/aeo-audit/confidence-validation | Confidence Validation | reference | 1081 | not shown |
| https://app.infrasity.com/docs/geo-dashboard/aeo-audit/docs-audit | Docs Audit | reference | 908 | not shown |
| https://app.infrasity.com/docs/geo-dashboard/aeo-audit/domain-wide-audit | Domain-Wide Audit | reference | 1633 | not shown |
| https://app.infrasity.com/docs/geo-dashboard/aeo-audit/single-page-audit | Single Page Audit | reference | 1056 | not shown |
| https://app.infrasity.com/docs/geo-dashboard/all-prompts | All Prompts | reference | 1663 | not shown |
| https://app.infrasity.com/docs/geo-dashboard/citation-domains | Sources | reference | 1484 | not shown |
| https://app.infrasity.com/docs/geo-dashboard/clusters | Clusters | reference | 591 | not shown |
| https://app.infrasity.com/docs/geo-dashboard/clusters/auto-monitor | Auto-Monitor | how-to | 535 | not shown |
| https://app.infrasity.com/docs/geo-dashboard/clusters/cluster-detail-view | Cluster Detail View | reference | 1183 | not shown |
| https://app.infrasity.com/docs/geo-dashboard/clusters/creating-deleting-clusters | Creating & Deleting Clusters | how-to | 648 | not shown |
| https://app.infrasity.com/docs/geo-dashboard/clusters/managing-prompts | Managing Prompts | how-to | 1199 | not shown |
| https://app.infrasity.com/docs/geo-dashboard/competitors | Competitors | reference | 992 | not shown |
| https://app.infrasity.com/docs/geo-dashboard/content-map | Content Map | reference | 1166 | not shown |
| https://app.infrasity.com/docs/geo-dashboard/distribution | Distribution | reference | 1251 | not shown |
| https://app.infrasity.com/docs/geo-dashboard/engines | Engines | reference | 1017 | not shown |
| https://app.infrasity.com/docs/geo-dashboard/filters-and-date-ranges | Filters & Date Ranges | reference | 1202 | not shown |
| https://app.infrasity.com/docs/geo-dashboard/listicles | Listicles | reference | 1114 | not shown |
| https://app.infrasity.com/docs/geo-dashboard/overview | Overview | concept | 2242 | not shown |
| https://app.infrasity.com/docs/geo-dashboard/prompt-detail | Prompt Detail | reference | 1706 | not shown |
| https://app.infrasity.com/docs/geo-dashboard/publication-tracker | Publication Tracker | reference | 1067 | not shown |
| https://app.infrasity.com/docs/geo-dashboard/reddit-threads | Reddit Threads | reference | 990 | not shown |
| https://app.infrasity.com/docs/getting-started | Overview | landing | 51 | not shown |
| https://app.infrasity.com/docs/getting-started/core-concepts-glossary | Core Concepts & Glossary | concept | 996 | not shown |
| https://app.infrasity.com/docs/getting-started/onboarding | Onboarding | how-to | 1335 | not shown |
| https://app.infrasity.com/docs/getting-started/quick-start-guide | Quick Start Guide | quickstart | 1037 | not shown |
| https://app.infrasity.com/docs/getting-started/sign-up-and-sign-in | Sign up and sign in | how-to | 681 | not shown |
| https://app.infrasity.com/docs/guides | Overview | landing | 32 | not shown |
| https://app.infrasity.com/docs/guides/close-a-content-gap | Close a content gap | how-to | 424 | not shown |
| https://app.infrasity.com/docs/guides/faq | FAQ | troubleshooting/FAQ | 472 | not shown |
| https://app.infrasity.com/docs/guides/set-up-your-workspace | Set up your workspace | how-to | 364 | not shown |
| https://app.infrasity.com/docs/guides/weekly-ai-visibility-review | Weekly AI visibility review | how-to | 453 | not shown |
| https://app.infrasity.com/docs/guides/when-the-docs-dont-have-the-answer | When the docs don't have the answer | reference | 643 | not shown |
| https://app.infrasity.com/docs/integrations | Overview | landing | 32 | not shown |
| https://app.infrasity.com/docs/integrations/connect-blog-cms | Connect Your Blog / CMS Source | how-to | 566 | not shown |
| https://app.infrasity.com/docs/integrations/connect-ga4 | Connect GA4 | how-to | 503 | not shown |
| https://app.infrasity.com/docs/integrations/connect-google-search-console | Connect Google Search Console | how-to | 602 | not shown |
| https://app.infrasity.com/docs/mcp-integrations/available-tools | Available Tools | reference | 1801 | not shown |
| https://app.infrasity.com/docs/mcp-integrations/connecting-claude-desktop | Connecting Claude Desktop | how-to | 399 | not shown |
| https://app.infrasity.com/docs/mcp-integrations/faq-and-troubleshooting | FAQ & Troubleshooting | troubleshooting/FAQ | 558 | not shown |
| https://app.infrasity.com/docs/mcp-integrations/overview | Overview | concept | 510 | not shown |
| https://app.infrasity.com/docs/mcp-integrations/security-and-access | Security & Access | concept | 547 | not shown |
| https://app.infrasity.com/docs/performance-reporting | Overview | landing | 41 | not shown |
| https://app.infrasity.com/docs/performance-reporting/content-freshness-audit-report | Freshness Audit | reference | 316 | not shown |
| https://app.infrasity.com/docs/performance-reporting/marketing-mis-report | Marketing MIS | reference | 794 | not shown |
| https://app.infrasity.com/docs/performance-reporting/referrals | Referrals | reference | 1457 | not shown |
| https://app.infrasity.com/docs/performance-reporting/reports | Reports | reference | 488 | not shown |
| https://app.infrasity.com/docs/performance-reporting/sources | Sources | reference | 1338 | not shown |
| https://app.infrasity.com/docs/performance-reporting/sprint-performance-report | Sprint Performance | reference | 423 | not shown |
| https://app.infrasity.com/docs/settings | Settings | reference | 1670 | not shown |
| https://app.infrasity.com/docs/settings/notifications | Notifications & Alerts | how-to | 689 | not shown |

Note on the inventory: only 2 of 75 pages are troubleshooting type, and one of those covers MCP only. The only dated trail is the changelog.

## 3. Job list and coverage

Jobs a new user must do, based on the product brief (not on the nav). Status: covered, thin, contradicted, missing.

| # | Job | Status | Page(s) | Why this status |
|---|---|---|---|---|
| 1 | Understand what the product is and its vocabulary | covered | https://app.infrasity.com/docs/getting-started/core-concepts-glossary, https://app.infrasity.com/docs | Glossary and landing page exist. |
| 2 | Create an account with a work email | covered | https://app.infrasity.com/docs/getting-started/sign-up-and-sign-in | Fields, error messages and the personal-email block are listed. |
| 3 | Run the onboarding wizard | covered | https://app.infrasity.com/docs/getting-started/onboarding | All nine steps, resume behaviour, Google sign-in gotcha. |
| 4 | Know what state onboarding leaves you in (is monitoring on, when do numbers appear) | contradicted | https://app.infrasity.com/docs/getting-started/onboarding vs https://app.infrasity.com/docs/geo-dashboard/clusters | Onboarding says the wizard "activates monitoring". The Clusters page says a new cluster "starts with no prompts and Auto-monitor off" and that only active clusters are scanned. Neither page says whether wizard-made clusters are on. See gap G3. |
| 5 | Know how long until the dashboard fills and how often it refreshes | thin | https://app.infrasity.com/docs/getting-started/onboarding, https://app.infrasity.com/docs/geo-dashboard/clusters/auto-monitor | Only "a short while" and "the next scheduled scan". No duration, no cadence outside the changelog. See G1. |
| 6 | Follow one ordered setup path from sign-up to filled dashboards | thin | https://app.infrasity.com/docs/guides/set-up-your-workspace | The path exists but sits under Guides and no page links to it (see G4). |
| 7 | Connect Google Search Console | covered | https://app.infrasity.com/docs/integrations/connect-google-search-console | Steps, auto-match, reconnect, write access. No failure cases (G5). |
| 8 | Connect GA4 | covered | https://app.infrasity.com/docs/integrations/connect-ga4 | Steps, manual property ID fallback, reconnect. |
| 9 | Connect the blog or CMS | covered | https://app.infrasity.com/docs/integrations/connect-blog-cms | Detect, feed fallback, JS badge, sync frequency. |
| 10 | Verify a connection worked and data arrived | thin | https://app.infrasity.com/docs/guides/set-up-your-workspace | One callout: data "can take time", no duration, no check. See G2, G5. |
| 11 | Create a first sprint and add topics | covered | https://app.infrasity.com/docs/getting-started/quick-start-guide, https://app.infrasity.com/docs/content-planning/sprints | Fields and flow described. |
| 12 | Read the first GEO overview | covered | https://app.infrasity.com/docs/geo-dashboard/overview | Long, detailed page. |
| 13 | Add prompts and competitors | covered | https://app.infrasity.com/docs/geo-dashboard/clusters/managing-prompts | 40 per cluster and 100 per batch limits stated. No guidance on what makes a good prompt (G7). |
| 14 | Diagnose an empty or stale dashboard | missing | none | No page. Hints are scattered across about six pages (G2). |
| 15 | Add teammates and set roles | thin | https://app.infrasity.com/docs/settings | The Team tab is documented as not wired up. How teammates join (matching email domain) is in the sign-up page only. See G6. |
| 16 | Understand plan limits, quotas and scan allowances | missing | none | Only per-cluster limits (40 prompts, 3 themes) appear. See G8. |
| 17 | Set up alerts and the Slack report | covered | https://app.infrasity.com/docs/settings/notifications | |
| 18 | Produce reports and exports | covered | https://app.infrasity.com/docs/performance-reporting/reports | Export CSV on GEO pages is mentioned in Settings. |
| 19 | Connect an AI assistant over MCP | thin | https://app.infrasity.com/docs/mcp-integrations/connecting-claude-desktop | Only Claude Desktop has steps. Other clients: "should work the same way" (G10). |
| 20 | Know which engines are tracked | contradicted | https://app.infrasity.com/docs/geo-dashboard/engines vs https://app.infrasity.com/docs/index and llms.txt | Engines page: four by default, three more only if Infrasity switches them on. llms.txt, which the site serves to AI agents, says it tracks all seven. See G9. |
| 21 | Install the agent tracker on your docs | covered | https://app.infrasity.com/docs/dev-intelligence/install-keys | Code and Cloudflare Worker paths. |
| 22 | Act on a gap and verify the result | covered | https://app.infrasity.com/docs/guides/close-a-content-gap | Sets honest expectations about delay. |
| 23 | Revoke access, export or delete data | thin | https://app.infrasity.com/docs/mcp-integrations/faq-and-troubleshooting, https://app.infrasity.com/docs/settings | Revoking MCP is covered. Settings Data tab buttons do nothing and the docs say so. No account deletion path. |

Totals from the table: covered 13, thin 6, contradicted 2, missing 2 (23 jobs, three more than the 12 to 20 the skill suggests; kept because each maps to a statement in the brief).

## 4. Ranked gaps

Score = impact (1 to 3) x severity (blocks first success 3, slows 2, cosmetic 1). Evidence column quotes the docs or names competitor pages opened (section 6). "Judgment only" means no external signal exists.

| Rank | ID | Gap | Status | Evidence | Impact | Severity | Score |
|---|---|---|---|---|---|---|---|
| 1 | G1 | No stated time to first data and no stated scan cadence on any setup page | thin | Onboarding: "the cluster page can look sparse for a short while". Auto-monitor: "New numbers appear after the next scheduled scan". Overview: "scheduled scans". The only cadence is "daily GEO run" in `changelog` (November and August 2026 entries). Competitors state it: Peec "first AI visibility insights within 24 hours" and runs prompts "daily"; Otterly "first results typically appear in a couple of minutes" then "every day". Quickstart and landing page promise "about ten minutes" but that covers the tour, not data. | 3 | 3 | 9 |
| 2 | G2 | No "my dashboard is empty" troubleshooting page | missing | Empty-state hints are scattered: `guides/set-up-your-workspace` callout, `performance-reporting/referrals` ("Empty table on a fresh site"), `content-planning/sprints` ("Metric cells show `-`"), `geo-dashboard/engines` ("A question mark"), `geo-dashboard/all-prompts` ("Not scanned yet"), `geo-dashboard/clusters/auto-monitor` (no scan until next schedule). No page ties symptoms to causes. Only 2 of 75 pages are troubleshooting. Judgment only on how often users hit it. | 3 | 3 | 9 |
| 3 | G3 | Onboarding and Clusters pages disagree or leave open whether wizard-created clusters are being monitored | contradicted | Onboarding step 4: "sets up tracking, and activates monitoring". Clusters: "A new cluster starts with no prompts and Auto-monitor off. Add prompts and turn Auto-monitor on before expecting any numbers." Auto-monitor: "Turning Auto-monitor on only switches the setting; it does not start a scan." These may be consistent, but a reader cannot tell. | 3 | 3 | 9 |
| 4 | G4 | Setup path is split and the one ordered guide is orphaned | thin | The brief says setup is sign up, wizard, connect Search Console, GA4 and blog, then a sprint. Onboarding contains no integration step. `getting-started.md` links only sign-up, onboarding, quickstart and glossary. `guides/set-up-your-workspace` holds the full path, and a search of `docs/` finds no inbound link to it other than the Guides section list. The Quickstart starts with Sprints, which are empty without data, and mentions Search Console and GA4 only inside the Referrals section. The landing page does have a "Connect your data" card. | 3 | 2 | 6 |
| 5 | G5 | Integration pages have no failure cases or verification step | thin | GSC and GA4 pages cover "no properties" and Reconnect but not: OAuth consent errors, picking the wrong property, how long data takes, how to confirm it is flowing. Set-up guide says data "can take time" with no figure. Judgment only. | 2 | 3 | 6 |
| 6 | G6 | No teammate invite or roles page | thin | `settings`: Team tab buttons "do nothing", sample members are fixed. Domain-based joining appears only in the sign-up page table. Otterly documents "invite members by email" (https://help.otterly.ai/what-is-otterly.ai). | 2 | 2 | 4 |
| 7 | G7 | No guidance on writing or choosing prompts | thin | Onboarding generates prompts with AI. Managing Prompts covers the mechanics (one per line, 40 per cluster) but not intent, phrasing, number to start with, or country and region. A search for "country", "region" and "locale" finds no GEO page. Peec has a full page and a first task ("Add your first 10 prompts"): https://docs.peec.ai/quickstart-guide, https://docs.peec.ai/setting-up-your-prompts. | 2 | 2 | 4 |
| 8 | G8 | No plans, limits or allowances page | missing | Per-feature limits are stated (3 themes, 40 prompts per cluster, 100 per batch) but nothing on plan, scan volume, cluster count or user count. Pricing was not provided to this audit, so whether a plan exists is not verified. Peec documents prompt limits per plan (https://docs.peec.ai/setting-up-your-prompts, "Manage prompt limits"). | 2 | 2 | 4 |
| 9 | G9 | Engine count is stated differently in different places | contradicted | `llms.txt` and `index` lead with seven engines. `engines`, `overview` and `filters-and-date-ranges` say four by default, extra three switched on per company by Infrasity, and Google AI Mode is "Coming soon". A new user expecting Copilot and Grok will see them missing. | 2 | 2 | 4 |
| 10 | G10 | MCP setup documented for one client only | thin | `mcp-integrations/faq-and-troubleshooting`: other clients "should work the same way". Zero mentions of Cursor, Claude Code, VS Code or Windsurf in `docs/`. Judgment only. | 2 | 1 | 2 |
| 11 | G11 | No statement of programmatic access (REST, CLI, SDK) | missing | The brief says the docs describe none. A search of `docs/` finds no page that says so. Peers publish APIs: Otterly https://docs.otterly.ai/introduction and Scrunch https://developers.scrunch.com/ appeared in search results but were not opened, so treat them as leads only. Judgment only. | 1 | 1 | 1 |
| 12 | G12 | No last-updated date on pages | missing | No page shows one; `llms.txt` tells readers to "check the changelog when a page and the app disagree". Judgment only. | 1 | 1 | 1 |

Gaps G1 to G3 tie on 9. Order within the tie follows the journey (timing, then diagnosis, then state).

## 5. Top 5 gap briefs

### Brief 1 (G1): "When will my dashboard fill?" section

- Page: fix `getting-started/onboarding` (new section after "Results fill in after setup") and `geo-dashboard/clusters/auto-monitor`; add a one-line statement to `getting-started/quick-start-guide`.
- Reader: a new admin who has just finished the wizard and is staring at a sparse cluster page.
- The one task it teaches: know exactly how long to wait for first results and how often numbers refresh afterwards.
- Evidence: the exact wording quoted in G1; Peec and Otterly state time to first data and cadence. The changelog is the only place that says "daily".
- Contents the product team must supply: time of the first full run, scan cadence, what "No recent scan" (more than 5 days) means for a new account, where to see the last scan date. The docs cannot answer these; no one has confirmed them.
- Effort: S.

### Brief 2 (G2): New troubleshooting page "My dashboard is empty or stale"

- Page: create `getting-started/troubleshooting-first-dashboard` (or under Guides) and link it from the Quickstart, Onboarding and the FAQ.
- Reader: a new user whose Referrals, GEO Overview or Sprint metrics show a dash, a question mark, or no data.
- The one task it teaches: map the symptom you see to its cause and the one fix.
- Evidence: the six scattered hints listed in G2; only 2 of 75 pages are troubleshooting.
- Table to build, using docs text already present: Referrals empty (GSC or GA4 not connected, or window too narrow); Sprint metrics `-` (GSC or GA4 missing); prompt shows "?" (no recent scan); "Not scanned yet" (Auto-monitor off or new prompt); cluster "Not tracked yet" (Auto-monitor off); overview "No recent scan" (over 5 days); cluster over 40 prompts cannot be turned on; Scan health pill with N issues.
- Effort: M.

### Brief 3 (G3): Settle and state what onboarding leaves switched on

- Page: fix `getting-started/onboarding` step 4 and the Clusters "Active and inactive" section.
- Reader: a user deciding whether they have to do anything after "You're all set".
- The one task it teaches: confirm your wizard-created clusters are active, and turn them on if not.
- Evidence: the three quotes in G3.
- Needs a product answer first: are wizard clusters created with Auto-monitor on? Then add one sentence in both places and a "check" step (cluster menu shows "Turn Auto-monitor off"). If they are off, onboarding must stop saying monitoring is active.
- Effort: S.

### Brief 4 (G4): One ordered "first day" path

- Page: fix `getting-started.md` and the Quickstart, and move or link `guides/set-up-your-workspace` into Getting Started.
- Reader: a new user who has just signed up and needs to know what to do after the wizard.
- The one task it teaches: complete the sequence wizard, GSC, GA4, blog, then first sprint, in that order, with a check after each.
- Evidence: G4 text. Competitor comparison: Peec's quickstart is four numbered steps with one stated task each (https://docs.peec.ai/quickstart-guide).
- Also reconcile the "about ten minutes" promise (landing page, Quickstart, Sprints glossary term) with what is actually achievable in ten minutes.
- Effort: S.

### Brief 5 (G5): Failure cases and a check on GSC and GA4 pages

- Page: fix `integrations/connect-google-search-console` and `integrations/connect-ga4`.
- Reader: a user who clicked Connect and still sees empty Referrals.
- The one task it teaches: confirm the connection delivers data, and fix the common reasons it does not.
- Evidence: the pages' current sections (no failure section); the set-up callout "can take time".
- Sections to add: how to check (Refresh on Referrals, which tile to expect first), wrong or no property, an account without access, expected delay (needs a product answer), when to Reconnect.
- Effort: M.

## 6. Competitor URLs opened

Competitors were not given. The brief names none. Three comparable products with public docs were found by web search, and pages were then opened directly:

1. Peec AI (AI visibility tracking)
   - https://docs.peec.ai/quickstart-guide (opened as Markdown). States setup "takes less than 10 minutes" and "first AI visibility insights within 24 hours", runs prompts "daily", gives one task per step ("Add your first 10 prompts", "Add 3 to 4 competitors").
   - https://docs.peec.ai/setting-up-your-prompts (opened as Markdown). Covers writing prompts, topics, location, CSV upload, prompt discovery, plan prompt limits.
2. OtterlyAI (AI search monitoring and GEO)
   - https://help.otterly.ai/what-is-otterly.ai (opened). Lists six getting-started steps, states "first results typically appear in a couple of minutes or sometimes longer", monitoring "every day", country context per prompt, GEO Audit as step 6, team invite by email.
3. Profound (AI visibility platform)
   - https://docs.tryprofound.com/projects/getting-started (opened; redirected to https://docs.profound.com/projects/getting-started.md). This is a getting-started guide for its Projects feature, five numbered steps ending in team sharing. It covers a different workflow from Infrasity's first dashboard, so it is a weaker comparison; it is used only for its pattern of numbered steps with a share step.

Seen in search output only, not opened (leads, not evidence): https://docs.otterly.ai/introduction, https://developers.scrunch.com/, https://docs.peec.ai/api/introduction.

Jobs competitors cover that Infrasity docs do not (from the pages opened): a stated time to first data (Peec, Otterly); a stated run cadence (Peec, Otterly); a first task with a number (Peec); country or location per prompt (Peec, Otterly); a documented team invite (Otterly); plan limits (Peec). Jobs where Infrasity docs are stronger than the pages opened: detailed explanation of what every dashboard element means, noise vs real change in citation rate, and honest notes on settings that are not wired up.

## 7. Not verified

- Whether the docs match the live app: no sign-in was done, no screenshot or flow was tested. Several claims (for example the "not wired up" Team tab) are as stated by the docs.
- Actual time to first data and scan cadence: not stated by the docs and not measurable here.
- Whether wizard-created clusters have Auto-monitor on: not stated; G3 is a docs inconsistency, not a confirmed product bug.
- Pricing, plan limits and whether paid tiers exist: not provided.
- Number of users hitting any gap: no tickets, search or analytics data. Impact scores are judgment only.
- Whether any page links to `guides/set-up-your-workspace` in the site navigation or sidebar: the saved Markdown has no nav. Only in-page links were searched (none found). The Guides section list probably links it.
- The 75 types in the inventory are inferred; they are not labelled by the site.
- Competitor pages: only the pages in section 6 were opened. Plans, pricing and other pages of those sites were not read. Search results gave leads that were not opened.
- Pages not read line by line (about 55 of 75, mainly the GEO Dashboard, Content Planning, Performance and Dev Intelligence reference pages): gaps inside them are not assessed.

## What to export or connect to turn judgment into evidence

- Docs search logs (queries with zero results) and page analytics from the docs host.
- Support tickets or sales questions from the onboarding period, tagged by topic.
- The in-app support or Slack questions for new accounts.
- PostHog or any product analytics showing time from sign-up to first citation rate and drop-off by onboarding step.
- The docs-gap reports (GitHub issues labelled `docs-gap`), which count repeat questions by comment count.
