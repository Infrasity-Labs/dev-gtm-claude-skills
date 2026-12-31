# First-run test: Quick Start Guide (paper walkthrough)

Run on: the public Infrasity Content Hub docs, 2026-12-31. Pages covered: getting-started/quick-start-guide, onboarding, sign-up-and-sign-in, plus the getting-started overview. Every verdict below is UNRUN. The product needs an account and I did not sign in, post anything or call the MCP endpoint. Product claims are limited to what the docs state.

## Environment
- OS, architecture, runtimes: not applicable. The product is a web app (app.infrasity.com); the docs describe no CLI, SDK or API. Assumed setup: a current desktop browser, a company email address (not a personal one) and, for sections 2 and 3, a site connected to Google Search Console and GA4.
- Start time: not measured (paper walkthrough).
- Checks done: all 17 internal link targets on the quickstart resolve to a file in docs/ and both anchors resolve (counted with a script). The live .md of the quickstart matches the saved file apart from the title line and blank lines. The live HTML pages for the quickstart, onboarding and sign-up returned HTTP 200, as did /docs/llms.txt. Nothing else on the live site was opened.

## Step log
The quickstart itself has no numbered commands. It has four sections of reading and clicking and points to Onboarding. The reader's real path is sign up, onboarding, then the four sections. Time is "not measured" and result is "unrun" for every row.

| # | Step (page) | Expected per page | Actual | Time | Result |
|---|---|---|---|---|---|
| 0a | Open Create your Infrasity account (sign-up page) | Page with Continue with Google or First Name, Last Name, Email, Password | Not observed | not measured | unrun |
| 0b | Sign up with a work email, password of at least 6 characters, click Create your account | Signed in immediately; personal domains blocked with "Please use your work or company email to sign up." | Not observed | not measured | unrun. Predicted fail for anyone with only a personal email. The block is documented, but the quickstart never says it. |
| 0c | Run Onboarding (quickstart callout "New account?") | Nine steps, ending at the first cluster's GEO page | Not observed | not measured | unrun |
| 0c.1 | Company Info | Name and website; domain cleaned | Not observed | not measured | unrun |
| 0c.2 | Analyzing Website | Four stages | Not observed | not measured | unrun. No duration given for this stage. |
| 0c.3 | Select Themes | Choose 1 to 3 themes | Not observed | not measured | unrun |
| 0c.4 | Generating Clusters | Four stages | Not observed | not measured | unrun. No duration given. |
| 0c.5 | Cluster Dashboard | Quick evaluation, "about 30 seconds" | Not observed | not measured | unrun. The only duration in the flow, as reported by the page. |
| 0c.6 to 0c.9 | Competitors, Citation Domains, All Prompts, Ready | Finish Setup; redirect countdown from 8s | Not observed | not measured | unrun |
| 1a | Sprints: open Content Sprints list | Cards with Current Cycle, Completed or Pending, filters, New Sprint, Choose Slack channel | Not observed | not measured | unrun. The sprints page lists a further status, Upcoming, that the quickstart omits (minor). |
| 1b | Click New Sprint and set a date range | Create New Sprint panel | Not observed | not measured | unrun. Sprint Name, Start Date and End Date are required, but the quickstart says only "set its date range". |
| 1c | Open the sprint, click Add Topic (or Import from Blog) | Add Topic panel | Not observed | not measured | unrun |
| 1d | Fill in the topic and save | Fields listed on the page | Not observed | not measured | unrun. Predicted stall: required fields are not named (Focused Keyword and Sprint are required; saving Published needs a Published URL). There is no Save step at all. |
| 1e | Meta Checks tab | Checks indexing, slug, meta tags of published posts | Not observed | not measured | unrun |
| 2 | Referrals: compare periods, check Top Referrers | A populated dashboard | Not observed | not measured | unrun. Quickstart says it is empty until GSC and GA4 are connected, but gives no steps. Predicted fail on a brand new account. |
| 3 | GEO Overview: read filters, highlight cards, KPIs | Summary, Strongest cluster, Citation rate etc. | Not observed | not measured | unrun. Depends on the background scan, which the Onboarding page says "can look sparse for a short while". |
| 4 | Cluster page: Prompt health, Manage prompts, Add prompts, Auto-monitor | Per-cluster view | Not observed | not measured | unrun. The Auto-monitor line is garbled (S1 below). |

