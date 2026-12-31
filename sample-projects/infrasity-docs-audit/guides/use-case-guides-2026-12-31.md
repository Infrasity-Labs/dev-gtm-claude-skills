# Use-case guides for Infrasity Content Hub

Run on: the public docs at https://app.infrasity.com/docs, on 2026-12-31 (75 pages in docs/, 5 existing guides in docs/guides/). Skill: docs-use-case-guides.

Request: "Our docs mostly describe screens. What task-based guides should we have, and write the top one. The existing guides are in docs/guides/. Demand evidence is not available, so rank by the product's jobs in product-brief.md and gaps you find."

## Read this first: evidence and limits

- No calls, tickets, search logs or analytics were provided. Every ranking below is ASSUMED from product-brief.md and from gaps found by reading the docs. None of it is customer demand. Replace it with real counts when you have them (see "What to export" at the end).
- The product UI and the Dev Intelligence tracker were not run. Every UI step, label and expected screen in the guide comes from the docs pages, not from a run. These are marked "not verified".
- Verified: the `curl` checks in step 2 of the guide were run against the public Infrasity docs on 2026-12-31 and returned the results shown. They test the pattern, and the reader runs them on their own docs.
- Competitor tools: none named, because no competitor docs were opened.

## 1. Evidence table: candidate jobs

Jobs are written as verb + object + condition. "Docs today" is counted from the files in docs/.

| # | Candidate job | Basis in product-brief.md (assumed demand) | Docs today | Existing guide? | Rank |
| - | ------------- | ------------------------------------------ | ---------- | --------------- | ---- |
| 1 | Check whether AI search and coding agents can find, cite and use our developer docs, then fix the weakest point, when we ship an API or SDK | Named audience: "developer marketing and docs teams optimising for AI crawlers and coding agents". Surfaces: citation check, agent analytics, agent benchmark, agent citations, Docs Audit. Biggest area of the Dec 2026 changelog entry | 5 Dev Intelligence pages plus Docs Audit, all screen-by-screen. Install, analytics, citation, benchmark and audit are never chained | None. 0 of the 5 guides link to /dev-intelligence | 1 (written below) |
| 2 | Report AI visibility and traffic results to leadership, monthly, from a connected workspace | Named audience: "marketing leaders benchmarking AI visibility"; Reports section (Marketing MIS, Sprint Performance, Content Freshness Audit) | 4 report pages, each screen-by-screen | None. 0 of 5 guides link to the Reports pages | 2 |
| 3 | Beat a named competitor on a set of prompts, when a rival has higher share of voice | Brief: competitor benchmarking, Competitors tab, Listicles, Reddit threads | Competitors, Listicles, Reddit threads, Sources pages | Partial: step 4 of the weekly review only names the Competitors and Domains tabs | 3 |
| 4 | Run content from AI-gap topic to published page in a sprint, when a team plans monthly | Brief: "plan content in sprints, publish, measure" | Sprints, Topics, Freshness, Checklist, Calendar, Meta Checks | Mostly covered by "Close a content gap" and "Weekly AI visibility review" | 4 |
| 5 | Operate Content Hub from an AI assistant, when the team already works in Claude | Brief: everything in the app is available through MCP | Setup page (Claude Desktop), tools list (about 140 lines), security, FAQ | Setup is covered. No task-based example (for example "run the weekly review from Claude") | 5 |

Already covered by the existing 5 guides (not candidates): set up a workspace, run the weekly review, close one content gap, find an answer when the docs do not have it, FAQ.

Why job 1 is first, in order of weight:
1. It is the only product area with zero task guidance. Jobs 2 to 5 each have at least partial coverage in guides or a single-screen path.
2. It needs the most chaining. The tools only make sense in an order (audit, citation baseline, tracker, benchmark, fix, rerun). Each tab's page says nothing about the others' order.
3. The docs are stale here, which makes a reader more likely to get lost (see "Gaps found" below).
4. Caveat: Dev Intelligence is documented as alpha and not open to every account, so the reader pool is smaller than for jobs 2 and 4. If your sales data says leaders report monthly more than developer teams adopt, move job 2 first. This is the single judgment call in the ranking.

