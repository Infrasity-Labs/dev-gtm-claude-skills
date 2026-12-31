# Upgrade guides for Infrasity Content Hub: do they apply, and what to write instead

Run on: the public docs at https://app.infrasity.com/docs, saved as Markdown in docs/, on 2026-12-31. Source for every change below: docs/changelog.md (October 2025 to December 2026 entries as published there; the page has no 2027 entries). Claims about the product are limited to what those docs state. No repo, commit list, ticket data or breaking-changes page was provided or exists in the docs, so none is used.

## Verdict

A version-to-version upgrade guide, in the sense of "from 0.9 to 1.0 with install, migrate, rollback", does not apply to the hosted web app.

- The docs describe a web app at app.infrasity.com. Users install nothing, and the changelog is organised by month (for example "December 2026"), not by version number. No page in docs/ names a product version, a binary, a Docker image or a version command. Count: 0 version numbers for the app in docs/changelog.md.
- The vendor ships every change to all users at once. Users cannot stay on an old release or roll back (the docs describe no way to do so; see Unverified).
- The one August 2026 entry that touches infrastructure says so directly: "Sign-in and the database moved to Auth.js and Neon. There is nothing to do on your side."

Three things on the user side do work like an upgrade, and need a short, task-shaped guide rather than a version guide:

1. MCP connections (Claude Desktop or another MCP client): tokens expire, tools change, and write tools gained rules.
2. Google integrations (Search Console and GA4): the access can expire and needs Reconnect.
3. The Dev Intelligence agent tracker: the only installed software, the npm package `@infrasity/agent-tracker` (or the Cloudflare Worker). The docs give no version, no upgrade command and no changelog for it.

The rest of this file is: a change-notice page spec (the main recommendation), then a draft "keep your connections working" guide using only what the docs state, then the per-change edits, verification, rollback, team rollout, FAQ and unverified items in the skill's order.

## Who this is for

- Admins and workspace owners who connected Claude Desktop or another MCP client, and anyone who scripts or prompts an assistant against Content Hub tools.
- Owners of Google Search Console and GA4 connections.
- Docs teams running the agent tracker on their docs site.
- Everyone else (content editors, SEO leads) needs no upgrade steps. They need a change notice, specified below.

## Supported paths

There are no version paths. The supported "paths" are state changes:

| From | To | Supported? | Source |
|---|---|---|---|
| MCP connection older than 30 days without use, or revoked | Fresh connection | Yes: repeat the connection steps (sign in, approve) | mcp-integrations/faq-and-troubleshooting |
| MCP connection inside 30 days | No action | Tokens refresh silently for up to 30 days | mcp-integrations/security-and-access |
| Google Search Console or GA4 connection with expired access | Reconnected | Yes: Connect becomes Reconnect | integrations/connect-google-search-console, connect-ga4 |
| Tracker key you want to replace | New key | Yes: Generate key, then revoke the old one | dev-intelligence/install-keys |
| Tracker package older version to newer version | Not documented | Unknown | not in the source |
| Rolling the app back to an earlier release | Not offered | The docs describe no such option | not in the source |

Unsupported jump behaviour: not documented for any of these. The nearest statement is that an old or revoked MCP connection just needs the connection steps repeated.

## Preflight

