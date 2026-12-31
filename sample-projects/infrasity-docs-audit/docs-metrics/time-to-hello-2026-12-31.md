# Time to hello: Infrasity Content Hub, first populated dashboard

Run date: 2026-12-31. Run on: the public docs at https://app.infrasity.com/docs (75 pages saved as Markdown). Skill used: docs-time-to-hello.

## Read this first

- This is a **desk check, not a measurement**. The product cannot be run here (no sign-in, no account, no clean machines, no participants), and no timings, telemetry, tickets or ratings exist in the project.
- Per the skill, **every measured time is "not measured"**: no run times, no median, no fastest, no slowest, no completion rate. Those are "not computed: no runs".
- The minutes in the "Estimate" section are **my own estimates**, built from the steps in the docs. They are not run results and not analytics. Only a few durations come from the docs themselves, and each one is cited. All other numbers are assumptions I state as such.
- Claims about the product are limited to what the docs say. No figure of "reported" onboarding time (for example a 25 minute complaint) was supplied for this run, so none is cited.
- The main deliverable is the protocol in "Method and measurement plan" and the blank run table, to be filled by a real run.

## 1. Definitions (written before any results)

Files read: `docs/getting-started/quick-start-guide.md`, `docs/getting-started/onboarding.md`, `docs/guides/set-up-your-workspace.md`, plus the pages they send a new user to (`sign-up-and-sign-in.md`, the three `integrations/` pages, `content-planning/sprints.md`, `performance-reporting/referrals.md`, `geo-dashboard/overview.md`).

**Start event (T0):** a new visitor with no account opens the Quick Start Guide (`/docs/getting-started/quick-start-guide`). The quickstart itself tells new accounts to run Onboarding first (quick-start-guide.md:14-15), so the clock starts before sign-up.

