# Quickstart rewrite: Content Hub, from sign-up to a first populated dashboard

Run on: the public docs at https://app.infrasity.com/docs, as saved on 2026-12-31 (docs/getting-started/quick-start-guide.md, onboarding.md, sign-up-and-sign-in.md, plus the pages they link to).

Important limit: Content Hub is a signed-in web app. I could not sign in or run it, so nothing below was executed. Every step and every screen is labelled "not verified" and is taken only from what the docs say. There is no command line in this product (the docs describe no CLI, REST API or SDK), so the "command" in each step is a click path in the app, written with the exact button and field labels the docs use. Expected results are descriptions of what to look for, not captured output. The page below is ready to paste once a tester has run it and replaced the "not verified" labels.

---

# Quickstart: get your first AI visibility dashboard

**Who this is for:** someone on a company email address with a public company website, new to Content Hub. No code, no install.

**Finish line:** you open the GEO Overview and see your citation rate for the clusters Content Hub created from your own website.

**Time:** about 10 to 15 minutes of your time. This is an estimate, not a measurement (see "Time estimate" at the end). The scans that fill the dashboard run in the background and the docs give no duration for them, so the Overview can look sparse at first.

> Not verified: this whole page was written from the docs, without running the app. Each step shows "Not verified" until a tester confirms it.

## Before you start

- [ ] A work email address, or a Google account on your company domain. Personal addresses such as Gmail, Yahoo, Outlook and iCloud are blocked (docs: Sign up and sign in). Check: the part after the @ is your company domain. Not verified against the live blocklist.
- [ ] Your company website, public and reachable. The wizard crawls it. Check: open it in a private browser window without signing in.
- [ ] A modern web browser. The docs name no supported browsers or versions. Not verified.

You do not need to connect Search Console, GA4 or your blog for this quickstart. Those feed other dashboards (Referrals) and are in "Next".

## Steps

### 1. Create your account

Go to https://app.infrasity.com and open the sign-up page. The docs do not give the sign-up URL, so use the "Create account" link on the sign-in page. Not verified.

```
On "Create your Infrasity account":
  Click "Continue with Google" and pick your work account
  OR fill First Name, Last Name, Email, Password (6+ characters) and click "Create your account"
```

Expect: you are signed in straight away, and, because you have no company yet, you land on the Onboarding wizard headed "Setup your workspace". Not verified.

If it fails: "This platform is for business use only..." or "Please use your work or company email to sign up." means a personal email was used. Use a work address.

### 2. Enter your company

```
Step 1 of 9: type Company Name and Company Website, then click "Continue"
```

Expect: the website is cut down to the bare domain (for example `yourcompany.com`). If the wizard changed what you typed, it shows "We'll analyze" and the cleaned domain. Not verified.

If it fails: "Please enter a valid website domain (e.g. yourcompany.com)" means the website field is not a valid domain. Type just the domain.

### 3. Wait for the website scan

```
Step 2 of 9 "Analyzing Website": wait. Do not close the tab.
```

Expect: four stages in order: Connecting to website, Crawling pages & sitemap, Extracting page content, Analyzing themes with AI. The docs give no duration for this step. Not verified.

If it fails: click "← Back to company info" and check the domain. If you close the tab, the wizard stores your session and reopens at the saved step when you sign back in with email and password. With Google sign-in, reopen it from the "Getting Started" card in the sidebar or the dashboard checklist.

### 4. Choose your themes

```
Step 3 of 9 "Select Themes": select 1 to 3 themes, then click "Generate clusters for N themes"
```

Expect: the counter reads `N/3 themes selected`. Themes are grouped as Strong Presence, Opportunity and Blind Spot. Once 3 are chosen, the rest are disabled. Not verified.

Which to pick: the docs do not recommend any group. Start with Strong Presence themes if you want results to look strong, or Opportunity if you want to see gaps. This is an editorial suggestion, not a documented rule. You can add more clusters later.

If it fails: the button needs at least one theme selected.

### 5. Wait for your clusters

```
Step 4 of 9 "Generating Clusters": wait.
```

