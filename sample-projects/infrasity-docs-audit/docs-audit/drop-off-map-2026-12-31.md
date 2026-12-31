# Drop-off map: sign-up to first populated dashboard

Run date: 2026-12-31. Run on: the public Infrasity Content Hub docs (https://app.infrasity.com/docs), 75 Markdown pages saved in docs/. Skill: docs-drop-off-map.

## Read this first: this is a text-only map, not a measured funnel

The skill is built to run on page analytics (views, exit rate, time, next page). No analytics export, search log, or PostHog or GA4 connection was available. So:

- There are no views, carry-over percentages, exit rates or times in this file. Every such cell is marked "no data". Nothing was estimated.
- Step 2 of the skill (carry-over and the 60 percent rule) and step 3 (exit and time versus the docs median) could not be run. Step 4 (orphan and zero-view pages) could only be done from links in the text.
- What this file gives instead: the intended path, the friction points visible in the page text (each with a quoted line and its source file), ranked hypotheses with a test each, and the exact numbers to pull from PostHog or GA4 so the table can be filled in.
- The "red zone" below is a reading-based prediction of where readers are most at risk. It is a hypothesis to test, not a finding from data.

## Assumptions

1. "First populated dashboard" means the first screen in the app that shows your own numbers. The docs give two candidates, so both are tracked:
   - GEO Overview (https://app.infrasity.com/docs/geo-dashboard/overview), fed by onboarding clusters and background scans.
   - Referrals (https://app.infrasity.com/docs/performance-reporting/referrals), fed by Google Search Console and GA4. The quickstart says it "is empty until you connect" both.
2. The intended order is derived from the text. The docs give three slightly different orders (index.md, guides/set-up-your-workspace.md, getting-started/quick-start-guide.md; see friction F1). I used the order in the Set up your workspace guide for the connections, because it is the only page that lists the full chain from account to dashboards.
3. The docs, not the app, were read. Claims about app behaviour are what the docs state. I did not sign in, so none of it was tried live.
4. Page text in docs/ matched the live .md pages for the two pages I spot-checked on 2026-12-31 (quick-start-guide: 1037 words saved versus 1029 live; onboarding: 1335 versus 1329, counted with wc -w). Small differences, not checked line by line.
5. Reading effort figures are word counts from the files (wc -w, which includes Markdown and component tags), so they overstate prose slightly.

## Intended path

Pages not on the path are marked "off path". Word counts are from the files.

| Step | Page (URL) | What the reader must do | Words | Views | Carry-over | Exit rate | Time on page |
|---|---|---|---|---|---|---|---|
| 0 | /docs (index) | Pick "Sign up and onboarding" | 531 | no data | n/a | no data | no data |
| 1 | /docs/getting-started/sign-up-and-sign-in | Create account with a work email | 681 | no data | no data | no data | no data |
| 2 | /docs/getting-started/onboarding | Complete the nine-step wizard (company, themes, clusters, results, competitors, domains, prompts, finish) | 1335 | no data | no data | no data | no data |
| 3 | /docs/integrations/connect-google-search-console | Connect Search Console, pick property, Save | 602 | no data | no data | no data | no data |
| 4 | /docs/integrations/connect-ga4 | Connect GA4, pick property, Save | 503 | no data | no data | no data | no data |
| 5 | /docs/integrations/connect-blog-cms | Add Source, Detect, name, Save | 566 | no data | no data | no data | no data |
| 6 | /docs/getting-started/quick-start-guide | Create a sprint, add a topic, read Referrals, GEO Overview and a cluster page | 1037 | no data | no data | no data | no data |
| 7a | /docs/geo-dashboard/overview | Read first dashboard (citation rate, Biggest content gap) | 2242 | no data | no data | no data | no data |
| 7b | /docs/performance-reporting/referrals | Read first dashboard (clicks, sessions, AI crawler visits) | 1457 | no data | no data | no data | no data |

Success event for the whole path (in the app, not on a docs page): a user whose GEO Overview shows a last-scan date with at least one prompt checked, and whose Referrals page shows Search Console or GA4 numbers.

Off path pages that a reader on this path is likely to meet: getting-started/core-concepts-glossary (996 words, linked from index.md and in the getting-started overview), guides/set-up-your-workspace (364 words, an alternative to steps 1 to 6), guides/faq (472), settings (1670, where the Google connections live in the app).

Cumulative reading before the quickstart (index, sign-up, onboarding, three integration pages): 531 + 681 + 1335 + 602 + 503 + 566 = 4218 words. Adding the quickstart: 5255 words. At 200 words per minute that is about 21 and 26 minutes of reading, before any waiting or clicking in the app. This is a reading-time estimate from word counts, not a measured session.

## Text funnel (no percentages: none can be computed)

Bars show steps only. "RISK" marks reading-based risk, not measured loss.

```
Docs landing (/docs)                 [ no data ]
   |
Sign up and sign in                  [ no data ]   RISK: low-medium (personal email blocked)
   |
Onboarding wizard, 9 steps           [ no data ]   ##### RED ZONE 1 #####
   |                                               long, 4 steps unsaved on exit, no time stated
Connect GSC / GA4 / blog (3 pages)   [ no data ]   ##### RED ZONE 2 #####
   |                                               OAuth in an external app, no "it worked" check,
   |                                               no data delay stated
Quickstart                           [ no data ]   RISK: medium (wrong order, "ten minutes" claim)
   |
First populated dashboard            [ no data ]   RISK: medium ("sparse", "empty", no timing)
```

Predicted red zone: onboarding (step 2) and the connection pages (steps 3 to 5), in that order. See suspects.

## Friction points visible in the text

Quotes are exact and come from the file named. Line numbers are in the saved files.

**F1. Three different orders, and the quickstart is placed before the connections it depends on.**
- index.md, PathCards list: "Sign up and onboarding", then "Quickstart", then "Core concepts", then "Connect your data". The connections are last.
- guides/set-up-your-workspace.md puts them second to fourth: blog, Search Console, GA4, then "Create your first sprint".
- getting-started/quick-start-guide.md section 2 says "Referrals is empty until you connect [Google Search Console] and [GA4]." The only warning that connections are needed sits in section 2 of the page, after a section on sprints.
- A reader following the index in order reaches the Quickstart with empty dashboards and no connection made.

**F2. The "ten minutes" promise is not backed by the path.**
- index.md: "Create a sprint, add topics, and read your first dashboards in about ten minutes."
- getting-started.md: "take the quickstart for a ten-minute tour".
- The quickstart page itself states no time.
- To read first dashboards the reader needs onboarding (nine steps, a website crawl, cluster generation), and for Referrals three more connection setups. The docs state a time only for pieces: onboarding step 5 "takes about 30 seconds" and the redirect countdown "Redirecting in 8s...". Crawl, cluster generation and the full scan have no stated duration.

**F3. Onboarding is the longest and least recoverable page on the path.**
- Nine steps; steps 6 to 8 "are not saved separately: if you leave during one of them, you come back to **Cluster Dashboard**." (onboarding.md, Progress is saved and resumable).
- Google sign-in does not resume: "With **Continue with Google** you land on Content Hub first. Use the sidebar widget or the dashboard checklist to reopen the wizard." (Callout "Google sign-in does not jump straight back to the wizard").
- Two progress counters that disagree: "The sidebar counts completed steps out of nine, and the checklist counts five milestones, so the two numbers differ for the same session."
- The page documents errors for a bad domain and a failed quick evaluation. It has no text about a crawl that finds no pages, a site that blocks crawling, or no themes found. [searched onboarding.md for fail, error, no themes, nothing]
- Themes capped: "Select **up to 3**." with "You need at least one to continue." A reader with a thin site may not know what to choose (the Blind Spot and Opportunity labels are explained, but no guidance on which to pick first).

**F4. The wizard ends in a result that looks unfinished.**
- onboarding.md, Callout "Results fill in after setup": "the cluster page can look sparse for a short while after you finish." "A short while" has no number.
- Step 8: "The quick evaluation covers the first cluster only", and the full run "is generated in the background".
- clusters/auto-monitor.md: "Turning Auto-monitor on only switches the setting; it does not start a scan. New numbers appear after the next scheduled scan". No schedule is given on that page.
- clusters/cluster-detail-view.md: with no answers the page shows "a **Not tracked yet** panel", chips "**Not scanned yet** or **Tracking off**". A reader who sees this right after onboarding has no page in the getting-started set that says what it means.
- geo-dashboard/overview.md only flags "No recent scan" after more than 5 days. That is the first time a duration appears.

**F5. The connection pages have no "how do I know it worked" and no data-delay figure.**
- connect-google-search-console.md and connect-ga4.md end the steps at "Click Save", with the success text "Saved." or `Matched & saved:`. Neither says what Referrals should show next, or when.
- guides/set-up-your-workspace.md: "Search Console and GA4 data can take time to appear after the first connection. If a chart is empty right after setup, check the connection page for that source before assuming something is wrong." The connection pages do not contain a "no data yet" check, so this sends the reader in a circle.
- referrals.md: "On a site with little tracked history, this table can be empty for the default window even when the summary cards show numbers. Widen the date range before assuming the integration is broken." This is the only concrete empty-state advice, and it lives on a 1457-word page the reader reaches last.
- Data refresh needs a click: "Data refreshes when you hit **Refresh** on that page rather than updating live on every view." (both connection pages). This is easy to miss and is not in the quickstart.

**F6. Where the connection lives differs between the three integrations.**
- Search Console and GA4: "The connection lives under **Settings → Integrations → API Integrations**".
- Blog: starts in **Sources** from the sidebar, "click **Add Source**".
- Neither connection page says how to reach Settings (settings.md does: "Open it from **Settings** at the bottom of the sidebar").
- settings.md also says the **Team**, **Defaults** and **Data** tabs "show controls, but the buttons on them have no action behind them in the current app." A reader exploring Settings to find Integrations can hit these dead tabs. They are not on the path, but they are one click away from it.

**F7. The Google OAuth steps assume the right account and permissions.**
- GA4: "If the account lists no properties, for example because it lacks Admin access ... the row shows "No GA4 properties found for this account."" A fallback is given (GA4 Property ID field), but the page does not tell the reader where to find the property ID.
- Search Console: "If the account has no properties, the row says "No verified sites found for this account."" No next step is given for it, unlike GA4.
- GA4 auto-match "is looser than Search Console's ... Check the property before relying on a match." A wrong silent match would give wrong numbers on Referrals without any visible error.

**F8. Sign-up gate.**
- sign-up-and-sign-in.md: "Personal email providers are blocked on both pages." A reader evaluating with a personal Gmail fails at the first step, and the message the app shows is only documented on that page, which they will not see once blocked. index.md says "Create an account with a work email" in a link description, so there is some warning. Also getting-started.md does not mention it.
- A Google personal account sends the reader "back to the sign-up page with: This platform is for business use only." (page table). The page has no suggestion for people without a work domain.

**F9. Sprint creation is on the quickstart path but is not needed for the first dashboard.**
- quickstart section 1 (sprints, topic fields) is the first thing a new reader meets after the callout. Sprints do not feed the GEO Overview or Referrals. The quickstart puts the heaviest section (all topic fields, filters, Slack channel button) before the two dashboards the reader came for.
- guides/set-up-your-workspace.md also puts "Create your first sprint" before the GEO Overview step.

**F10. Orphans and dead ends visible from links.**
- The quickstart "New account?" callout links to Onboarding and Sign up, but not to the integration pages. The RelatedPages block at the end of the quickstart links to Onboarding, Sprints, GEO Overview and Clusters; it does not link to any of the three connection pages.
- onboarding.md RelatedPages: Sign up, GEO Overview, Clusters. No link to connections.
- So after onboarding, the only paths to connections are the index (item 4 of 4 on a card), the Set up your workspace guide, the integrations folder landing, the quickstart text in section 2, and settings.md. Reader who follows "Next" from onboarding or the quickstart never lands on a connection page unless they spot the inline links.
- Checked by grep for connect-ga4 across docs/: referenced from quick-start-guide, set-up-your-workspace, index, the two integration pages, marketing-mis-report, referrals and settings. Not referenced from onboarding.md or getting-started.md.

## Suspects

Ranked by risk from the text. With no data, the skill's rule "take the two lowest carry-over steps" cannot be applied, so these three are chosen by reading, per skill step 5 (page text in docs/, quoted).

### Suspect 1: Onboarding (https://app.infrasity.com/docs/getting-started/onboarding)

- Where a reader would stop: step 2 or step 3 of the nine, or at the hand-off after step 9. Quoted: "Steps 6 to 8 are a guided walk-through of the results and are not saved separately", and "the cluster page can look sparse for a short while after you finish."
- Hypothesis: readers leave onboarding docs without finishing the wizard, and those who finish land on a sparse GEO page and give up before the background scan fills it. Cause: length (nine steps, 1335 words), no duration for crawl or scan, no failure guidance for the crawl.
- Evidence from numbers: none available.
- Evidence from page text: quotes above; the callout "Google sign-in does not jump straight back to the wizard"; the 9 versus 5 counter mismatch.
- Test: pull the funnel from sign-up completed to onboarding step 1 to each step to "Go to Dashboard" clicked (app events), plus docs exit rate on this page. If the drop is mostly before step 4 the problem is the crawl wait or theme choice. If it is after step 9, the problem is the sparse dashboard. Also compare Google sign-in versus email users on wizard completion, since only email users are resumed.

### Suspect 2: Connection pages, as a group (Search Console, GA4, blog)

- Where a reader would stop: the end of each page at "Click Save", with no stated result. Quoted: "Search Console and GA4 data can take time to appear after the first connection." (set-up-your-workspace.md), and in connect-ga4.md "No GA4 properties found for this account." with no source for the ID.
- Hypothesis: a large share of new users never connect GA4 or Search Console, so Referrals stays empty and they conclude the product shows nothing. Cause: three separate pages, connection hidden in Settings, no verification step and no delay figure.
- Evidence from numbers: none available.
- Evidence from page text: F5, F6, F7, F10.
- Test: in the app, the share of workspaces with GSC connected and GA4 connected within 1, 7 and 30 days of sign-up, and for docs readers who visited each connection page, the share who connected within the same session. Also OAuth started versus OAuth completed versus property saved.

### Suspect 3: Quickstart (https://app.infrasity.com/docs/getting-started/quick-start-guide)

- Where a reader would stop: section 2, "Referrals is empty until you connect Google Search Console and GA4", or earlier, at section 1 with its long field list. Quoted: "**MSV (Ahrefs) & Priority**: monthly search volume and how urgent the topic is." Reading it as a new user, section 1 is a form reference, not a ten-minute task.
- Hypothesis: the quickstart is read as a feature tour, so readers leave without making the connections that fill the dashboards. Cause: order (F1), the "ten minutes" claim (F2), the sprint-first structure (F9), and no links to the connection pages in the closing block (F10).
- Evidence from numbers: none available.
- Evidence from page text: quotes above.
- Test: on the quickstart page, the click-through rate of the in-text links to the two connection pages, scroll depth, and next page after the quickstart. If scroll depth falls off in section 1 and few reach section 2, move connections up. Run it as an A/B, a version with a "Before you start: connect your data" step on top, with the metric being connections completed within 24 hours.

## Fix list, in impact order (each expected effect is a hypothesis)

1. Put one canonical order on every entry page: sign up, onboarding, connect Search Console, connect GA4, connect blog, then quickstart. Change index.md card order and the quickstart callout to match. Expected effect: fewer readers reach empty dashboards; to be tested by the connection rate in Suspect 2.
2. Add a "How you know it worked" and a time-to-data note to each of the three connection pages: what Referrals shows after Refresh, the expected delay if the docs team can confirm it with the product team, and the empty-state advice from referrals.md. Expected effect: fewer readers who connect and then think it failed.
3. Add a stated time and a state description to onboarding: how long crawl and cluster generation take, what "sparse" looks like, what Not scanned yet means, and when numbers arrive. The docs team needs to confirm the figures with the product team before publishing. Expected effect: fewer exits from the cluster page after the wizard.
4. Add failure guidance to onboarding step 2 (crawl finds nothing, site blocks crawling, no themes), as long as the product has those states. Not stated in the docs, so confirm with the product team.
5. Replace or qualify "about ten minutes" in index.md and getting-started.md, or split the quickstart into "first dashboard" and "plan a sprint". Expected effect: honest expectations, fewer readers who feel they failed the task.
6. Link the three connection pages from the end of onboarding.md and the quickstart (RelatedPages) and add the path to Settings in each integration page ("Settings is at the bottom of the sidebar").
7. Align the two progress counters or say in the sidebar widget text that nine steps and five milestones are different; surface the Google sign-in resume gap earlier than a gotcha near the end.
8. Add the missing next step to the Search Console "No verified sites found" message and say where to find the GA4 property ID.

Do not claim any of these will lift activation by a number. None can be supported without data.

## Numbers to pull from PostHog or GA4 later

The goal is to fill the table above and to join docs behaviour to app activation. Pull 30 days, top 50 docs pages, and keep the same window for the app events.

### A. Docs page metrics (PostHog web analytics or GA4), per page for the 14 pages on or near the path

Pages: /docs, /docs/getting-started, /docs/getting-started/sign-up-and-sign-in, /docs/getting-started/onboarding, /docs/getting-started/quick-start-guide, /docs/getting-started/core-concepts-glossary, /docs/integrations, /docs/integrations/connect-google-search-console, /docs/integrations/connect-ga4, /docs/integrations/connect-blog-cms, /docs/guides/set-up-your-workspace, /docs/guides/faq, /docs/geo-dashboard/overview, /docs/performance-reporting/referrals.

For each: pageviews, unique visitors, sessions that start on the page, average engaged time (GA4 "average engagement time", PostHog median time on page), exit rate, and next page (path exploration). Count .md fetches separately from HTML views, since the site serves each page as Markdown; filter or segment AI agent and crawler user agents so they do not look like readers.

Also pull, for the whole docs site: median exit rate and median time on page, so the skill's "compare with the docs median" step can be done.

### B. Path transitions

- PostHog: a Funnel insight on $pageview with URL filters in order: /docs, sign-up-and-sign-in, onboarding, connect-google-search-console, connect-ga4, quick-start-guide. Run it with the 14-day conversion window and also as a non-strict order, because readers will not follow the order shown above.
- GA4: Explore, Path exploration starting at /docs/getting-started/onboarding, forward and backward. Plus a Funnel exploration (open funnel) with the same steps.
- Compute carry-over as step N+1 views divided by step N views, and apply the 60 percent guide from the skill.

### C. App activation events (needed to anchor the funnel; names are suggestions, confirm what exists)

- Sign-up page viewed, account created (email versus Google), blocked by work-email rule (count).
- Onboarding: step N viewed for N = 1 to 9, theme count selected, "Generate clusters" clicked, quick evaluation failed, "Go to Dashboard" clicked, session abandoned (last step reached).
- Time between account created and first cluster page viewed, and between account created and the first scan having results (last-scan date set).
- Integrations: Connect clicked, OAuth returned, property saved, per Search Console and GA4; source added in Sources.
- Dashboards: first GEO Overview view with prompts checked above 0, first Referrals view with data, first Refresh click on Referrals.
- Time from sign-up to the success event defined above, as the median and 75th percentile. This is the number that tests the "ten minutes" claim.

### D. Join between docs and app

- The same anonymous ID or a UTM on docs links into the app, so a docs session can be linked to the sign-up that follows. Without it, docs exit and app activation cannot be tied together. (Whether this exists is not known to this audit.)
- Segment by entry page: sessions that start on /docs versus a deep link from search or an AI answer.

### E. Missing-page signals

- Docs site search: queries with no result clicks, especially "connect", "GA4", "no data", "empty", "scan", "how long", "work email", "gmail". Not available in this project.
- In-product or docs feedback ratings on the three connection pages and onboarding, if a widget exists. Not known.
- Support tickets tagged onboarding or integrations.

## Data gaps and limits

- No analytics: no views, exit rate, time, next page, activation or sign-up numbers. No carry-over could be calculated, and the "arithmetic matches the input" check does not apply.
- No docs search logs, ratings or tickets.
- App behaviour was not observed. Everything about the app comes from the docs text, which could differ from the live app. For example the 30 second quick evaluation and the 5 day No recent scan threshold are doc statements.
- The suspects are ranked by reading, not measured. Treat the order as a hypothesis, and expect the real red zone to move once data is in.
- Whether the docs links into the app carry UTMs or IDs is unknown.
- Only two pages were compared with the live site (word counts only). The live pages were not otherwise reviewed, and the llms.txt and sitemap files were not opened.
- Nothing was posted to the docs-gap endpoint or the MCP server; no sign-in was used.
