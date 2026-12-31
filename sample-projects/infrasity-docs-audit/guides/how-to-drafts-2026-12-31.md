---
title: How-to drafts from the FAQ
date: 2026-12-31
run_on: public Infrasity Content Hub docs (https://app.infrasity.com/docs), saved in docs/, 2026-12-31
source: docs/guides/faq.md (https://app.infrasity.com/docs/guides/faq)
---

# How-to drafts from the FAQ, 2026-12-31

## Scope and limits

- Request: turn FAQ questions whose answers are really procedures into how-to pages; pick the three with the clearest procedure. No engineer answers were available.
- Per the skill's missing-input rule: there is no thread or ticket answer text and no one to ask. The FAQ answers are the only source. Every step below comes from the FAQ or from the other public docs pages named in each draft. Anything the docs do not state is listed as an open question for the author, not written as a fact. No release notes were needed because every step is backed by a docs page.
- Style: the docs have no written style guide. I used imperative verb-first titles and sentence-case headings, matching existing guide titles such as "Close a content gap".
- Product claims are limited to what the docs state. Nothing was tried in the live app.

## Which FAQ questions were considered

The FAQ has 10 questions (counted from the file: Planning 3, AI visibility 6, MCP 1). I checked each for a procedure.

| FAQ question | Procedure? | Decision |
| --- | --- | --- |
| What is the difference between Sprints and Topics? | No, a comparison | Skip |
| Why does a topic show a dash under Freshness? | No, an explanation (nothing to measure until it goes live) | Skip |
| Why does MSV show 0 for a keyword that clearly has demand? | Yes, check and fetch the value | Draft 1 |
| What does citation rate measure? | No, a definition | Skip |
| Why do models disagree? | No, an explanation | Skip |
| How do I get my first clusters? | Yes, an explicit "how do I" | Draft 3 |
| What do Owned, Cited not first, Dropped and Never cited mean? | No, definitions | Skip |
| Why does a row say Low data? | Yes, widen the range or wait for scans | Draft 2 |
| What is the difference between Competitors and Domains? | No, a comparison | Skip |
| Can an MCP client delete my data by accident? | No, a safety statement | Skip |


---

## Draft 1

**Recommended location:** `docs/guides/` (Guides), file `fix-a-topic-msv-of-zero.md`. Link it from the gotcha callout in Topics ("Zero doesn't always mean no data") and from the FAQ answer.

**Title:** Fix a topic that shows MSV 0

**Description:** Check whether a topic's monthly search volume (MSV) of 0 is real or not yet fetched, and fetch the volume for the topic's keyword.

**Keywords:** MSV 0, monthly search volume zero, search volume not showing, fetch search volume, topic keyword volume

### Prerequisites

- [ ] You can open Content Planning and edit topics in your workspace.
- [ ] The topic has a **Focused Keyword** (it is required on a topic).
- [ ] You know whether your account has Search Console and GA4 connected (used only for the other zero columns, see step 5).

### Steps

1. Open **Content Topics** (Content Planning > Topics) and find the topic. Expected: the **MSV** column shows `0` for that row.
2. Read the **Focused Keyword** for the topic and decide whether you expect real demand for it. Expected: you know whether `0` is plausible. The docs say `0` shows both when the value really is zero and when nothing has been fetched yet, so do not treat it as final yet.
3. Open the topic's edit panel (click the topic title to open its detail page, then click the **Topic Information** card, which says **Click to edit**). Expected: the edit panel opens with an **MSV** field.
4. Click the search icon beside the MSV field. Expected: the field fills with a volume for your keyword (the docs say this fetch is for the US).
5. Click **Save Topic**. Expected: the panel closes.
6. If you instead know the number, type it into the field, for example `8.6K` or `8600`, and save.
7. If **GSC Clicks**, **GSC Impressions** or **GA4 Sessions** also show `0` for published topics, open [Settings](/settings) and check the Google Search Console and Google Analytics 4 rows show **Connected**. If a row shows **Not Connected**, click **Connect**.

### Verify

Return to **Content Topics**. The topic's **MSV** column shows the fetched or typed number instead of `0`.

### Troubleshooting

- The fetched value is still `0`: the keyword may genuinely have no measured volume. Try a more common phrasing of the keyword. [Author: confirm this is right, see open question 3.]
- The search icon does nothing or shows an error: [Author: the docs do not describe the failure. Add the real message and fix, see open question 2.]
- Only GSC or GA4 columns show `0`: connect the integration (step 7); this does not change MSV.

### Why and limits

- The `0` is ambiguous by design: the Topics page says it appears for both a real zero and an unfetched value.

### Related

- [Topics](/content-planning/topics) (gotcha: Zero doesn't always mean no data)
- [Sprints](/content-planning/sprints) (Add Topic fields and the MSV fetch)
- [Settings](/settings) (integrations)
- [Connect Google Search Console](/integrations/connect-google-search-console), [Connect GA4](/integrations/connect-ga4)

### Duplicate check

Searched docs/ for "msv", "search volume" and "zero". Hits: `content-planning/topics.md` (a two-line gotcha, no steps), `content-planning/sprints.md` (the fetch is a field note in the Add Topic table), `guides/faq.md`, `getting-started/core-concepts-glossary.md`. No page gives the procedure. Recommendation: new short page, plus replace the FAQ answer with a link. If the team prefers fewer pages, merge into Topics as a "Fix a zero MSV" section instead.

### Open questions for the author

1. Is the search icon also in the edit panel of an existing topic and in the Topics table, or only in the Add Topic panel? The docs show the icon only in the Add Topic field table (sprints.md). Steps 3 and 4 assume the edit panel has it too. Not confirmed.
2. What does the user see if the fetch fails, and what should they do?
3. When the fetch returns 0 or nothing, is the keyword truly unmeasured? Is the fetch US only?
4. Source naming conflict: the field says "MSV (Ahrefs)", the fetch says "powered by Keyword Everywhere", Settings shows a static Ahrefs "Connected" label, and the MCP tool says "Cached monthly search volume (Ahrefs)". Which provider supplies the number, and is it cached? The page should name the right one.
5. Can the MSV column be fetched in bulk for many topics?

---

## Draft 2

**Recommended location:** `docs/geo-dashboard/` as a how-to section, or `docs/guides/` file `fix-a-low-data-chip.md`. Recommend a Guides page linked from Overview, Engines and the FAQ.

**Title:** Fix a Low data chip on a cluster or engine

**Description:** Get a cluster or engine row out of the Low data state so its citation rate shows, by widening the date range and checking scans.

**Keywords:** Low data, low data chip, citation rate dash, only N prompts, not enough answers, engine shows dash

### Prerequisites

- [ ] Access to the GEO dashboard with at least one cluster that has prompts.
- [ ] The cluster has [Auto-monitor](/geo-dashboard/clusters/auto-monitor) on, otherwise it is not scanned.

### Steps

1. Open the page that shows the chip (Overview, an engine row, or a cluster's page). Expected: the row shows a **Low data** chip and the rate shows as a dash. The Overview card says "only N prompts".
2. Check the rule so you know what you need: the row needs at least the larger of 30 answers or 3% of all answers in the period. Expected: you know the number of answers to reach.
3. Click the date button in the filter bar and choose a longer quick range, for example **Last 30 days** or **Last 90 days**, or pick a custom range with **Apply**. Expected: the date button shows the new range and the page reloads with the new numbers.
4. Pick days that have scans. In the calendar, a dot under a day means that day has scans. Expected: the footer shows a count such as "30 days · 12 with scans".
5. If the chip remains, open the cluster's page and confirm Auto-monitor is on (open the `...` menu; it should offer **Turn Auto-monitor off**). If it offers **Turn Auto-monitor on**, choose it. Expected: no confirmation step; scans happen on the next scheduled scan, not immediately.
6. Wait for more scans and return to the page.

### Verify

The row shows a rate instead of a dash and no **Low data** chip.

### Troubleshooting

- The chip stays after widening the range: the cluster or engine still has too few answers. Wait for more scans (step 6).
- Every prompt shows as not cited on one engine: the docs say the engine probably failed to return answers. Re-run the scan before acting. [Author: how a user re-runs a GEO scan is not documented, see open question 1.]
- Changing page resets the filters to **All clusters**, **Last 7 days** and all engines. Set the range again after you navigate.

### Why and limits

- Do not read a Low data engine as a drop in citations. The chip means the sample is too small to trust.
- Dates are UTC days, so a scan late in the evening can land on the next day.

### Related

- [Overview](/geo-dashboard/overview#low-data)
- [Engines](/geo-dashboard/engines)
- [Filters and date ranges](/geo-dashboard/filters-and-date-ranges)
- [Auto-Monitor](/geo-dashboard/clusters/auto-monitor)
- [Core concepts and glossary](/getting-started/core-concepts-glossary)

### Duplicate check

Searched docs/ for "low data", "only N prompts" and "re-run". The rule is stated in four places (overview.md, engines.md, cluster-detail-view.md, glossary) and the FAQ. The date-range steps are in filters-and-date-ranges.md. No page strings these together as a fix. Recommendation: new short page that links to all of them; do not copy the rule table, link to Overview.

### Open questions for the author

1. How does a user re-run a scan for a cluster or engine? The docs say "Re-run the scan" but no page shows a button or schedule. Auto-monitor says only that the next scheduled scan applies. Step 6 only says to wait because of this gap.
2. How often do scheduled scans run? The docs mention only "No recent scan" after 5 days.
3. The Overview rule says "fewer than 30 prompts"; the Engines page says "fewer than 30 answers". Are prompts and answers the same unit here?
4. The Engines page says `N prompts in this range. Re-run before trusting it.` Is the dash the same state on both cluster and engine rows?

---

## Draft 3

**Recommended location:** `docs/guides/`, file `add-your-first-clusters.md`, or merge into `docs/guides/set-up-your-workspace.md` (see duplicate check).

**Title:** Add your first clusters and prompts

**Description:** Create AI visibility clusters through onboarding or by adding one yourself, add prompts, and turn on scanning so results appear.

**Keywords:** first clusters, create cluster, add cluster, add prompts, no clusters, empty dashboard, generate clusters

### Prerequisites

- [ ] You are signed in with a company on your account. If not, you are sent to `/onboarding` until you have one.
- [ ] Your company website domain (the wizard keeps only the domain, for example `yourcompany.com`).
- [ ] For the manual route: the cluster name (at least 2 characters), and the target domain that engines cite for your site.

### Steps

**Route A: new account, use Onboarding**

1. Open the onboarding wizard at `/onboarding`. If you left it, use the **Getting Started** card in the sidebar, or the dashboard checklist. Expected: step 1, **Company Info**.
2. Enter **Company Name** and **Company Website**, then click **Continue**. Expected: the wizard shows four crawl stages, ending at **Analyzing themes with AI**.
3. On **Select Themes**, select up to 3 themes (at least 1). Expected: the counter reads `N/3 themes selected`.
4. Click **Generate clusters for N themes**. Expected: the wizard creates one cluster per theme with prompts for each, sets up tracking, and starts a full evaluation in the background.
5. Continue through the remaining steps and click **Finish Setup**, then **Go to Dashboard**. Expected: you land on the first cluster's GEO page.

**Route B: add a cluster later**

6. On the GEO [Overview](/geo-dashboard/overview), click **Add cluster**. Expected: the **Add a cluster** dialog opens.
7. Fill in **Name**, **ID** and **Target domain** (and optionally **Description**), then click **Add cluster**. Expected: the cluster is created with no prompts and Auto-monitor off.
8. Open the cluster, click **Add prompts**, type or paste one prompt per line, and click **Add N prompts**. Expected: the hint line reports new prompts and skipped duplicates; the prompts show as **Not scanned yet**.
9. Click the `...` menu and choose **Turn Auto-monitor on**. Expected: takes effect at once, no confirmation.

### Verify

- Route A: the dashboard lists your clusters, and the final wizard screen showed the prompt count for each. Results may look sparse for a short while because the full run continues in the background.
- Route B: after the next scheduled scan, the cluster shows answers and appears under **Active clusters** in the cluster filter. Until then, it shows no numbers.

### Troubleshooting

- The cluster shows a citation rate near 0% even though your pages are cited: the target domain is wrong. Open the `...` menu and use **Edit target domains** to match the domain engines cite.
- "only room for N more": a cluster holds at most 40 prompts; delete some or use another cluster. A single batch is at most 100 prompts.
- Auto-monitor will not turn on: a cluster with more than 40 prompts cannot be tracked; trim it to 40.
- Google sign-in does not return you to the wizard: open it from the sidebar widget or the dashboard checklist.
- The quick evaluation fails in step 5 of the wizard: the wizard says full results will still appear on the dashboard.

### Why and limits

- The wizard evaluates only the first cluster's prompts live; other clusters fill in later.
- Onboarding gives up to 3 clusters; add more later.

### Related

- [Onboarding](/getting-started/onboarding)
- [Creating and deleting clusters](/geo-dashboard/clusters/creating-deleting-clusters)
- [Managing prompts](/geo-dashboard/clusters/managing-prompts)
- [Auto-Monitor](/geo-dashboard/clusters/auto-monitor)
- [Set up your workspace](/guides/set-up-your-workspace)

### Duplicate check

This task is already documented. `getting-started/onboarding.md` has the nine steps, `geo-dashboard/clusters/creating-deleting-clusters.md` has the Add cluster steps, `managing-prompts.md` has Add prompts, `auto-monitor.md` has the toggle, and `guides/set-up-your-workspace.md` line 44 already points to Add cluster and Add prompts. Recommendation: do not publish as a new page. Instead, either (a) merge Route B into `set-up-your-workspace.md` and shorten the FAQ answer to link to it, or (b) if a task-titled page is wanted for search ("how do I get my first clusters"), publish this page as a thin hub that links out and keeps the steps short. Also: do not merge Route A and Route B into one page if the team wants one task per page; they could be split into "Create clusters in onboarding" and "Add a cluster and prompts". I kept both here because the FAQ asks one question; the author decides.

### Open questions for the author

1. Is Route A or Route B the answer you want the FAQ to give? The FAQ names both (Onboarding; **Add cluster** and **Add prompts**).
2. Does turning Auto-monitor on for a new cluster ever trigger an immediate scan? The docs say no, only the next scheduled scan.
3. What does **Generate prompts** on the Overview do compared with onboarding's themes? Creating-deleting-clusters mentions it reads the sitemap; no steps are given.
4. The wizard auto-activates monitoring; is Auto-monitor on for the clusters it creates? (The docs say it "activates monitoring" but do not name Auto-monitor.)

---

## Cross-draft notes

- Draft 1 and 2 have no equivalent how-to page today; Draft 3 duplicates existing pages.
- Not drafted: FAQ answers that are definitions, comparisons or safety statements (see the table). Those are fine as FAQ entries.
- Not verified: nothing was run in the app; the live site pages were not opened; the draft statements come from the saved Markdown in docs/.
- To improve the drafts: ask a support or product engineer to answer the open questions above, or export support tickets that mention MSV 0, Low data or "no clusters".
