# Page templates for Infrasity Content Hub docs

Run on: the public docs at https://app.infrasity.com/docs, saved as 75 Markdown pages, on 2026-12-31. Product facts come from the docs only (product-brief.md and the pages). No style guide, repo, review history or analytics was provided, so the review-time numbers in the adoption plan are targets to measure, not findings.

Platform: not named anywhere in the provided material. What is observed: Markdown with YAML front matter (`title`, `url` only), JSX-style components (`Callout`, `Steps`/`Step`, `Screenshot`, `RelatedPages`, `SectionCards`, `PathCards`, `NextStep`) and heading anchors written as `[#slug]`. The templates therefore use plain Markdown plus only those observed components. Confirm with the platform owner which front matter fields the site actually reads before adding `description` and `type` (see "Open questions").

## 1. What the five sample pages show

| Page | Words | Type it is | Observed against the template idea |
| --- | --- | --- | --- |
| getting-started/quick-start-guide | 1037 | Getting started, but mixed | Tours four features (Sprints, Referrals, GEO Overview, Cluster page). Part tutorial, part feature summary, part reference bullets. Steps are numbered sections, not actions, and none ends with a result to check. Links out for the real detail, which is good. |
| guides/close-a-content-gap | 424 | Guide (how-to) | Closest to a good template: one goal, six `Steps`, a "Verify the result" step, a gotcha callout, RelatedPages. Missing: stated prerequisites (needs scanned prompts and at least one cluster) and a "done" statement. |
| geo-dashboard/overview | 2242 | Dashboard reference | Orders by screen region (header buttons, filter bar, scan health, summary, KPIs, and so on). Uses tables well. Explanation (margin of error, what "prompt checked" means) sits inside the reference with no separation. Long; the 2242 words rely on anchors for navigation. |
| integrations/connect-ga4 | 503 | Integration | Has what it does, where the connection lives, four `Steps`, edge cases (no properties, reconnect), after-connecting and a read-only note. Missing: prerequisites as a list (needs a Google account with access to a GA4 property is only implied in step 2), explicit verify step, and a troubleshooting block beyond "No properties listed". |
| mcp-integrations/available-tools | 1801 | MCP tool reference | Grouped tables of tool name and one-line description. Missing: input parameters per tool (only a few are mentioned in prose, for example `confirm`, `live_check`, `audit_type`, `stale_after_days`), an example call, return shape, and errors. Write and confirm status is conveyed with warning and lock symbols; that works visually but is not machine-checkable text. |

Repeated problems, counted from the 75 files:
- 0 of 75 pages have a `description` in front matter; every page has only `title` and `url`.
- 7 of 75 pages have no `RelatedPages` block: changelog, index and five section hubs (content-planning, getting-started, guides, integrations, performance-reporting). Hub pages use `SectionCards` or similar instead, so this is probably intended; the template makes it explicit.
- Duplicate titles: "Overview" appears 3 times (GEO Dashboard, MCP, Dev Intelligence), "Clusters" 2 times, "Sources" 2 times. Titles on their own are ambiguous in search results and in `llms.txt` style lists.
- Callout tags across the 75 pages: `gotcha` 87 (in 54 files), `info` 39, `idea` 5, `warn` 2. The `idea` type is used for both "New account?" and "Still stuck?", so its meaning is not consistent.
- 41 of 75 files contain the literal text `&#x2A;` (an escaped asterisk), for example `Auto-monitor*&#x2A; is in the &#x2A;*...** menu` in the quick start. This is where bold text next to a literal asterisk or a bold label opening was escaped. It may exist only in the Markdown export; check how the live HTML page renders it before treating it as a defect.
- Troubleshooting exists as one Q&A page (mcp-integrations/faq-and-troubleshooting) with the question as the heading and a prose answer. Symptoms are clear, but most answers have no explicit verify step, and "Still stuck?" points to "your Content Hub contact" with no named channel.
- Setup pages say what to click but few say what you should see afterwards (the GA4 page does for the save step: "Saved." or `Matched & saved:`).

## 2. Page types

The user asked for seven types. They map to Diataxis like this, so no type mixes modes.