1. Read the changelog entries since your last review: https://app.infrasity.com/docs/changelog (docs/changelog.md). The newest entry is December 2026.
2. List what you rely on:
   - MCP: which tools your assistant or prompts call (names are in https://app.infrasity.com/docs/mcp-integrations/available-tools). Check the list below for the tools that changed.
   - In the app: **Settings -> Integrations -> AI Connections (MCP) -> Your connections** shows each app, Connected date, Active tokens, 24h calls and Last used. Use it to find stale connections.
   - Google: **Settings** shows Connected or Not Connected for Search Console and GA4.
   - Tracker: your API keys list in **Dev Intelligence -> Install & Keys** (keys start with `infra_live_`, last-used date shown).
3. Backup. The docs offer no export, backup or restore feature for workspace data, and say nothing about one. What you can back up yourself:
   - Your MCP client config file (copy it before editing).
   - Your own screenshots or exports of numbers you compare over time (see the July 2026 and Nov 2026 baseline notes below). The docs mention PDF or Excel downloads of the GEO Overview and each cluster (September 2026 entry), and a Dev Intelligence report export (July 2026 entry). Download these before comparing across a change.
   - The tracker key, stored in your secrets manager (the docs warn it is shown in full only once).
4. Deprecated usage check: search your prompts, scripts and runbooks for the names in "Per-change edits" below.
5. Dry run: the docs describe none. The MCP write tools that offer a preview are the seven that need `confirm: true` (`update_sprint`, `delete_sprint`, `update_topic`, `delete_topic`, `set_ga_property`, `set_integration_defaults`, `update_settings`): without `confirm: true` they return a preview and change nothing. Use that as the dry run for those. The other write tools run immediately.
6. Current version command: none. Use the date of the last changelog entry you read as your "version". For the tracker, the docs give no version command; check your package manager's lockfile (that is generic npm behaviour, not stated in the docs).

## Steps

Ordered by dependency. Do only the blocks you use.

### A. MCP connection

1. Check the status pill on the MCP card: **Settings -> Integrations -> AI Connections (MCP)**. **Online** means no action. **Offline** means the server was unreachable or errored. **Disabled** means the server returned 404 (MCP not enabled on that server); the docs say to ask your Content Hub contact. Use **Re-check** to run it again.
2. If the connection stopped working (older than 30 days unused, or revoked), repeat the connection steps in https://app.infrasity.com/docs/mcp-integrations/connecting-claude-desktop. You are prompted to sign in and approve access again. The browser may show "Site can't be reached" after sign-in; the FAQ says this is expected and Claude Desktop already has its token.
3. Remove stale connections: **Your connections -> Revoke** next to the app, confirm. Access ends immediately (the app says so; the Settings footnote says within seconds).
4. Update any prompts, scripts and saved assistant workflows for the tool changes under "Per-change edits".
5. Run the verification below.

### B. Google Search Console and GA4

1. Open **Settings** and check each row for Connected or Not Connected.
2. If data stopped refreshing or the property list is empty, click **Reconnect**. It clears the locally stored token and site (or property) and restarts the Google flow. Use it also to switch Google accounts.
3. Pick the site or GA4 property again. The November 2025 and November 2026 entries note that GA4 property selection is now remembered and that Settings lists Search Console sites correctly after a token expires, so you should not need to repeat this regularly.
4. Run the verification below.

### C. Dev Intelligence tracker

1. In **Dev Intelligence -> Install & Keys**, choose **Generate key** if you want a new key (an organization can hold several; you can create one per site or environment).
2. Copy it at once: it is shown in full once.
3. Code install: `npm install @infrasity/agent-tracker`, then keep `INFRASITY_API_KEY` set (environment variable or Cloudflare secret). Re-running the install command is the docs' only stated install step; whether it updates an existing install, and any version notes, are not in the source.
4. Cloudflare install: the docs say to deploy the Worker from the **Deploy to Cloudflare** button. How to update an already-deployed Worker is not in the source.
5. Revoke the old key only after the new one reports traffic. Revoking a key stops every site that uses it ("Sites using it will stop tracking").
6. Run the verification below.

## Per-change edits

Only changes in docs/changelog.md that can force a user action or change a user's numbers are listed. Each has a before and after. Months refer to changelog headings. There is no breaking-changes page and no commit or PR link in the source, so the changelog entry is the link: https://app.infrasity.com/docs/changelog.

### 1. MCP: `list_geo_competitors` returns ranked main competitors (July 2026)
- Source text: it "returns your main competitors ranked by share of voice instead of the full list".
- Before: a prompt or script assumed the full competitor list.
- After: expect a shorter, ranked list. If you need every competitor, use the Competitors page in the app (https://app.infrasity.com/docs/geo-dashboard/competitors). Whether any tool still returns the full list is not in the source.

### 2. MCP: `get_settings` hides OAuth tokens (November 2026)
- Source text: "OAuth tokens are now encrypted at rest and hidden in MCP get_settings."
- Before: automation that read an OAuth token field from `get_settings`.
- After: do not read tokens through MCP. Reconnect the integration in Settings instead (block B). Exact field names are not in the source.

### 3. MCP: GEO writes follow one rule set (November 2026)
- Source text: creating or editing clusters and prompts follows the same rules in the dashboard, the dialogs and MCP: "prompt hygiene and length, a per-call maximum, reserved ids, targets and a trial notice". Over-limit banners explain what to change; paused clusters never run.
- Before: a script or assistant batch that added many or long prompts per call.
- After: split `add_geo_cluster_prompts` calls to stay under the per-call maximum, shorten prompts, and avoid reserved ids. The numeric limit, length limit and reserved id list are not in the changelog (it only gives the 45 prompts per cluster in the item below); read https://app.infrasity.com/docs/geo-dashboard/clusters/managing-prompts for them.
- Related: "every GEO write tool returns structured errors" (November 2026). Update any error parsing that expected free text. The structure itself is not shown in the source.

### 4. Cluster prompt capacity (December 2026, June 2026)
- December 2026: "Each cluster can now hold up to 45 prompts, up from 40".
- June 2026: the 30-prompt limit in the cluster dashboard was removed, so every prompt is counted.
- Before: a limit of 40 prompts in your planning docs or scripts.
- After: 45.

### 5. Citation counting changes, so baselines move (July 2026, November 2026, December 2026)
- July 2026: a brand counts as cited only when an AI answer mentions it by name in the response text; footer links, bare domains and unrelated markers no longer count.
- November 2026: GEO score divides by the engines that ran, an engine that did not cite you counts as 0; Google AI Overview, Copilot and Grok were added (seven engines total).
- December 2026: brand names with spaces or in Korean are now detected, generic category phrases no longer count as a brand mention, and GEO prompts Claude the way claude.ai answers.
- Before: you compared this month's GEO numbers with an older export.
- After: treat each of those months as a break in the series. Annotate your reports at the boundary, do not read the difference as a content effect. Download the PDF or Excel report before and after if you need a record.

### 6. Dashboard cards replaced
- December 2025: the Sprint Clicks card replaces Pipeline Health.
- November 2026: a Sprints card replaces the Published card, and the GEO Citation Rate card is removed (four KPI cards remain).
- Before: a runbook or screenshot referencing Pipeline Health, Published or GEO Citation Rate cards on the dashboard.
- After: use Sprint Clicks, the Sprints card, and the GEO Overview for citation rate (the Overview has a KPI row, per the October 2026 entry).

### 7. Removed or renamed pages
- May 2026: the old Growth Coach pages and the broken company growth redirect were removed. If you bookmarked Growth Coach, use the dashboard and sprint insights instead (the November 2025 entry introduced Growth Coach).
- 2026-11-26 (documentation-updates): the Recommendations section was removed from the docs; recommended actions appear as **Do these next** on the GEO Overview, in Checklist and in Freshness.
- Sprint tab note: the docs' sprint page lists Recommendations as "not available yet" (coming soon).

### 8. Sprint table columns and Scope limits
- December 2025: per-topic Search Console and GA4 metric columns removed from the sprint table. Use the sprint Analytics tab.
- August 2026: edit scope limits are now a floor instead of a fixed limit.

### 9. Sign-in and accounts
- August 2026: sign-in and database moved to Auth.js and Neon. Source says nothing to do.
- December 2026: email verification and password reset added for accounts.
- May 2026: Privacy Policy and Terms of Service pages added and linked from sign in and sign up.

### 10. Free trial length (November 2026)
- The free trial now lasts 3 days. Update any internal onboarding checklist that assumed a different length.

## Verify

The docs give no expected-output text for these checks, so the lines below say "output format not in the source" where that applies.

- MCP: the card shows **Online** with a latency in milliseconds (the docs state the pill and the latency). In your assistant, call a read tool such as `get_settings` or any list tool from the Available Tools page; the output format is not in the source. Then open **Your connections**: your app should appear with a recent **Last used** and a non-zero **24h calls**.
- MCP write safety: call one of the seven confirm tools without `confirm: true`; expect a preview and no change (stated in security-and-access).
- Google: after Reconnect, the Settings row shows **Connected**; Search Console sites list or the GA4 property is selected. Data cadence: Search Console data refreshes every six hours (October 2025 entry), so allow time before judging numbers.
- Tracker: "agent traffic appears below within a minute" (install-keys page). Open **Install & Keys** or Agent Analytics and look for a new visit after you load a page as an agent or wait for real traffic. Exact event wording not in the source.

Signs of a bad change, from the docs:
- MCP card **Offline** (unreachable or error) or **Disabled** (404, MCP not enabled).
- A tool call blocked by the rate limit: 120 calls per minute and 2,000 per hour per connection (wait and retry).
- Tracker: no traffic after a minute and a deploy; or the key was revoked ("Sites using it will stop tracking").
- Distribution tools returning "not enabled" and Scope tools returning "not found" for non-Infrasity accounts are access rules, not failures.
- Search Console shows no sites: reconnect (block B).

## Rollback

- The product itself: no rollback is offered or described in the docs. All changes arrive for everyone. Mark as: to confirm with the vendor.
- MCP: remove or restore your client config file (use your copy from preflight), and revoke the app in **Your connections** if you want access cut. Revoked access can be restored by repeating the connection steps.
- Google: Reconnect again with the previous Google account. The docs say Reconnect "clears the locally stored token and site (or property)"; the previously selected site or property must be picked again.
- Tracker: keep the old key until the new one is verified, then revoke. A revoked key cannot be brought back (the docs describe no un-revoke), so generate a new one. Package rollback to an older tracker version: not in the source.
- State that cannot be restored: citation numbers computed under the old counting rules (July and November 2026) are not recalculated in any way the docs describe; data older than the change stays as recorded. The docs do not say whether history is recomputed (unverified).

## Rollout in teams

- Make one person the owner for each connection (MCP, Google, tracker key). The docs say admins can manage users, see last login dates and add existing users by email (May and July 2026 entries).
- Stage: connect a single assistant account first, check **Your connections** for Last used and 24h calls, then roll the same prompts to the team. Pin your prompt library (a dated file) so changes to tool behaviour are visible in review.
- Keep each CI or automation job on its own tracker key (the docs allow several keys per workspace, for example one per site or environment), so revoking one does not stop the others.
- Never put the key in client-side code or a repository (the docs call it out).
- Review the changelog monthly. The page is monthly and has "Features and improvements" and "Fixes" under each month, which makes a monthly check cheap. The machine-readable files at https://app.infrasity.com/docs/llms.txt may also be useful for an agent to diff; their contents were not opened for this run.

## FAQ

No ticket themes were provided. These answers come from the existing MCP FAQ and the changelog, not from support data.

- Do I need to upgrade the app? No. It is hosted; changes arrive for everyone.
- My MCP connection stopped. Tokens refresh for up to 30 days. After that, or after a revoke, repeat the connection steps. Settings footnote: tokens last 15 minutes and refresh automatically.
- Can I undo a revoke? Repeat the connection steps; you sign in and approve again.
- Can the assistant change data without asking me? Only the seven confirm tools are server-gated. Others, such as `create_sprint` and `create_topic`, run as soon as called.
- Why did my citation numbers change? See change 5. The definitions changed, so compare within a period only.
- Where do I report an unclear changelog entry? The docs-gap endpoint mentioned in docs-site.md is not used here (not called in this run).

## Change-notice page specification (what to publish instead of a version guide)

Recommendation: keep docs/changelog.md as the record and add a short "Changes that need action" page or section, linked from the top of the changelog. The existing changelog mixes marketing highlights and fixes and has no field saying whether a user must do something, which is the gap this fills.

Each notice should contain:
1. Date and a stable anchor (the changelog uses month headings only, so notices cannot be linked precisely).
2. Who is affected (MCP users, Google-connected workspaces, tracker users, Infrasity accounts only, all users).
3. Action required: "None" or the exact steps. Use the same words as the changelog line "There is nothing to do on your side" for no-action items.
4. Before and after for names that changed: tool names, tool outputs, dashboard card names, limits (40 to 45 prompts).
5. Effect on data: say when metric definitions changed (July, November, December 2026 above) and whether history was recalculated.
6. Deadline or expiry, if any (for example MCP token 30-day refresh window).
7. How to verify (what the user sees in Settings or the assistant).
8. Reversibility: state explicitly that the change cannot be reverted by the user.
9. Link to the docs page for the feature.
10. Machine-readable: since the docs publish .md versions and llms.txt, include the notice in the .md changelog so agents can read it.

Gaps in the current changelog that the spec would close, all counted from docs/changelog.md:
- Entries per month have 5 to 8 headline items plus "Features and improvements" and "Fixes" lists. No entry carries an "action required" label.
- The MCP tool changes are spread over 7 months (April, June, July, August, September, October, November 2026) with no single place listing the renamed or behaviour-changed tools. The tool list page is the only catalog.
- No entry says whether data was recomputed after a counting change.

## Unverified items

- Whether the app or the MCP server has any internal version number: not in the docs.
- Whether the changelog on the live site matches the saved file in docs/ beyond what was saved on 2026-12-31: not re-fetched in this run.
- The `@infrasity/agent-tracker` package version history, update command, and the Cloudflare Worker update procedure: not in the docs (the docs point to the package README, which was not opened).
- Numeric limits behind the GEO write rule set (per-call maximum, prompt length, reserved ids): not in the changelog. Not checked on the managing-prompts page for this guide.
- Contents of the MCP tool list per change (exact old and new return shapes): not in the source.
- Whether citation history was recalculated after July, November and December 2026 changes: not in the source.
- The command output of any check: output format not in the source.
- Ticket themes: no ticket data was provided, so the FAQ has no ticket-driven entries. To improve it, export the last 6 months of support tickets tagged MCP, Google connect or tracker.
- Whether MCP, Google or tracker changes in 2027 exist: the changelog ends at December 2026.