## Stalls
No stalls were observed; none could be. All are predicted, not observed, from the pages named. Minute: n/a, paper walkthrough. Ordered by likely time lost (estimated by reading, not measured).

| ID | Where | Symptom (predicted, not observed) | Evidence | Page edit |
|---|---|---|---|---|
| S1 | Quickstart, start | A reader following in order reaches section 1 on a new account and has no company: onboarding.md says "Every Content Hub page redirects there until you have one." The callout says "run Onboarding first" but the page gives no sign-up step and no time for onboarding. | onboarding.md "Who sees it" | Make "Before you start" a numbered prerequisite list (fix 1). |
| S2 | Quickstart, section 2 | Referrals is empty and the cluster of work to fill it (connect GSC, connect GA4) is only a pair of links at the end of the section. The same page says it is empty "until you connect" them. | connect-google-search-console.md: "Without this connection, Referrals has no search performance to display." | Move to prerequisites, add steps (fix 2). |
| S3 | Quickstart, section 3 and 4 | Overview or cluster page looks sparse right after onboarding because the full scan runs in the background. The quickstart does not warn about this. | onboarding.md callout "Results fill in after setup" | Add a note (fix 3). |
| S4 | Quickstart, section 1 | Reader cannot finish "plan work": no Save step and no required fields named, no sprint name. | sprints.md "Creating a sprint" and "Adding a topic" tables | Add numbered steps (fix 4). |
| S5 | Quickstart, section 4, last bullet | Garbled markup: the bullet reads `**Auto-monitor*&#x2A; is in the &#x2A;*...** menu` so bold does not render and the reader may not find the menu item. | Quickstart source line; auto-monitor.md says "click the `...` menu" and the item is **Turn Auto-monitor on** or **off** | Fix 5. |
| S6 | Quickstart, section 2 | "AI crawlers ... are visiting your pages" is misleading. Referrals Top Referrers counts sessions that arrive from AI assistants (GA4 source matching chatgpt, perplexity etc.). Crawler visits are in Dev Intelligence agent analytics. A reader looks for crawler hits and does not find them. | referrals.md "Top Referrers"; agent-analytics.md | Fix 6. |
| S7 | Sign-up | Reader with a personal email is blocked at sign-up (Gmail, Yahoo, etc.) and the quickstart does not say so. | sign-up-and-sign-in.md "Work email only" | Prerequisite in fix 1. |

## Consistency issues
1. Time promise. The quickstart page itself makes no time promise. Other pages do: getting-started overview "a ten-minute tour", docs home "Create a sprint, add topics, and read your first dashboards in about ten minutes", sprints.md glossary "get your first sprint running in under 10 minutes". The quickstart describes the quickstart as a tour (read), not as "create a sprint", so these three descriptions do not match each other or the page.
2. Status names. Quickstart: "Suggested, Outline, Writing, In Review, Published". Sprints page: Suggested By Infrasity, Topic Approved By Client, Outline Stage, Writing Stage By Infrasity, Added Feedback, In Review By Client, Rejected By Client, Final Draft Approved by Client, Published (nine values, with "Client" replaced by the company name). The labels on screen will not match the quickstart.
3. Sprint filters: the quickstart lists Current Cycle, Completed, Pending. The sprints page also lists Upcoming and Added Feedback.
4. Field names: the quickstart says "Content Hub tags & Sprint"; the sprints page names the field **Content Hub** (comma-separated tags), and the table column is **Hub**. "Content Hub tags" appears nowhere else in docs/.
5. Step order: the quickstart's four sections go Sprints, Referrals, GEO, Cluster. The sign-up page's "Where you land afterwards" sends a new user to GEO onboarding, and onboarding creates clusters, so the first thing a new user sees is the GEO area, not Sprints.
6. Onboarding counts: sidebar shows "N of 9" and the dashboard checklist shows "N of 5"; the Onboarding page explains this itself, so this is not an issue.
7. Referrals: quickstart says GSC and GA4 data "to show clicks, positions, sessions and ... AI crawlers" (see S6).
8. Links: all internal links resolve. The RelatedPages blocks on the page use escaped quotes in the saved Markdown (rendering, not content); not checked on the rendered page.
9. Screenshots: not checked (image files not downloaded).