**Success event (the single definition, not to be changed between runs):** the person is looking at **a GEO AI visibility overview of their own workspace that shows prompts checked greater than 0 and a citation rate** (the docs describe the overview's KPI row at quick-start-guide.md:63-70 and overview.md). This is "first populated dashboard" as the request words it. In a real run it must be observable (screen recording or a logged page view plus a prompts-checked value above 0).

**Secondary success event (reported separately, never merged into the primary):** Referrals shows Search Console clicks and GA4 sessions. Quickstart says Referrals is empty until GSC and GA4 are connected (quick-start-guide.md:59), and the setup guide asks for those connections (set-up-your-workspace.md:25-35).

**Stop rules:** a run ends at success, at abandonment (the person says they would stop), or at 45 minutes (assumed cap).

**Path A (primary):** sign-up, then the 9-step onboarding wizard, then open the GEO Overview.
**Path B (secondary):** blog, Search Console, GA4, first sprint and topic (set-up-your-workspace.md steps 2 to 5).
**Path C:** reading the four-feature quickstart tour (quick-start-guide.md sections 1 to 4).

## 2. Method and sample

- Method used here: **desk check**, one reader (me) reading each step as a new user, with page text cited by file and line. No people, no sample. Sample size: 0 runs.
- Method recommended for the real baseline: moderated or self-timed screen-recorded runs, at least 5 clean users (see section 7), with product telemetry added once the events in section 7 exist.
- Evidence classes used below: "docs" = a duration the docs state; "assumption" = my estimate; "reported" and "analytics" = none available.

## 3. Per-run table

Not computed: no runs. Fill this table in a real run (one row per participant, minutes from T0, blank = not measured).

| Run | Participant (role, company email Y/N) | Env | T0 | Sign-up done | Wizard step 1 done | Themes chosen | Wizard finished | Overview populated (success) | Referrals populated (secondary) | Completed Y/N | Stall notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | | | 0:00 | | | | | | | | |
| 2 | | | 0:00 | | | | | | | | |
| 3 | | | 0:00 | | | | | | | | |
| 4 | | | 0:00 | | | | | | | | |
| 5 | | | 0:00 | | | | | | | | |

## 4. Per-step summary: estimate only (NOT measured)

Columns Low / Likely / High are minutes and are **my assumptions** for an unaided new user who has a work email and a public blog. "Doc figure" marks the few durations the docs state. Measured value for every row: **not measured**.

### Path A: to the primary success event

| # | Step (source) | Low | Likely | High | Basis | Likely stalls (evidence) |
| --- | --- | --- | --- | --- | --- | --- |
| A1 | Open quickstart, read the "New account?" callout, go to sign-up (quick-start-guide.md:14-16) | 0.5 | 1 | 2 | assumption | The callout is the only pointer to sign-up and Onboarding, and the page opens with a four-feature tour, not a setup path. |
| A2 | Sign up with Google or email (sign-up-and-sign-in.md:121-141) | 0.5 | 1 | 3 | assumption | Work email only: a personal Gmail is blocked on both pages (sign-up-and-sign-in.md:151-165). The quickstart callout does not say so. |
| A3 | Wizard step 1, company name and website (onboarding.md:27-29) | 0.25 | 0.5 | 1 | assumption | Invalid domain message (onboarding.md:28). |
| A4 | Wizard step 2, analyzing website (onboarding.md:31-33) | 0.5 | 1.5 | 4 | assumption, no doc figure | Four named stages, no duration stated. A large site or slow crawl is invisible to the reader. |
| A5 | Wizard step 3, select up to 3 themes (onboarding.md:35-45) | 0.5 | 1 | 3 | assumption | Reader must understand Strong Presence, Opportunity and Blind Spot groups. |
| A6 | Wizard step 4, generating clusters (onboarding.md:47-49) | 0.5 | 1 | 2 | assumption, no doc figure | Four stages, no duration stated. |
| A7 | Wizard step 5, first results (onboarding.md:51-53) | 0.5 | 0.5 | 1.5 | **docs: about 30 seconds** (onboarding.md:52) | If the quick evaluation fails, the error says full results will appear on the dashboard (onboarding.md:52). |
| A8 | Wizard step 6, competitors (onboarding.md:55-57) | 0.1 | 0.5 | 3 | assumption | Skippable ("Skip for now"). High value assumes the reader looks up competitor domains. |
| A9 | Wizard step 7, citation domains (onboarding.md:59-61) | 0.25 | 0.5 | 1 | assumption | Read-only walk-through. |
| A10 | Wizard step 8, all prompts (onboarding.md:63-65) | 0.25 | 0.5 | 1 | assumption | Read-only walk-through. |
| A11 | Wizard step 9, Ready (onboarding.md:67-69) | 0.15 | 0.15 | 0.5 | **docs: 8 second countdown** (onboarding.md:68) | None expected. |
| A12 | Open the GEO Overview and confirm numbers (set-up-your-workspace.md:44; overview.md) | 0.5 | 1 | 2 | assumption | Wizard lands on the first cluster's GEO page, not the Overview (onboarding.md:68). The full evaluation continues in the background and the page "can look sparse for a short while" (onboarding.md:72-74). No duration is given. |
| | **Path A subtotal (computed from the rows above)** | **4.5** | **9.2** | **24** | estimate | Excludes any wait for the background evaluation, which the docs do not time: **not estimated**. |

### Path B: secondary success (Referrals populated), set-up guide steps 2 to 5

| # | Step (source) | Low | Likely | High | Basis | Likely stalls (evidence) |
| --- | --- | --- | --- | --- | --- | --- |
| B1 | Connect blog, Sources, Add Source, Detect, save (connect-blog-cms.md:16-41) | 1 | 2 | 5 | assumption | JavaScript-rendered blogs fail Detect and need a sitemap or RSS URL (connect-blog-cms.md:53). Pointing Detect at the homepage fails (connect-blog-cms.md:55-57). |
| B2 | Connect Search Console (connect-google-search-console.md:155-171) | 1.5 | 2.5 | 6 | assumption | Needs a Google account with access to the property; "No verified sites found" if not (connect-google-search-console.md:179). Located in Settings, not in the quickstart. |
| B3 | Connect GA4 (connect-ga4.md:91-107) | 1.5 | 3 | 8 | assumption | Without Admin access the property list is empty and the reader must find a Property ID elsewhere (connect-ga4.md:117). |
| B4 | Create first sprint (sprints.md:110-124; set-up-your-workspace.md:37-41) | 1 | 2 | 4 | assumption | Name, start date, end date required; sprint shows Upcoming until it starts. |
| B5 | Add first topic or import from blog (quick-start-guide.md:34-48) | 1 | 2 | 3 | assumption | Ten fields on the topic form (quick-start-guide.md:41-48). |
| | **Path B subtotal** | **6** | **11.5** | **26** | estimate | Excludes the wait for GSC and GA4 data to arrive: set-up-your-workspace.md:50-52 says it "can take time" and gives no duration. **Not estimated.** Referrals can also show an empty table on a fresh site (referrals.md:107-109). |

### Path C: reading the quickstart tour

| # | Step | Low | Likely | High | Basis |
| --- | --- | --- | --- | --- | --- |
| C1 | Read the four sections (Sprints, Referrals, GEO Overview, Cluster page) | 3 | 5 | 8 | assumption: about 90 lines of body text and 4 screenshots |

### Totals (estimates, excluding data-arrival waits)

| Scope | Low | Likely | High |
| --- | --- | --- | --- |
| Path A only (primary success) | 4.5 | 9.2 | 24 |
| Path A + B (everything the set-up guide asks for) | 10.5 | 20.7 | 50 |
| Path A + B + C (everything including the quickstart tour) | 13.5 | 25.7 | 58 |

Sums are of the Low, Likely and High columns above, computed from the rows. These are one expert reader's assumptions; the High column adds worst cases and is not a percentile. **No completion rate can be given.** The range itself is the finding: the same flow is plausibly 5 to 24 minutes for the primary event, so a single "about ten minutes" hides the spread.

## 5. What the docs promise versus what the steps need

| Claim | Where | Issue |
| --- | --- | --- |
| "read your first dashboards in about ten minutes" | docs/index.md:20 | Needs sign-up, the nine-step wizard, plus the connections for Referrals. The estimate above puts Path A alone at about 9 minutes likely, with Referrals needing Path B on top. |
| "a ten-minute tour of the four features" | getting-started.md:10 | A tour, not a populated dashboard. Different promise from index.md. |
| "get your first sprint running in under 10 minutes" | content-planning/sprints.md:19 | A third definition (a running sprint). |
| (no time stated) | quick-start-guide.md, whole page | The quickstart page itself makes no time claim. Three other pages make three different ones. |

Which of these an owner wants to keep decides which success event to enforce. I defined the success event as in section 1 and did not change it.

## 6. Time sinks and fixes

Ranked by estimated likely minutes and by stall evidence. Failure rate is **not measured**; "stall risk" is a text-evidence judgement.

| Rank | Sink | Est. likely min | Stall risk (evidence) | Fix (docs or product) |
| --- | --- | --- | --- | --- |
| 1 | Path B connections: GA4, Search Console, blog (B1 to B3) | 7.5 combined | High: JS blogs (connect-blog-cms.md:53), no GA4 properties without Admin (connect-ga4.md:117), connections live in Settings and Sources, in three places | Docs: put one "connect your data" page with a three-row checklist and where each lives, with the fallbacks first, linked from quickstart line 59. Product: show a "Connect GSC / GA4" prompt on the empty Referrals page [INFERENCE: not stated whether it exists]. |
| 2 | Wizard steps 4 and 6 (analyzing, generating) | 2.5 combined | Medium: no duration stated, long waits look like failure (onboarding.md:31-33, 47-49) | Docs: state a typical duration, as step 5 already does (onboarding.md:52, "about 30 seconds"), after the team measures it. Product: show elapsed time or "usually under N minutes". |
| 3 | Unknown wait for first data (background evaluation, GSC, GA4) | not estimated | High: docs give no number (onboarding.md:72-74, set-up-your-workspace.md:50-52) | Docs: give a typical and a maximum wait and what the page shows meanwhile. Measure it from product timestamps (event list in section 7). |
| 4 | Sign-up work-email rule (A2) | 1 | High for personal-email users: blocked outright (sign-up-and-sign-in.md:153-165) | Docs: one sentence in quickstart callout (line 15) and set-up guide step 1 (line 16) that a work email is required. |
| 5 | Competing time promises and a quickstart that starts with a tour (A1, C1) | 1 plus 5 reading | Medium: three different "ten minutes" (section 5) | Docs: reword index.md:20, getting-started.md:10, sprints.md:19 to one claim, and put the setup path (set-up-your-workspace.md) first or linked at the top of quickstart. |
| 6 | Google sign-in does not return to the wizard (A2 to A3) | not estimated | Medium (onboarding.md:99-101) | Product: send Google sign-ins to `/onboarding` as email sign-ins are. Docs: move the gotcha next to the sign-up steps. |
| 7 | Wizard ends on the first cluster's page, set-up guide says open the Overview (A12) | 1 | Low to medium (onboarding.md:68 vs set-up-your-workspace.md:44) | Docs: say where the wizard lands and how to reach the Overview. |

Smaller doc defects seen while reading (they cost trust, not minutes): the quickstart and set-up guide contain broken bold markup ("Auto-monitor*&#x2A;" at quick-start-guide.md:83, "&#x2A;*...** menu" at set-up-your-workspace.md:46); the set-up guide step 6 (line 46) tells the reader to add competitors on the cluster page without noting the wizard already offered that (onboarding.md:55-57).

## 7. Method and measurement plan (the main deliverable)

**Telemetry events to add (proposed; none are known to exist, because no telemetry was provided):**

| Event | Fires when |
| --- | --- |
| `docs_quickstart_viewed` | Quickstart page opened (T0 for people arriving from docs) |
| `signup_started`, `signup_completed` | Sign-up form opened, account created |
| `onboarding_step_completed` with step number 1 to 9 | Each wizard step (the server already records steps 1 to 4, onboarding.md:80) |
| `onboarding_completed` | Step 9 finished |
| `first_eval_populated` | First time prompts checked is above 0 for the company (the success event) |
| `gsc_connected`, `ga4_connected`, `blog_source_saved` | Each connection saved |
| `referrals_first_data` | First non-empty Referrals response |
| `sprint_created`, `topic_added` | First of each |

With these, per-step durations and drop-off come from timestamps, and the unknown waits in sink 3 become measurable.

**Moderated runs (the baseline to run first):**
1. Sample: at least 5 new users who have never used the product and have a company email, drawn from the target roles (content, SEO, developer marketing leads). Recruit through the owner's waitlist, customers' colleagues or a research panel. Record how each was found. Aim for 8 to 10 so the table can also show spread; with fewer than 10 runs, show every value and give no percentiles.
2. Environment: a clean browser profile; no pre-set docs or Google sessions beyond what the person normally has; a real blog and a real Search Console and GA4 property available to the participant (or a shared test site with known properties).
3. Task script (identical every run): "You want to see how often AI answers cite your company, and your search traffic, in Content Hub. Start from this page." Give the quickstart URL. No hints. Think aloud.
4. Timing: screen recording with timestamps; two people note T0 and every step boundary in the per-run table. Record every stall with what the person did or searched for. Record the stop reason.
5. Report per run all step times, then **median, fastest, slowest and completion rate** with the success event of section 1. Rank steps by total time and by failure count. Never report a mean without the failures next to it.
6. Run a second batch for the secondary event (Path B) with the same people or a matched group.

**Retest after fixes:** same method, same success event, same task script, same sample size (at least 5, same recruitment source), a new clean group, run after the fixes in section 6 ship. Compare median, slowest and completion rate against the baseline row, and compare the stalls list, not just the total.

## 8. Tracking sheet row

| Date | Docs version | Method | Sample | Success event | Median | Fastest | Slowest | Completion | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-12-31 | Public docs as fetched 2026-12-31 (changelog and documentation-updates pages in docs/) | Desk check, single reader, no product run | 0 runs | GEO overview of own workspace shows prompts checked above 0 and a citation rate | not computed: no runs | not computed: no runs | not computed: no runs | not computed: no runs | Estimate only (not a result): Path A likely 9.2 min, range 4.5 to 24; Path A+B likely 20.7, range 10.5 to 50. Data-arrival waits not estimated. |

## 9. Not verified and limits

- No product run, no account, no timing, no telemetry, no tickets, no ratings: every time above is an estimate, except the three durations quoted from the docs (30 seconds, 8 second countdown, "up to a minute" for Generate prompts at overview.md:25, which is not part of the wizard path).
- I did not open the live site; the analysis reads the saved Markdown. Behavior described is what the docs say, not what I observed.
- The doc claim of about 30 seconds and whether the wizard's real durations match it is unchecked.
- Estimates assume a user with a company email, a public blog with a feed, and Admin access to Search Console and GA4. People without these will be slower, and some will not finish (not quantified).
- Nothing here says the onboarding is slow or fast. It says the docs make three different ten-minute promises, give no durations for the longest steps, and that the first measured baseline is still to be taken.