| Template | Diataxis mode | Purpose | Must not contain |
| --- | --- | --- | --- |
| T1 Overview | Explanation | Tell a reader what an area is, what it is for and where to go next. | Step-by-step procedures, full field lists. |
| T2 Getting started | Tutorial | Take a first-time user from zero to one working result, in order, with the same outcome every time. | Alternative paths, options, background theory. |
| T3 Guide | How-to | Help a user who already knows the basics reach one stated goal. | Teaching the product from scratch, exhaustive option lists. |
| T4 Dashboard reference | Reference | Describe every control, metric and state on one screen, so it can be looked up. | Procedures, advice on what to do next beyond one link. |
| T5 Integration | How-to (setup) | Connect one external service and confirm it works. | Reporting features that use the data (link to them). |
| T6 MCP tool reference | Reference | List tools in one area with inputs, behaviour, side effects and errors. | Client setup, security policy text (link to them). |
| T7 Troubleshooting | How-to (fix) | Map a symptom the user sees to a cause and a fix they can verify. | Feature explanations, general FAQ that is not about a failure. |

Not included, because you did not ask for them and the cap is eight templates: concept pages and release notes. The changelog is already one page with a stable month-by-month pattern, so no template is needed now. If you want an eighth template, a Concept page (glossary-style explanation) is the most likely gap, since `getting-started/core-concepts-glossary` exists.

## 3. Shared rules (apply to every template)

- File name: lowercase, hyphens, matches the final URL segment.
- `title`: unique across the whole site. Add the area when the short name collides ("GEO Dashboard Overview", not "Overview").
- `description`: one sentence, 50 to 160 characters, states what the reader gets. Not observed on any current page; add only after confirming the platform reads it.
- Headings: one H1 (the title), then H2 for sections and H3 only inside an H2. Sentence case. Do not skip levels.
- Do not put the page URL in the H1 in source files. The saved copies show `# Title (url)`; this looks like an export format, so check the source before changing anything.
- UI labels in bold, exactly as shown on screen. Code, tool names, field names and error text in backticks.
- Callout types: `info` for neutral context, `gotcha` for a mistake that costs the user time, `warn` for data loss or a security risk, `idea` for an optional tip. Max two callouts per page section.
- Links: relative site paths such as `/geo-dashboard/overview`. Descriptive link text, never "click here".
- Screenshot: needs `alt` describing what is on screen and a `caption`. Only add one where the layout is the point.
- End with `RelatedPages` (2 to 4 links) except on hub pages that use `SectionCards`.
- Plain text only: no em or en dashes, no emojis, in line with the existing pages' style. Symbols as status carriers (the warning and lock marks on the tools page) should be paired with text.

## 4. Templates

Each template is copy-ready. Text in `<angle brackets>` is to be replaced. Remove any italic guidance lines before merging.

### T1 Overview

Purpose: orient the reader to one product area. Length: 250 to 600 words. Answers: what is it, what is it for, what will I find here.

````markdown
---
title: <Area name, unique across the site>
description: <One sentence: what this area does and who it is for.>
---

# <Area name>

<Two to four sentences: what the area is and what question it answers. State the main benefit in the first sentence.>

## What you can do [#what-you-can-do]

<Three to six bullets. Each starts with a verb and links to the page where the task is done.>

* <Verb phrase> in [<Page>](/<path>).

## How it fits together [#how-it-fits-together]

<One short paragraph or a diagram caption: how the parts relate and what data flows between them. Name the dependency on other areas (for example "Referrals is empty until you connect Search Console").>

## Before you start [#before-you-start]

<Only if needed: account, role, connection or feature flag that the area depends on. If none, delete this section.>

## Pages in this section [#pages-in-this-section]

<SectionCards folder="<folder>" />

<RelatedPages
  pages="[
{ title: &#x22;<Page>&#x22;, description: &#x22;<One line>&#x22;, href: &#x22;/<path>&#x22; },
]"
/>
````

### T2 Getting started

Purpose: first success for a new user. Length: 400 to 900 words. Answers: what will I have at the end, what do I need, what do I do next, how do I know it worked.