Job 2 is the suggested next guide.

## 2. Gaps found while reading (outside the guide itself)

- The changelog (December 2026) says Dev Intelligence now has four tabs plus a Docs compare feature, session, flow and readiness views. The docs pages (/dev-intelligence/overview and the four tab pages) still describe five tabs and never mention Docs compare. The guide below follows the documented five-tab version and warns the reader. Someone with product access must confirm the current tabs.
- Docs Audit helper text (7 sections) and Single Page Audit helper text (50 checks) disagree with the app, which the docs already call out. These are product text bugs, not docs bugs.
- The AEO Audit page has no sidebar link and is reached by URL, with the company slug. A reader of a task guide needs that URL pattern inline.
- The docs do not say how an account gets Dev Intelligence access (allowlist), only who has it.
- The docs do not list which AI agents the tracker detects or how it decides, so a reader cannot test the tracker with a fake agent request.

---

## 3. Guide ready to publish

Everything below this line is the publishable page. Suggested path: `guides/get-your-docs-ready-for-ai-agents` (docs URL /guides/get-your-docs-ready-for-ai-agents).

---
title: Get your developer docs ready for AI agents
---

# Get your developer docs ready for AI agents

Developers now ask AI search engines and coding agents how to use an API before they open its docs. This guide takes you from no data to a measured baseline, one fix shipped, and a before and after comparison, using Dev Intelligence and the Docs Audit.

**Who this is for:** someone who owns a public developer docs site (docs, DevRel, developer marketing) and can change that site or ask someone who can.

**You start with:** a live docs URL, a Content Hub account with Dev Intelligence access, and no measurements.

**You finish with:**
1. A saved baseline: a Docs Audit score, a Citation Check rate, an Agent Citations grade, and an Agent Benchmark grade.
2. A tracker on your docs that records AI agent visits.
3. One fix published and re-measured, with the before and after numbers side by side.

**Proof it worked:** the same four measurements, rerun after the fix, show the metric you targeted moving in the right direction, in **Recent runs**, next to the baseline. Plan for roughly an hour of your time. The agent traffic itself takes days to accumulate and is not part of the pass test.

<Callout type="info" title="Check access first">
  Dev Intelligence is in alpha. You can use it if your account is an Infrasity account, your email domain is on the allowlist, or your organization owns a tracking site. If **Dev Intelligence** is missing from the sidebar and the page returns "not found", see the first item under Troubleshooting. The Docs Audit in step 1 does not depend on Dev Intelligence access.
</Callout>

<Callout type="gotcha" title="The app may differ from these steps">
  The December 2026 changelog describes a redesigned Dev Intelligence with four tabs. This guide follows the five tabs documented on the [Dev Intelligence overview](/dev-intelligence/overview): Citation Check, Agent Analytics, Install & Keys, Agent Citations and Agent Benchmark. If a label differs, use the nearest one and tell the docs team.
</Callout>

## Choose your path before you start

| Decision | Default | Choose the other when |
| -------- | ------- | --------------------- |
| Install method (step 5) | **Code**, if you control a Node or Next.js server | Your docs run on Framer, Carrd, Webflow or another static host: use **No-code (Cloudflare)** |
| Test API key for the benchmark (step 6) | No key. Models only generate code, and structural scoring applies | You can create a sandbox key with minimal permissions: add it, so the code is also run live and each task can earn up to 2 extra points |
| What to fix first (step 7) | The failed check with the highest weight in Docs Audit sections S1 and S8 | Your Citation Check shows 0 of 5 and S1 and S8 already pass: fix the pages named in the **Sources** list instead |

## Step 1: Audit your docs