Expect: four stages: Creating cluster configurations, Generating search prompts with AI, Setting up tracking targets, Activating monitoring. When it ends, a full evaluation across the AI engines starts in the background. Not verified.

If it fails: "← Back to themes" returns to step 3.

### 6. Read your first quick results

```
Step 5 of 9 "Cluster Dashboard": wait about 30 seconds, then click "Next: Add Competitors"
```

Expect: counts for `prompts`, `cited` and `not cited`, and one card per prompt tagged Cited or Not cited, with an answer snippet, the cited domains and the model that answered. The docs say this takes about 30 seconds. Not verified.

If it fails: if the quick evaluation errors, the wizard says "Full results will still appear on the dashboard." Continue.

### 7. Skip competitors for now

```
Step 6 of 9 "Competitors": click "Skip for now"
```

Expect: you move to Citation Domains. You can add competitors later from the cluster page (docs: Set up your workspace). To add some now, type a domain, press Enter and click "Add N competitors". Not verified.

### 8. Look at who gets cited

```
Step 7 of 9 "Citation Domains": read the list, then click "Next: View All Prompts"
```

Expect: domains that AI models cited for your topics. Your own domain is tagged YOU and listed first. A green banner means your domain is already cited, an amber one means not yet. Not verified.

### 9. Finish the wizard

```
Step 8 of 9 "All Prompts": click "Finish Setup"
Step 9 of 9 "Ready": click "Go to Dashboard"
```

Expect: step 8 shows a citation rate, a cited count, a not-cited count and a Prompt / Cluster / Cited table for the first cluster only. Step 9 says "You're all set!", lists the clusters and prompt counts, and counts down "Redirecting in 8s..." if you wait. Not verified.

If it fails: leaving during steps 6 to 8 returns you to the "Cluster Dashboard" step next time, which is expected.

### 10. Open the GEO Overview

```
In the sidebar, under the Geo Dashboard group, click "Overview" (AI visibility overview)
```

The docs do not say what the sidebar item is named exactly, only that the overview is the first page of the GEO Dashboard. Not verified.

Expect: a filter bar (clusters, a date range such as "Last 7 days", engines, Scan health), a SUMMARY paragraph, three cards (Strongest cluster, Needs the most work, Biggest content gap), a KPI row (Citation rate, Share of voice, Avg position, Prompts moving up, Prompts tracked) and a Citation timeline. Not verified.

If it fails or looks empty: the wizard only evaluates a sample. The full run continues in the background, and the docs give no duration for it. Turning Auto-monitor on does not start a scan by itself. Under the page title, the date of the last scan appears. If you see "No scans fall inside these dates", widen the date range to one that has scan dots. Come back later.

## Check that it worked

Success looks like all of these on the GEO Overview (not verified):

1. Under the title you see your company name and a last scan date, and a number of prompts checked greater than zero.
2. The KPI row shows a Citation rate with a margin of error such as `±2.2`, and "Prompts tracked" counts the clusters you created in step 4.
3. "Clusters at a glance" lists your clusters.
4. Open "Prompts" in the sidebar: each prompt has a status (Owned, Cited not first, Dropped, Never cited or Not scanned yet).

If a prompt says "Not scanned yet" or the numbers are low, that is normal at first. Check again after the background run. The Overview's "Scan health" pill reads "all clear" when nothing is wrong. A "No recent scan" item under Needs attention means the last scan was over 5 days ago.

## What you just did

You created an account, let Content Hub read your website, chose up to three themes, and had it turn each into a cluster of AI search prompts it tracks across AI engines. You then read the first citation results and opened the Overview where they accumulate.

## Next