````markdown
---
title: <Task-based title, for example "Quick start: <outcome>">
description: <One sentence: the result the reader has after ten minutes, or the time stated.>
---

# <Title>

<One sentence: the outcome. Then the time estimate if the docs give one.>

## What you need [#what-you-need]

* <Account or role>
* <Connection or data that must exist, with link>

## 1. <Action as a verb phrase> [#1-action]

<Instruction in one or two sentences. Name the exact button or menu.>

**You should see:** <the screen state or message that confirms the step worked.>

## 2. <Action> [#2-action]

<Instruction.>

**You should see:** <result.>

## You are done [#you-are-done]

<One sentence on the end state, for example "Your first sprint has one topic and the Sprints page shows it as Current Cycle.">

## Next steps [#next-steps]

<NextStep title="<Next task>" href="/<path>" />

<RelatedPages pages="[ ... ]" />
````

Rules specific to T2: one path only, 3 to 7 numbered steps, each step has an observable result, no option tables (link to reference), no explanation longer than two sentences.

### T3 Guide

Purpose: achieve one goal. Length: 300 to 900 words. Answers: when do I do this, what do I need, what are the steps, how do I verify, what goes wrong.

````markdown
---
title: <Verb phrase goal, for example "Close a content gap">
description: <One sentence: the outcome and the starting point.>
---

# <Title>

<Two sentences: what the goal is, and when someone would do it. Define the key term if it is not common knowledge.>

## Before you start [#before-you-start]

* <State that must be true, for example "At least one cluster has been scanned.">

<Steps>
  <Step title="<Verb phrase>">
    <What to do and where. Link the page with every option.>
  </Step>

  <Step title="Verify the result">
    <What to check, where, and how long to wait. State what counts as success and what does not.>
  </Step>
</Steps>

<Callout type="gotcha" title="<The mistake>">
  <What goes wrong and what to do instead.>
</Callout>

<RelatedPages pages="[ ... ]" />
````

Rules specific to T3: title starts with a verb, last step is always verification, no more than 8 steps (split the guide otherwise).

### T4 Dashboard reference

Purpose: lookup for one screen. Length: as long as the screen needs; use tables, not prose, and keep each section under 250 words. Answers: what is every control, metric and state, how is each number computed.

````markdown
---
title: <Screen name, unique across the site>
description: <One sentence: what question this screen answers.>
---

# <Screen name>

<Two sentences: the question the screen answers and where the numbers come from (scan, sync, import) with the date range or refresh behaviour.>

<Screenshot src="/images/<file>.png" alt="<What is visible, left to right, top to bottom>" caption="<Short caption>" />

## Controls [#controls]

| Control | Where | What it does |
| --- | --- | --- |
| **<Label>** | <Location> | <Effect, including side effects such as "downloads a CSV".> |

## Metrics [#metrics]

| Metric | How to read it | How it is calculated or limited |
| --- | --- | --- |
| **<Label>** | <Plain meaning, direction (higher is better?)> | <Source, minimum data, rounding.> |

## States and badges [#states-and-badges]

| State | Meaning | What to do |
| --- | --- | --- |
| **<Label>** | <Meaning> | <Action or "nothing">. |

## Limits [#limits]

<Callout type="gotcha">
  <One thing that makes the numbers misleading, for example a low-data state.>
</Callout>

<RelatedPages pages="[ ... ]" />
````

Rules specific to T4: sections follow the screen from top to bottom; every metric lists its source; if a section needs a procedure, move it to a guide and link it.

### T5 Integration

Purpose: connect one service. Length: 300 to 700 words. Answers: what does connecting give me, what do I need, how, how do I know it worked, what if it fails, what does it access.

````markdown
---
title: Connect <Service>
description: <One sentence: what the connection enables.>
---

# Connect <Service>

<Two sentences: what data comes in and which pages use it (with links).>

## Before you start [#before-you-start]

* <Account and permission needed in the external service.>
* <Role needed in Content Hub, if any.>

## Connect [#connect]

<Steps>
  <Step title="<Action>">
    <Instruction. Start from where it lives, for example Settings → Integrations.>
  </Step>

  <Step title="Confirm the connection">
    <Exact status text or UI state that shows success.>
  </Step>