1. Open the AEO Audit page. It has no sidebar link. Go to `/content-hub/{company}/geo/audit`, where `{company}` is your company slug, or use the **GEO Dashboard** link on the page.
2. Open the **Docs Audit** tab, enter your docs URL (for example `https://docs.example.com`) and click **Audit Docs**.
3. Wait for **Auditing...** to finish.
4. Record these in a note called "baseline": overall score and grade, the counts of Passed, Failed, Warnings and Manual, the percentage for each section S1 to S9, and the discovery badge (`llms.txt`, `sitemap.xml` or `heuristic`).

**Checkpoint:** you have a score out of 100 with a grade, and nine section percentages. If the discovery badge says `heuristic`, the audit found no usable `llms.txt` or sitemap with at least 3 docs pages. That is itself a finding.

Not verified: the layout above is taken from the Docs Audit page, not run.

## Step 2: Confirm the two basics yourself

Two Docs Audit sections matter most for agents: S1 (AI and LLM discoverability) and S8 (agent access and Markdown). Check them from a terminal so you are not relying on the tool alone. Replace `docs.example.com` and the paths with your own.

```bash
# S1: llms.txt, llms-full.txt and sitemap exist and return 200
curl -s -o /dev/null -w '%{http_code} %{content_type}\n' https://docs.example.com/llms.txt
curl -s -o /dev/null -w '%{http_code} %{content_type}\n' https://docs.example.com/llms-full.txt
curl -s -o /dev/null -w '%{http_code} %{content_type}\n' https://docs.example.com/sitemap.xml

# S1: robots.txt does not block AI bots
curl -s https://docs.example.com/robots.txt

# S8: a page is available as Markdown (try both ways)
curl -s -o /dev/null -w '%{http_code} %{content_type}\n' https://docs.example.com/getting-started/quickstart.md
curl -s -H 'Accept: text/markdown' -o /dev/null -w '%{http_code} %{content_type}\n' https://docs.example.com/getting-started/quickstart
```

Expected for a docs site that is ready: `200 text/plain; charset=utf-8` for `llms.txt` and `llms-full.txt`, `200 application/xml` for the sitemap, `200 text/markdown; charset=utf-8` for both Markdown requests, and a `robots.txt` with no `Disallow` for the pages you want read. For reference, these commands were run on the Infrasity docs on 2026-12-31 and returned exactly those status and content types (`/docs/llms.txt`, `/docs/llms-full.txt`, `/docs/sitemap.xml`, the `.md` URL, and the `Accept: text/markdown` request). Its `robots.txt` disallows only `/api/` and `/auth/`.

**Checkpoint:** write next to each Docs Audit S1 and S8 result whether `curl` agrees. If the audit says FAIL and `curl` returns 200, the audit result is the one to question (it may be a **Manual** or **Warning** case); read the check's "what was found" line.

## Step 3: Baseline AI search citations

1. Open **Dev Intelligence** then the **Citation Check** tab.
2. Enter your docs URL and click **Check** (or press Enter).
3. Wait for "Running 5 prompts through Perplexity Sonar...". The five prompts cover Discovery, Integration, Getting Started, Troubleshooting and Comparison.
4. Record **Citation Rate** (X of 5), **Avg Position**, **Pages Found**, and which prompts failed.
5. Open each failed prompt and read the **Sources** list. Note which sources Sonar used instead of your docs.

**Checkpoint:** a run appears under **Recent runs** with your docs hostname, a cited count such as `1/5 cited`, and a percentage badge.

<Callout type="idea" title="Read the score in steps of 20 points">
  Each run uses 5 prompts, so the rate can only be 0, 20, 40, 60, 80 or 100 percent. One prompt flipping is a 20 point move. In the after-fix comparison, look at which prompts changed, not only the percentage.
</Callout>

A prompt counts only when Sonar cites a page on your docs domain. If Sonar cites your marketing site, GitHub or a third-party tutorial, it counts as not cited. A 0 percent result is not automatically a docs problem.

Not verified: not run.

## Step 4: Baseline whether coding agents recommend you