## Total time versus promise
Not measured. Nothing was run. First step that would block a cold reader: step 0b if they use a personal email (documented block), otherwise section 2 (Referrals is empty until GSC and GA4 are connected, and the quickstart gives no steps for that). Reported, not measured: the docs say "about ten minutes" (docs home, getting-started overview, sprints glossary); the onboarding page says the first quick evaluation "takes about 30 seconds". No page gives a time for the full flow, including site crawl, cluster generation and the background scan.

## Replacement text
Fix 1 (S1, S7): replace the "New account?" callout with:

> ### Before you start
> 1. Sign up at Create your Infrasity account with a work email (Gmail, Yahoo, Outlook and other personal addresses are blocked). See [Sign up and sign in](/getting-started/sign-up-and-sign-in).
> 2. Run [Onboarding](/getting-started/onboarding). It asks for your company name and website, then builds your first clusters. Sections 3 and 4 below read from them.
> 3. For section 2 (Referrals), connect [Google Search Console](/integrations/connect-google-search-console) and [GA4](/integrations/connect-ga4).

Fix 2 (S2): in section 2 replace the last paragraph with "Referrals is empty until Google Search Console and GA4 are connected. Do that first, under Settings, then Integrations (see the two connect pages). See [Referrals](/performance-reporting/referrals) for the full page breakdown."

Fix 3 (S3): add to the end of section 3: "Right after onboarding, only a quick sample has been evaluated. The full run across all engines continues in the background, so numbers can look sparse for a short while."

Fix 4 (S4): replace the sprint bullets with:

> 1. Click **New Sprint**, enter a **Sprint Name**, **Start Date** and **End Date**, then click **Create Sprint**.
> 2. Click **View Sprint** on the new card, then **Add Topic**.
> 3. Enter a **Focused Keyword** (required) and confirm the **Sprint**, then click **Save Topic**.

Also replace the Status example with: "**Status**: the stage of the topic, from Suggested By Infrasity to Published (nine values, see [Topic statuses](/content-planning/sprints#topic-statuses--stages))." Replace "Content Hub tags & Sprint" with "Content Hub (comma-separated tags) & Sprint".

Fix 5 (S5): replace the last bullet with "**Auto-monitor** is in the `...` menu next to the buttons (**Turn Auto-monitor on** or **off**). Only clusters with Auto-monitor on are scanned. See [Auto-Monitor](/geo-dashboard/clusters/auto-monitor)."

Fix 6 (S6): replace the Referrals intro with "Referrals is your SEO and AI traffic dashboard. It pulls Google Search Console data (clicks, impressions, position) and GA4 data (sessions, users), including sessions that arrive from AI assistants such as ChatGPT, Perplexity, Claude and Gemini. Crawler visits to your docs are in [Agent analytics](/dev-intelligence/agent-analytics), not here."

Fix 7 (time promise): either state on the quickstart what "ten minutes" covers or remove it from the docs home, the getting-started overview and the sprints glossary.

## Verdict
Needs fixes (verdict from reading only; unrun). The pages are accurate in detail and the links work, but the quickstart does not list its prerequisites, does not give create-a-sprint steps that match the promised tour, and has one garbled line.

## Limits and what to provide
- Not run: no account. To run this test for real, provide a test work-email account on a clean browser profile, a site to analyse, and GSC and GA4 access for a property.
- Timings: none. Screen recording of a real first run would give them.
- Not verified: rendering of the live pages (only HTTP status), screenshots, any behaviour inside the app.