</Steps>

## If it does not work [#if-it-does-not-work]

| You see | Cause | Fix |
| --- | --- | --- |
| <Exact text> | <Cause> | <Fix> |

## Reconnect or disconnect [#reconnect-or-disconnect]

<What each action clears and what it does not.>

## What access it uses [#what-access-it-uses]

<Callout type="info" title="Read only">
  <State read or write access, what is stored, and where it is used.>
</Callout>

<RelatedPages pages="[ ... ]" />
````

### T6 MCP tool reference

Purpose: lookup of tools in one area. Length: one section per tool group; one entry per tool. Answers: what does the tool do, what inputs, does it change data, is confirmation needed, who can use it, what errors.

````markdown
---
title: <Tool group> tools
description: <One sentence: which tools, and read or write.>
---

# <Tool group> tools

<One sentence on scope and data freshness (cached or live). State who can see these tools, if restricted.>

## `<tool_name>` [#tool-name]

<One sentence: what it returns or changes.>

| Property | Value |
| --- | --- |
| Access | Read, or Write |
| Server confirmation | None, or requires `confirm: true` (returns a preview without it) |
| Availability | All accounts, or <restriction> |
| Data | Cached (<window>), or Live (<typical duration>) |

**Inputs**

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `<name>` | `<type>` | Yes or No | <Meaning, default, allowed values.> |

**Example request**

```json
{ "name": "<tool_name>", "arguments": { "<param>": "<value>" } }
```

**Returns:** <fields, in one line.>

**Errors:** <exact error text or code and the cause, or "None beyond standard access errors".>
````

Rules specific to T6: when many tools share the same shape, keep the grouped table (as on the current page) as an index at the top and add per-tool entries only for tools with inputs or side effects. Status in the table is written as text (Read, Write, Write + confirm), not only as symbols. Do not guess parameters: take them from the server's tool schema.

### T7 Troubleshooting

Purpose: resolve a failure. Length: 100 to 200 words per problem. Answers: what do I see, why, what do I do, how do I know it is fixed.

````markdown
---
title: Troubleshoot <area>
description: <One sentence: the failures covered.>
---

# Troubleshoot <area>

<One sentence: what this page covers. If the problem is not here, link to the escalation route below.>

## <Symptom in the user's words or the exact message> [#symptom-slug]

**Cause:** <One sentence.>

**Fix:**

1. <Step.>
2. <Step.>

**Check:** <What you should see once it is fixed.>

## Still stuck? [#still-stuck]

<Callout type="idea" title="Report it with these details">
  <Named channel to contact, and the three things to include: what you did, what you saw (exact message), and the account or workspace.>
</Callout>

<RelatedPages pages="[ ... ]" />
````

Rules specific to T7: heading is the symptom, never the cause; one problem per H2; exact on-screen text in backticks so search finds it; order by how often it happens, not alphabetically.

## 5. Filled examples (from the docs, as they would look under the templates)

Facts below are taken from the five sample pages and the MCP FAQ. Statements are not extended beyond what the docs say.

### Example A: Integration (T5), Connect GA4

````markdown
---
title: Connect GA4
description: Link a Google Analytics 4 property so Referrals can show sessions, users and AI crawler traffic.
---

# Connect GA4

Connecting Google Analytics 4 gives Content Hub your site's session and user data. [Referrals](/performance-reporting/referrals) uses it for Sessions, Users and New Users, and to split traffic by AI crawler.

## Before you start [#before-you-start]

* A Google account that has access to the GA4 property you want to report on.
* Access to Settings in Content Hub.

## Connect [#connect]

<Steps>
  <Step title="Click Connect">
    Go to **Settings → Integrations → API Integrations**. On the **Google Analytics 4** row, click **Connect**. The row shows **Not Connected** until you finish.
  </Step>

  <Step title="Sign in with Google">
    Use the Google account with access to the property. You return to Settings when finished.
  </Step>

  <Step title="Pick the property">
    Under **Connected Property**, choose a property. Each option reads `name (property ID)`.
  </Step>

  <Step title="Click Save">
    **Save** is enabled once the selection differs from the saved one. You should see "Saved." or, for an automatic match, `Matched & saved:`.
  </Step>