1. Open the **Agent Citations** tab.
2. Fill in **API / Company name** (required), **npm package name** (optional, for example `stripe`) and **Primary use case** (required, a few words such as `transactional email service`).
3. Click **Run Agent Citation Check**. It runs five prompts (Discovery, Recommendation, Comparison, Implementation, Quick Start) against a Claude-based and a GPT-based agent, with no docs context.
4. Record the overall citation rate and letter grade (A is 80 percent or more, F is under 20), and each agent's `N/5`.

**Checkpoint:** a run in **Recent runs** with your API name, a cited percentage and a grade badge.

This test shows whether models name your product from their training data. A low grade does not mean your docs are broken. Docs changes will not move it quickly, so treat it as context, not as the success metric for this guide.

Not verified: not run.

## Step 5: Install the agent tracker

1. Open **Install & Keys**. Enter a **Site name** (for example `Acme Docs`) and click **Generate API key**.
2. Copy the full key immediately. It is shown in full once ("Copy this now - you won't see the full key again"). Keys start with `infra_live_`.
3. Install with the method you chose above.

**Code (Next.js):**

```bash
npm install @infrasity/agent-tracker
```

Create `middleware.ts` at the project root:

```ts
import { withAgentTracking } from '@infrasity/agent-tracker/next';

export default withAgentTracking({
  apiKey: process.env.INFRASITY_API_KEY!,
});

export const config = {
  matcher: ['/((?!api|_next|admin|favicon.ico).*)'],
};
```

Add the key to `.env.local` as `INFRASITY_API_KEY=<your key>`, restart the dev server, then deploy. For Express use `import { agentTracker } from '@infrasity/agent-tracker/express'`. For other servers call `track()` from `@infrasity/agent-tracker`.

**No-code (Cloudflare):** click **Deploy to Cloudflare**, connect GitHub, keep the project name `agent-tracker`, leave the build command empty and click **Create and deploy**. In the Cloudflare dashboard open Workers, `agent-tracker`, Settings, Variables and set `INFRASITY_API_KEY` (as a secret) and `ORIGIN_URL` (your live site, for example `https://example.com`). Then open Domains & Routes and point your docs domain at the Worker.

Keep the key in an environment variable or a Cloudflare secret. Never put it in client-side code or a repository.

4. After deploying, open any page on your live docs yourself, then reload **Install & Keys** or **Agent Analytics**.

**Checkpoint:** within about a minute **Total visits** is greater than 0 (it counts human and agent page views). The "No agent visits yet" message may remain: that line only clears when a real AI agent visits. This guide does not rely on a fake agent request, because the docs do not state how agents are detected.

Not verified: package and install flow not run. The `@infrasity/agent-tracker` README was not opened.

## Step 6: Benchmark whether a model can integrate from your docs

1. Open **Agent Benchmark**.
2. Enter your **Docs URL** (required). Leave **Test API key** empty unless you can supply a sandbox key with limited permissions. Never use a production key.
3. Click **Run Benchmark**. With no key it generates code only. With a key the run takes about one to three minutes.
4. Record each model's letter grade and structural score (and exec score if run). Open the lowest model and read the task rows.
5. For each task, check the three dots: **Correct package**, **Auth pattern**, **API method**. Note which dot fails most often.

**Checkpoint:** a run in **Recent runs** with your docs hostname and the best grade. You have a list of failed tasks, each with the instruction the model was given and the code it wrote.

Grades are A (80 percent or more), B (65 to 79), C (50 to 64), D (35 to 49), F (under 35).

Not verified: not run.

## Step 7: Pick one fix and ship it

Pick the one signal that is both clearly bad and cheapest to change. Use this table. The fixes in the right column are recommendations. The signals in the middle column are documented.