1. First real use: close a gap. Start from "Biggest content gap" on the Overview. See [Close a content gap](/guides/close-a-content-gap).
2. Concepts: [Core concepts and glossary](/getting-started/core-concepts-glossary), and [Clusters](/geo-dashboard/clusters).
3. Fill the other dashboards: connect [Google Search Console](/integrations/connect-google-search-console) and [GA4](/integrations/connect-ga4) (Referrals is empty without them), then [create a sprint](/content-planning/sprints#creating-a-sprint) to plan content.

The docs describe no CI or API for this product, so there is no CI link.

---

## Time estimate (label: estimate, not measured)

Counted from the steps: 1 sign-up form, 1 company form, 1 theme choice, 3 "wait" screens (website scan, cluster generation, quick evaluation), 4 plain click-through screens. That is 10 actions and 3 waits. Only one wait has a documented duration (about 30 seconds). The other two are undocumented, and neither is the background scan that fills the dashboard. So: about 3 minutes of typing and clicking, plus unknown waits. "About 10 to 15 minutes" is a guess. It is not a measured number, and the old "about ten minutes" claim had no source either.

To measure it, a tester must: use a fresh work email, start a stopwatch at the sign-up page, record the time at each wait (steps 3, 5, 6) and at "Go to Dashboard", then re-open the Overview every 10 minutes and note when "prompts checked" first exceeds zero and when the KPI row stops looking sparse. Do it for 3 different company sites (small, large, one with no sitemap).

---

# Changes and open verification

## What I found in the old quickstart (docs/getting-started/quick-start-guide.md)

- It is a feature tour (Sprints, Referrals, GEO Overview, Cluster page), not a path to a first result. It has no steps, no expected-result per step and no success check.
- It promises nothing in the page itself, but the docs index says "Create a sprint, add topics, and read your first dashboards in about ten minutes". The glossary term in the Sprints page says "get your first sprint running in under 10 minutes", and the Getting Started overview says "a ten-minute tour". Three different promises, no source, none matches the page content.
- The first two sections lead to nothing populated: a new sprint has no topics and Referrals "is empty until you connect Google Search Console and GA4". The first sprint shows as Upcoming until its cycle starts.
- The only content that produces data on its own (Onboarding) is pushed into a callout above the steps, and it is not in the numbered path. The sign-up page and onboarding are three separate pages with no single route.
- Section 4 depends on onboarding having created a cluster, but the text assumes it.
- The Onboarding page does not say how long the background evaluation takes, and the Auto-monitor page says enabling tracking does not start a scan. The docs never state when a first full result appears. That is the biggest hole behind the "ten minutes" claim.

## Removed from the quickstart (all still live on their own pages)

- Sprints, topics and all topic fields (moved to "Next").
- Referrals (needs two integrations first, so it cannot be a first success).
- Cluster page deep dive, prompt statuses, citation rate and margin of error detail (the glossary and Overview pages cover these).
- Choices: competitors step is skipped, themes are limited to a suggestion, one sign-up option is shown first.

## Assumptions

- The first populated dashboard is the GEO Overview, since it is the only one that needs nothing beyond sign-up and onboarding. If the product team means sprints or Referrals, the page needs a different finish line.
- Target reader is a marketer or docs owner with a work email, not a developer.
- Both sign-up options are shown in step 1 because Google and email are both documented and neither is longer. The skill says not to offer three install options. There is no install here.
- Step 10's navigation click path is an inference: the docs name the "Overview" page and the "Geo Dashboard" sidebar group, but do not describe the exact sidebar item for the overview. Confirm in the app.

## Not verified: commands and screens a tester must run

1. Sign-up page URL and the route from https://app.infrasity.com to it.
2. Every button and message in steps 1 to 10 (all copied from the docs, none seen).
3. Whether the Google path, which goes through /content-hub first, lands on onboarding without extra clicks (the Onboarding page says it does not resume automatically).
4. Duration of steps 3, 5, 6 and the background evaluation. Whether the Overview shows data right after "Go to Dashboard", or only after a scheduled scan.
5. Where the wizard sends you after step 9 ("the first cluster's GEO page") and which sidebar item reaches the Overview from there.
6. Whether the success check items 1 to 4 appear on a brand new account, and what a "Not scanned yet" state looks like in the first hour.
7. Browser support, which the docs do not state.
8. The `/guides/close-a-content-gap` link target (exists in docs/guides/, not opened on the live site).

## Suggested follow-ups for the docs owner (not applied)

- Make one "Quickstart" route: sign up, onboarding, Overview, in that order, and link it from the three pages that now promise "ten minutes".
- Replace the ten-minute promise with the measured time and say how long the background evaluation takes.
- Add the sign-up URL, and name the sidebar item that opens the GEO Overview.