</Steps>

## If it does not work [#if-it-does-not-work]

| You see | Cause | Fix |
| --- | --- | --- |
| "No GA4 properties found for this account." | The account lacks access, for example Admin access, on the property. | Paste the property number into **GA4 Property ID** and click **Save**. |
| `Possible match:` | Automatic matching found a candidate but has not saved it. | Check the property, then click **Save**. |

## Reconnect or disconnect [#reconnect-or-disconnect]

Once connected, **Connect** becomes **Reconnect**. It clears the locally stored token and property and restarts the Google flow. Use it to switch accounts or after access has expired.

## What access it uses [#what-access-it-uses]

<Callout type="info" title="Used for reading only">
  The connection screen only reads your GA4 properties and stores which one to report on. Nothing on the Integrations tab writes to your GA4 account.
</Callout>
````

Changes from the live page: added Before you start, an explicit confirm result in the last step, and the troubleshooting as a table. No new product claims were added. The "access to Settings" prerequisite is an assumption of the docs structure; the docs do not state a role requirement (not verified).

### Example B: Troubleshooting (T7), MCP connection

````markdown
---
title: Troubleshoot the MCP connection
description: Fix a failed or stale MCP connection to Content Hub from Claude Desktop or another MCP client.
---

# Troubleshoot the MCP connection

Covers sign-in and connection problems. For what each tool does, see [Available Tools](/mcp-integrations/available-tools).

## The MCP card says "Disabled" [#mcp-card-disabled]

**Cause:** The server returned `404` for the health check. MCP is not enabled on this server (`MCP_ENABLED` is off), so the endpoint and OAuth endpoints are hidden.

**Fix:**

1. Ask your Content Hub contact whether MCP is enabled for your workspace.

**Check:** After it is enabled, use **Re-check** on the MCP card in Settings. The status should no longer read **Disabled**. **Offline** is a different state: it means the server could not be reached or returned an error.

## The connection stopped working [#connection-stopped-working]

**Cause:** Access tokens refresh automatically for up to 30 days. After that, or if access was revoked, the connection ends.

**Fix:**

1. Repeat the [connection steps](/mcp-integrations/connecting-claude-desktop).
2. Sign in and approve access again.

**Check:** The assistant can call a read tool such as `list_sprints` without an authorization error. (The exact error text is not given in the docs.)

## "Site can't be reached" after sign-in [#site-cant-be-reached]

**Cause:** This is expected. Claude Desktop already received the token before that page loaded.

**Fix:** Close the tab and return to your chat.

## Still stuck? [#still-stuck]

<Callout type="idea" title="Report it with these details">
  Contact your Content Hub contact with what you tried and any error message you saw. The docs name no support channel or address, so add the real one before publishing.
</Callout>
````

Note on this example: the "Check" lines for the second item is based on the tool list; the docs do not state a specific success indicator, so it needs product-team confirmation.

### Example C: MCP tool reference (T6), one tool

Only parameters stated in the docs are listed. Other parameters and the exact result shape are not in the docs and must come from the server's tool schema.

````markdown
## `run_geo_audit` [#run-geo-audit]

Runs a live audit against a URL now. It is not a cached lookup.

| Property | Value |
| --- | --- |
| Access | Read |
| Server confirmation | None |
| Availability | All accounts |
| Data | Live. Domain and docs audits can take 20 to 60 seconds. |

**Inputs**

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `audit_type` | string | Not stated | One of `domain`, `page`, `docs` or `auto`. Domain audits can also compare a second URL. |

**Example request, returns and errors:** not in the docs; fill in from the tool schema before merging.
````

Note: "Access: Read" and "Availability: All accounts" are inferred from the tools page, which lists `run_geo_audit` without the write marker and outside the Distribution and Scope sections. "Required" for `audit_type` and the URL parameter name are not stated; check the schema.

### Example D: Guide (T3), shown as the delta on "Close a content gap"

The live page already follows T3. Additions to bring it in line:

````markdown
---
title: Close a content gap
description: Take one topic where AI models do not cite you from discovery to a verified citation change.
---