| Signal in your baseline | What it suggests | Fix |
| ----------------------- | ---------------- | --- |
| Docs Audit S1 fails: no `llms.txt` or `llms-full.txt`, or docs pages not listed | Agents have no index to start from | Publish `llms.txt` listing your key docs pages, and `llms-full.txt` with the full text |
| Docs Audit S8 fails: no Markdown version | Agents read HTML with navigation noise, or pages are too large | Serve each page as Markdown at the page URL plus `.md`, or when `Accept: text/markdown` is sent |
| Citation Check shows 0 of 5 and **Sources** list a third-party tutorial | Your docs do not answer the question the way the tutorial does | Add or rewrite the page for that prompt's intent (for example Getting Started), then re-check |
| Benchmark: **Auth pattern** dot fails often | Models cannot find how to authenticate | Put one complete authentication example with working code on the quickstart page |
| Benchmark: **Correct package** dot fails often | Models pick the wrong package or use HTTP when you ship an SDK | State the package name and install command at the top of the quickstart |
| Docs Audit S3 fails: no code examples, no changelog, no FAQ or error codes | Content is missing | Add the missing section |

1. Make the one change on your docs site and publish it.
2. Note the date and the change in your baseline note.

**Checkpoint:** the fix is live. For llms.txt and Markdown fixes, rerun the step 2 `curl` command for that file. It now returns `200` with the right content type.

Do one fix per round. If you change four things, you cannot tell which one moved a score.

## Step 8: Re-measure and compare

1. Rerun **Docs Audit** (step 1) and the **Citation Check** (step 3). Rerun **Agent Benchmark** (step 6) if your fix targeted what a model reads, with the same URL and the same key setting as before.
2. Do not rerun Agent Citations for this comparison (see step 4).
3. In your note, put the baseline and the new run side by side for the metric you targeted: the Docs Audit section percentage (S1, S8 and so on), the Citation Check prompts that changed, or the Benchmark task that failed.
4. Open **Agent Analytics**, set the range to **7d** or **30d**, and read **AI agent visits**, **Top agent** and **Top markdown pages**. Traffic needs days to accumulate. Check it again after a week.

**Checkpoint:** the targeted metric moved the right way between two entries in **Recent runs**, or in the two Docs Audit results.

<Callout type="gotcha" title="Do not judge on one run">
  Docs Audit is deterministic about files, but Citation Check and Benchmark depend on models, and the Citation Check has only five prompts. If the targeted metric did not move, rerun once or twice before changing something else. If it still has not moved, return to step 7 and pick the next signal.
</Callout>

**You are done when:** the baseline and the rerun sit side by side and the targeted metric improved, the tracker shows total visits, and you have written down the next fix.

## Roll back

- **Remove the tracker:** in **Install & Keys**, click the trash icon on the key and confirm "Revoke this key? Sites using it will stop tracking." Then delete `middleware.ts` (or the `agentTracker` or `track()` call) and the `INFRASITY_API_KEY` variable from your project, and redeploy. For Cloudflare, point your domain back at your origin in Domains & Routes and delete the Worker. Revoking the key stops tracking for every site that uses it. Rolling back the Cloudflare DNS route is not described in the Infrasity docs, so check it against Cloudflare's own documentation.
- **Undo a docs fix:** revert the commit in your docs repository and redeploy. Content Hub has no part in your docs deploy.
- **Saved runs:** the docs describe no way to delete **Recent runs**. They are history, not state.

## Troubleshooting

These three come from the documented behavior of the product, not from support tickets (none were provided).

**1. Dev Intelligence is missing or the page says "not found".**
Cause: the account is not on the allowlist and the organization does not yet own a tracking site. The sidebar link appears only for allowlisted email domains. An organization that owns a tracking site can open the page directly without the link.
Fix: ask the Infrasity team to add your email domain. Meanwhile run the Docs Audit (step 1), which does not need Dev Intelligence access.

**2. Agent Analytics says "No traffic recorded yet for this period".**
Likely causes, in order: the key was not set in the deployed environment (a `.env.local` file is not deployed by itself), the server was not restarted or redeployed, your `matcher` excludes the docs path, or on Cloudflare `ORIGIN_URL` or the domain route is not set.
Fix: confirm `INFRASITY_API_KEY` exists in the production environment, redeploy, load a docs page, and check **Install & Keys** for **Total visits** after a minute. Also check that the key has not been revoked. If **Total visits** rises but agents are zero, that is expected until an AI agent visits. Switch **Agent scope** to **Agents + bots** to see generic crawlers.