## Before you start [#before-you-start]

* You have at least one cluster with prompts that have been scanned. (See [Onboarding](/getting-started/onboarding).)
````

Everything else (six steps, "Verify the result" as the last step, the "Don't expect an instant change" gotcha callout and RelatedPages) stays. The scanned-prompts prerequisite is inferred from step 1 and step 2, which read the Prompt health bar and Never cited status; confirm it with the product team.

## 6. Pre-merge checklists

Common to all types (reviewer ticks all):

- [ ] Front matter has `title` (unique across the site) and `description` (if the platform reads it).
- [ ] One H1, no skipped heading levels, headings in sentence case, anchors stable.
- [ ] Page does one job of one type; nothing from the "must not contain" column.
- [ ] Every UI label is bold and matches the screen; every code term is in backticks.
- [ ] Every link resolves, uses a site path and has descriptive text.
- [ ] Every screenshot has alt text and a caption; no private data in images.
- [ ] No em or en dashes, no emojis, no unexplained abbreviations.
- [ ] Ends with RelatedPages (or SectionCards on a hub).
- [ ] Every claim is traceable to the product behaviour; anything unverified is marked for the product team.

T1 Overview:
- [ ] First sentence says what the area is and what it is for.
- [ ] Each "what you can do" bullet links to the page that does it.
- [ ] Dependencies on other areas are named (for example data sources).
- [ ] No procedure longer than two steps.

T2 Getting started:
- [ ] The outcome and the time estimate are stated at the top.
- [ ] Every prerequisite is listed with a link.
- [ ] 3 to 7 steps, one action each, in the order a new user performs them.
- [ ] Every step has "You should see" with an observable result.
- [ ] The page has one path only and ends with the done state and a next step.

T3 Guide:
- [ ] Title starts with a verb and names the goal.
- [ ] Prerequisites are explicit.
- [ ] Last step verifies the result and says what success looks like.
- [ ] A time or sample-size caveat is given where results are not instant.
- [ ] 8 steps or fewer.

T4 Dashboard reference:
- [ ] Sections follow the screen top to bottom.
- [ ] Every control, metric and state visible in the screenshot appears in a table.
- [ ] Every metric states its source or calculation and its minimum data.
- [ ] Misleading states (low data, no scan) are called out.
- [ ] No procedures; they are linked.

T5 Integration:
- [ ] Permissions needed in the external service are stated.
- [ ] Steps start from the exact navigation path.
- [ ] The success state is quoted exactly.
- [ ] Known failure messages are in the "If it does not work" table.
- [ ] Reconnect and what it clears is explained; read or write access is stated.

T6 MCP tool reference:
- [ ] Every tool in the area is listed and the list matches the server's tool schema.
- [ ] Each tool states read or write, and whether `confirm: true` is enforced on the server.
- [ ] Every input has a type, required flag and default or allowed values, taken from the schema.
- [ ] Availability limits (account type, feature flags) are stated per tool.
- [ ] Cached versus live data is stated; live tools give a typical duration.
- [ ] At least one example request per tool with inputs.

T7 Troubleshooting:
- [ ] Each heading is a symptom, not a cause.
- [ ] Exact message text is in backticks.
- [ ] Each entry has cause, fix and a check that confirms the fix.
- [ ] Entries are ordered by frequency.
- [ ] The escalation route names a real channel and what to include.

## 7. Lint ideas

The platform and build tool are not known, so tools are listed with the condition for use. Where a repo exists, run these in CI on pull requests that touch the docs folder.

| Check | Tool | How |
| --- | --- | --- |
| Front matter has `title` and `description`, with length limits, and `type` is one of the seven values | A JSON Schema validated by `ajv-cli` against the front matter, or a small `remark-lint-frontmatter-schema` rule (remark) | Fails the build on missing or over-long fields. |
| Unique titles | A script over the front matter with `yq`, or `remark` plus a custom rule | Catches the current duplicates ("Overview" x3, "Clusters" x2, "Sources" x2). |
| Heading rules: one H1, no skipped levels, sentence case | `markdownlint` (MD001, MD025, plus a custom rule for case) | Run with `markdownlint-cli2`. |
| Required sections by type | `remark` with a small plugin, or `markdownlint` custom rule that reads `type` and checks the heading list against the template | For example T6 must have `Inputs`; T7 must have `Check`. |
| Links, internal and external | `lychee` (link checker) or `markdown-link-check` | Internal paths need a build step or a base URL mapping. |
| Style and wording: no em or en dashes, banned phrases, passive voice | `Vale` with a style file | Dashes can be a simple regex rule. |
| Escaped artefacts such as `&#x2A;` | `grep -rn '&#x2A;' docs` in CI, or a Vale regex rule | 41 files contain it today; check whether the live pages render correctly first. |
| Spelling | `cspell` with a project dictionary of product terms | Add names like GEO, AEO, MCP, Ahrefs. |
| Screenshot alt text and caption | A `remark` plugin or a regex on `<Screenshot` tags that requires `alt` and `caption` | Static check. |
| Tool names in the MCP reference match the server | A script comparing backticked tool names on the page with the server's tool list (for example output of the MCP `tools/list` call from the maintainers' side) | Needs maintainer access to the server; not run here. |
| Every code or UI step has a result | Manual reviewer check (checklist), not automatable | Listed so reviewers do not rely on tooling for it. |

## 8. Adoption plan

1. Week 1, preparation: confirm the platform and which front matter fields it reads (see open questions). Add the seven templates as files in the docs repo (for example `docs/_templates/`) and a one-page "which template do I use" decision list. Agree who approves changes to templates.
2. Weeks 2 and 3, pilot on five pages, one of each of the five types that exist today and that you can compare: `getting-started/quick-start-guide` (T2; split the feature tour into an overview and a real tutorial first), `guides/close-a-content-gap` (T3; add prerequisites), `geo-dashboard/overview` (T4; separate the margin-of-error explanation from the control tables), `integrations/connect-ga4` (T5; add verification and a failure table) and `mcp-integrations/available-tools` or `mcp-integrations/faq-and-troubleshooting` (T6 or T7). Prefer the troubleshooting page for the fifth pilot because T7 changes the most.
3. Measure during the pilot: reviewer time per page (record minutes from the first review comment to approval for the pilot pages and for five comparable non-pilot pages merged in the same weeks), the number of review comments by category (missing prerequisite, missing verification, structure, wording), and contributor feedback on the templates (a three-question survey). Baseline data is not available in this project; collect it from the repo history and review tool, which was not provided.
4. Week 4, review: change any section that reviewers or contributors say has no value (the skill rule is not to mandate sections with no reader value), then freeze version 1.
5. Weeks 5 to 8, roll out: new pages must use a template from now. Existing pages migrate when they are next edited, starting with the highest-traffic pages (traffic data not provided; use docs analytics when connected). Turn on the lint checks in warning mode, then in blocking mode after two weeks of clean runs.
6. Ongoing: review template versions each quarter against review comments, and add an eighth template (Concept) only if the pilot shows explanation content has no home.

Success measure to agree before the pilot: reviewer time per page lower than the comparison pages, and fewer comments in the "missing prerequisite" and "missing verification" categories. No target numbers are set here because there is no baseline.

## 9. Open questions

- Which docs platform renders these pages, and does it read `description` and a `type` field? If it does not, drop `description` from the templates or add it to the platform schema.
- Is the `# Title (url)` heading in the saved Markdown a source convention or only the export format?
- Are `&#x2A;` escapes visible on the live HTML pages?
- Where should "Still stuck?" send users? The docs name only "your Content Hub contact".
- Is there a style guide? If so, merge the shared rules above with it; none was provided.
- Tool parameters, request examples and error text for T6 must come from the MCP server's tool schema; the docs do not contain them.

## 10. Done-when check

- [x] Each page type has a template (section 4), a purpose statement (section 2) and a checklist (section 6).
- [x] Templates are copy-ready Markdown blocks with front matter.
- [x] Four filled examples (A to D) use the product's own docs content; two are full pages.
- [x] Lint ideas name concrete tools (markdownlint, remark, Vale, lychee, cspell, ajv-cli, yq).
- [x] Seven templates, under the cap of eight; no template mixes types.