**3. Citation Check shows 0 of 5 even though your docs are good.**
Cause: Sonar cited other sources, such as your marketing site, GitHub or tutorials. Only pages on your docs domain count.
Fix: open each failed prompt and read **Sources**. If your docs are present but under another domain (for example docs on a subdomain you did not enter), run the check with that URL. If third-party pages win, improve the page for that prompt (step 7).

## When this is not the right approach

- Your content is marketing pages and blog posts, not developer docs. Use the [Domain-Wide Audit](/geo-dashboard/aeo-audit/domain-wide-audit) and [Close a content gap](/guides/close-a-content-gap) instead.
- You want to track brand mentions across ChatGPT, Claude, Gemini, Perplexity, Google AI Overview, Copilot and Grok over time. Use the [GEO Dashboard](/geo-dashboard/overview) and its [clusters](/geo-dashboard/clusters). Dev Intelligence's Citation Check uses Perplexity Sonar only.
- You cannot add middleware and do not control DNS (for example, docs hosted by a third party that allows neither). Skip step 5. Steps 1 to 4, 6 and 7 still work, but you will have no traffic data.
- Your API has no public docs. The Citation Check and Benchmark read public pages.
- Competitor tools for the same job: none are named here because no competitor documentation was verified.

## Next steps

- Run Docs Audit and Citation Check monthly. Re-read [Agent Analytics](/dev-intelligence/agent-analytics) weekly.
- If you also run content planning in Content Hub, add the pages you rewrote to a sprint: see [Close a content gap](/guides/close-a-content-gap).

---

## 4. Self review of the guide

Could the reader finish without leaving the page? Almost. They can do steps 1, 3, 4, 6 and 8 on the page. These dependencies are missing, in order of impact:

1. How to get Dev Intelligence access. The docs say who has it, not how to request it. Blocks readers at step 3.
2. A page on creating `llms.txt` and `llms-full.txt` and serving Markdown. Step 7 names these fixes but does not teach them. A reader who fails S1 or S8 has to look elsewhere.
3. The tracker package README for `@infrasity/agent-tracker` (not opened, not verified), needed for non-Next.js, non-Express servers.
4. A list of AI agents the tracker detects, and how it decides. Needed to test the tracker without waiting for real traffic.
5. A current Dev Intelligence overview matching the December 2026 redesign (four tabs, Docs compare), otherwise steps 3 to 6 may not match the app.
6. A short "what counts as a good Docs Audit score" page. The docs give grade bands for Single Page Audit but no target for the Docs Audit.
7. The company slug: how to find it, for the audit URL in step 1.

## 5. Pages to create

| Page | Why |
| ---- | --- |
| `/guides/get-your-docs-ready-for-ai-agents` | The guide above |
| `/dev-intelligence/access` (or a section in the overview) | How to get access, in one place |
| `/guides/publish-llms-txt-and-markdown` | The how-to for the step 7 fixes (needs product-team input for Infrasity's own approach) |
| `/dev-intelligence/detected-agents` | Which agents the tracker detects |
| Updated `/dev-intelligence/*` pages | Match the December 2026 redesign and Docs compare |
| `/guides/monthly-ai-visibility-report` | Job 2, the next guide: Reports, Marketing MIS and Sprint Performance chained |
| `/guides/run-content-hub-from-claude` | Job 5: task examples over MCP |

## 6. What to export or connect so the next ranking uses evidence

- Support tickets (titles and tags) from the last 90 days, to rank jobs by volume and to replace the three troubleshooting items with real ones.
- Docs search queries and zero-result queries.
- Page views for `/dev-intelligence/*`, `/reports`, `/geo-dashboard/*`, from analytics.
- Sales or onboarding call notes with the stated reason for adopting.
- A list of the Dev Intelligence accounts, to size the audience for job 1.
