# Breaking changes audit: Infrasity Content Hub, October 2025 to December 2026

Run on the public docs on 2026-12-31. Sources read: `docs/changelog.md` (15 monthly entries, October 2025 to December 2026) and `docs/documentation-updates.md` (one entry, 2026-11-26). Current docs pages were used only to check the changelog for contradictions.

## Read this first: what this audit is and is not

- There are no versions, tags, commits, diff or API spec. Content Hub is a hosted web app plus an MCP server, with no CLI, public REST API or SDK in the docs. So this is not a diff of two versions. It is a read of the changelog's own words, classified by what users depend on.
- Evidence level: every item below is one changelog sentence. The changelog says what changed, almost never what the old behaviour was. Where the old behaviour is not stated, this page says "before: not in the source" and does not guess. No item was run against the live product.
- Whether a change "breaks" anyone depends on usage the docs cannot show (no telemetry or customer data). Severity is rated on what the text implies, and each rating is a judgement, not a measurement.
- Versioning: no policy is stated and none was supplied. Assumption: the product is a continuously deployed SaaS using calendar months as its release unit (the changelog has one entry per month and no version numbers). Semver does not apply. See the semver section.
- Dates: the changelog gives month only, not day.

## The six surfaces

| Surface | Evidence in the sources |
| --- | --- |
| CLI flags and commands | Not evidenced. The docs describe no CLI. |
| Config format | No config files. The nearest equivalents are in-app settings and limits (cluster prompt cap, scope quotas, alert rules). Covered below as "defaults and limits". |
| Environment variables | Not evidenced as changed. `MCP_ENABLED` appears in the MCP docs (a server-side switch) and not in the changelog. |
| API requests and responses | Only the MCP server. Changelog items on MCP tools are covered below. Tool schemas were not provided, so parameter-level diffs are not verified. |
| Output formats | Dashboards, scores, Slack and HTML reports, PDF and Excel exports, MCP tool output. Many silent changes here. |
| Default values | Free trial length, rows per page, scoring formulas, refresh intervals, engine set. |

## Summary table

Severity scale (from the skill): **Blocks** = blocks the user from doing a task or upgrading; **Some** = breaks some setups or silently changes numbers; **Cosmetic**. "Silent" means nothing errors. "Date" is the changelog month.

| # | Change | Surface | Affected | Detect | Fix | Severity |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | GEO writes follow one rule set: prompt hygiene and length, per-call maximum, reserved ids, targets, trial notice, paused clusters never run (Nov 2026) | API (MCP), validation | Anyone or any assistant creating or editing clusters and prompts through MCP; teams with paused clusters | MCP write tool returns an error, or a paused cluster stops producing runs | Shorten or split prompts, change reserved ids, unpause; exact limits not in the source | Some (Blocks for automated bulk loaders) |
| 2 | Every GEO write MCP tool now returns structured errors (Nov 2026) | API response | Custom MCP clients or prompts that parse old error text | Error handling that matches old strings fails | Parse the new structure; old and new shapes not in the source | Some |
| 3 | OAuth tokens hidden in MCP `get_settings` (Nov 2026) | API response | Anyone who read tokens from `get_settings` output | A field is missing or masked in `get_settings` | Read the connection state in Settings; no token retrieval path in the source | Some |
| 4 | `list_geo_competitors` returns main competitors ranked by share of voice, not the full list (Jul 2026) | API response, changed meaning | Assistants or workflows that treated the result as the complete competitor list | Compare the tool's count with the Competitors page | Use the Competitors page or other tools for the full list; no full-list tool is named in the source | Some |
| 5 | Citations now count only when the brand is named in the answer text (Jul 2026) | Output, silent | Everyone tracking citation rate, share of voice and ranking | Step change in citation rate around July 2026 | Re-baseline; do not compare across the change | Some |
| 6 | GEO score divides by the engines that ran; an engine that did not cite you counts 0; three engines added (Nov 2026) | Output, default, silent | Everyone with a GEO score history; companies where Infrasity switched extra engines on | Score moves when engines are enabled; "Low data" chips | Compare like for like (same engines); ask for which engines are on | Some |
| 7 | Ranking and brand detection redefined several times: weighted rank score (Mar 2026), strict names and aliases and removal of the default #1 (Oct 2026), name and Korean spaced-name detection, generic phrases no longer brand mentions (Dec 2026) | Output, silent | Everyone reading position, rank and mention counts | Position and mention counts differ across these months | Re-baseline per change | Some |
| 8 | Engine methodology changed: GEO prompts Claude "the way claude.ai answers" and counts cited sources; Korean and Japanese prompts asked from their own country; Dev Intelligence AI checks use a new citation method with "more honest" scores (Dec 2026) | Output, silent | GEO users on Claude or in KR/JP markets; Dev Intelligence users | Claude citation rate and Dev Intelligence scores shift in December 2026 | Re-baseline | Some |
| 9 | AEO audit scoring became proportional instead of all-or-nothing (Sep 2026); checks changed (Jun 2026) | Output, silent | Anyone comparing audit scores over time or against targets | Audit diff shows score jump with no page change | Re-run the audit, compare only new runs | Some |
| 10 | Edit scope limits are a floor, not a fixed limit (Aug 2026); progress weighted by status and items over quota shown as Extra (Oct 2026); multi-product scope on a 0 to 200% scale (Nov 2026); Scope counts more item types toward lines and progress (Dec 2026) | Output, defaults, silent | Agency admins and clients using Scope as a delivery commitment | Progress percentage differs from "delivered divided by quota" | Re-read the Scope methodology; docs do not describe it (see contradictions) | Some |
| 11 | Dashboard KPI cards replaced: Pipeline Health by Sprint Clicks (Dec 2025); Published card by a Sprints card and GEO Citation Rate card removed (Nov 2026) | Removed, renamed screen | Dashboard users and anyone who screenshots or reports from it | The card is absent | Use Sprints card, GEO Overview citation rate | Some |
| 12 | Growth Coach pages and the company growth redirect removed (May 2026) | Removed feature | Bookmarkers and anyone using Growth Coach reports | Old URL fails or lands elsewhere | Not in the source; MCP still lists `get_coach_*` tools (see contradictions) | Some |
| 13 | Sprint table lost per-topic Search Console and Analytics columns (Dec 2025); topics lost social share fields (Oct 2025) | Removed | Teams reading those columns or social fields; any data entered in social fields | Columns absent | Topics page and Referrals for metrics; fate of social field data not in the source | Some |
| 14 | A client organisation now only receives its own company's pages and data (Dec 2026) | Behaviour change, access | Agency users and admins who relied on seeing cross-company data in a client organisation | Pages or data you used to see are no longer listed | None stated; use an admin or linked organisation | Some |
| 15 | Free trial now lasts 3 days (Nov 2026) | Default | Trial users and anyone evaluating | Trial expiry date | Not in the source; old length not stated; trial length is not in the docs | Some |
| 16 | Prompt cap per cluster 40 to 45 (Dec 2026) | Limit | Anyone planning around 40 | Dialog text | See contradiction: docs still say 40 | Cosmetic (loosening) |
| 17 | Index check order: Google `site:` first, Search Console as fallback (Oct 2026); in Sep 2026 `site:` was only the fallback when Search Console was not connected | Behaviour, silent | Checklist and Freshness users reading "indexed" verdicts | Verdict flips for pages with no change | Cross-check in Search Console | Some |
| 18 | Cluster links use the cluster slug (Oct 2026) | URL | Bookmarks and shared links to cluster pages | Link 404s or lands on the wrong page (old form not stated) | Re-copy links | Cosmetic |
| 19 | Sign-in and database moved to Auth.js and Neon, "nothing to do" (Aug 2026); email verification and password reset added (Dec 2026) | Behaviour | Email-and-password users | Forced re-login, new verification prompt | Not in the source; sign-up docs do not mention verification | Some (unknown) |
| 20 | GEO redesign: new sidebar (Monitor, Market, Grow), Sources page, rebuilt tables at 20 rows per page, new prompt statuses (Oct and Nov 2026) | Renamed screens | Everyone with training material, screenshots or runbooks | Menu names differ | Docs were rewritten on 2026-11-26 | Cosmetic |
| 21 | Prompt generation: no longer names the tracked company (Sep 2026); scans the site first and uses the OpenAEO method (Dec 2026) | Output | Anyone regenerating prompts | New prompt wording | Regenerate and diff | Cosmetic |
| 22 | Distribution overview now built from GEO prompt runs instead of sprint topics (Nov 2026) | Output, silent | Distribution users | Overview numbers change | Re-baseline | Some |
| 23 | Daily GEO run uses budgeted units, continues where stopped and saves partial results (Nov 2026) | Behaviour, silent | Anyone relying on a full daily run by a time | Days with partial data | None stated | Cosmetic |

Items are numbered as in the detail section below, which is grouped by audience: MCP and automation, silent metric changes, removals and renames, access and defaults, cosmetic.

## Details

Each entry gives before and after. The source rarely gives code, so these are annotated text blocks. "Not in the source" means the changelog does not say.

### MCP and automation (blocks automations, breaks some)

#### 1. One rule set for GEO writes (Nov 2026), stricter validation

```
Before: not in the source (the changelog does not describe the earlier rules).
After (changelog, Nov 2026): creating or editing clusters and prompts follows the same
  rules in the dashboard, the dialogs and MCP:
    - prompt hygiene and length
    - a per-call maximum
    - reserved ids
    - targets
    - a trial notice
  Over-limit banners explain what to change. Paused clusters never run.
Rule values (length, per-call maximum, reserved id list): not in the source.
```

- Who: teams or assistants that bulk-create clusters and prompts through MCP, and anyone with paused clusters.
- Detect: the MCP write tool (for example `create_geo_cluster`, `add_geo_cluster_prompts`) returns a structured error. Paused clusters: no new runs. No detection command is documented, so none is given here.
- Fix: split large batches, shorten prompts, avoid reserved ids. The dashboard dialog documents "up to 100 new prompts at a time" and "at most 40 prompts per cluster". These are UI limits; whether MCP uses the same numbers is not in the source.
- Automated migration: none stated.
- Silent part: the "paused clusters never run" clause may silently stop runs for a cluster someone paused earlier and expected to still be scanned. Not verified.

#### 2. Structured errors from GEO write tools (Nov 2026)

```
Before: not in the source.
After: every GEO write tool returns structured errors.
Error schema: not in the source.
```

- Who: custom MCP clients, scripts, or saved prompts that look for specific old error wording.
- Detect: error handling that stopped matching in November 2026.
- Fix: read the structured fields. No schema is documented.

#### 3. `get_settings` hides OAuth tokens (Nov 2026)

```
Before: not in the source (implied: tokens could appear in get_settings output).
After: OAuth tokens are encrypted at rest and hidden in MCP get_settings.
```

- Who: anyone who read integration tokens through `get_settings`. The docs list `get_settings` as "Read company settings, with an optional key prefix filter" and say nothing about tokens.
- Detect: the field is absent or masked.
- Fix: none stated. This is a security tightening, but it is still a break for any consumer of that field.

#### 4. `list_geo_competitors` changed meaning (Jul 2026)

```
Before: returned the full competitor list.
After:  returns your main competitors ranked by share of voice.
Current docs: "List the competitors that actually appear in share-of-voice data,
              with share % and mention count".
Maximum number returned: not in the source.
```

- Who: assistants or reports that took the tool's output as the configured competitor list. Competitors that never appear in share-of-voice data may no longer show.
- Detect: compare the tool's count with the competitor list in the app.
- Fix: use `list_geo_clusters`, which the docs say returns "competitor domains", for the configured list. That mapping is from the docs and was not tested.
- Related (Jul 2026): the MCP GEO dashboard and prompt breakdown tools "now return actionable insights" and (Jun 2026) include share of voice and trend data. These add output and are additive, but a strict parser could still fail. Output shape not in the source.

#### 5. Reddit citation tool re-checks live (Sep 2026)

`get_cluster_reddit_citations` was added with "a live brand-mention re-check". The current docs say it live-checks by default. This is a new tool, so not a break, and it is listed because calls can be slower or cost more than a cached read. Not verified.

### Silent metric and scoring changes (nothing errors)

These are the changes most likely to be missed. Dashboards keep working and the numbers move. None of the changelog entries says whether history was recomputed. That is the first question for the maintainer.

#### 6. Citation definition (Jul 2026)

```
Before: footer links, bare domains and unrelated citation markers could count as a citation.
After:  a brand counts as cited only when an AI answer mentions it by name in the response text.
```

- Who: everyone. Citation rate and ranking can drop with no change in reality.
- Detect: step change in citation rate in July 2026 charts.
- Fix: treat June and earlier as a different series. Whether history was recomputed: not in the source.
- Same month: fixed Share of Voice counting your share twice (could pass 100%) and Visibility Trend over 100% for competitors; competitors not genuinely cited now stay in the ranking, listed last (before they disappeared).

#### 7. Engine set and score formula (Nov 2026)

```
Before: four engines run (ChatGPT, Claude, Gemini, Perplexity). The earlier score formula: not in the source.
After:  seven engines possible (Google AI Overview, Copilot, Grok added); the score divides by
        the engines that ran; an engine that did not cite you counts as 0.
        Extra engines are switched on per company by Infrasity admins.
```

- Who: everyone with a GEO score. Enabling extra engines lowers or changes the score even if nothing else changed.
- Detect: compare the engines shown on the Engines page with the period you compare against.
- Fix: compare periods with the same engines on.

#### 8. Ranking, mentions and position (Mar, Oct, Dec 2026)

```
Mar 2026: visibility ranking uses a weighted rank score instead of citation rate.
Oct 2026: AI answer ranking uses strict names and aliases, with validation and evidence.
          Fixed: the company ranked as a default #1 instead of its real position.
Dec 2026: brand names with spaces or in Korean now detected; generic phrases such as a
          product category no longer counted as a brand mention.
```

- Who: everyone reading rank, position or mentions. The "default #1" fix means historical positions may have been too good, and the December change can both raise (Korean, spaced names) and lower (generic phrases) mention counts.
- Detect: look for step changes at these months.
- Fix: re-baseline at each date.

#### 9. Provider methodology (Dec 2026, Jun 2026)

```
Dec 2026: GEO prompts Claude the way claude.ai answers and counts the sources it cites.
Dec 2026: Korean and Japanese prompts are asked from their own country.
Dec 2026: Dev Intelligence AI checks use the Scrapeless and OpenAEO citation method,
          with more honest readiness and benchmark scores.
Jun 2026: Dev Intelligence citation checks run on updated Claude models.
```

- Who: Claude citation trend readers, KR/JP prompt owners, Dev Intelligence users comparing readiness or benchmark scores to older runs.
- Detect: step changes in December 2026.
- Fix: re-run and compare only new runs. Saved runs (Jun 2026) keep old scores, so a "Recent runs" list can mix methods.

#### 10. AEO audit scoring (Sep 2026, Jun 2026)

```
Sep 2026: scoring is now proportional instead of all-or-nothing.
Jun 2026: the audit checks page details and social cards more thoroughly and flags fewer pages incorrectly;
          GEO audit pass and fail calls fixed.
```

- Who: anyone with an audit score target or history. A page's score can change with no edit.
- Detect: use "Changes from Last Audit". The docs say it appears when the same URL was audited before.
- Fix: re-run and use the new run as baseline.

#### 11. Scope semantics (Aug, Oct, Nov, Dec 2026)

```
Aug 2026: edit scope limits are a floor instead of a fixed limit.
Oct 2026: progress is weighted by status instead of counting only published items;
          items beyond a manual quota show as Extra; over-delivery reads above 100%.
Nov 2026: multi-product scope on a 0 to 200% scale.
Dec 2026: counts Distribution and GitHub hubs toward their lines; counts Final Draft Approved
          and Writing items toward progress.
Weights per status: not in the source.
```

- Who: agency admins and clients who read Scope as contract delivery ("Are we getting everything we're paying for?", per the Scope page).
- Detect: progress that does not equal delivered divided by quota.
- Fix: ask for the weights. The current Scope page documents "Delivered / quota", a Complete and Over state and no weighting or Extra (see contradictions).

#### 12. "Indexed" verdicts (Sep, Oct 2026)

```
Sep 2026: indexing falls back to a site: search check when Search Console isn't connected.
Oct 2026: the index check asks Google site: first and uses Search Console as a fallback.
Sep 2026 fixes: GSC index checker picked the wrong property; historical impressions
          overrode an unindexed verdict; Checklist indexed and not-indexed flip-flop (Nov 2026).
```

- Who: Checklist and Freshness users, the notifications bell ("published-but-not-indexed").
- Detect: verdict changes without page changes.
- Fix: confirm in Search Console. Order reversal means a `site:` result now wins when it exists.

#### 13. Distribution overview source (Nov 2026)

"We fixed the Distribution overview, which is now built from GEO prompt runs instead of sprint topics." It is described as a fix, but it changes what the numbers mean. Affected: Distribution users. Detect: overview counts change. Fix: re-baseline. Classified here as a behaviour change.

### Removed or renamed

#### 14. Dashboard KPI cards (Dec 2025, Nov 2026)

```
Dec 2025: Sprint Clicks replaces the Pipeline Health card.
Nov 2026: a Sprints card (sprint dropdown, per-status topic lists) replaces the Published card.
          The GEO Citation Rate card is removed, so the KPI row has four cards.
```

- Who: users and reports built on the old cards.
- Fix: Sprints card; GEO Overview citation rate. The current dashboard docs still list "Published (30d)" and a screenshot named `dashboard-legacy.png` (see contradictions).

#### 15. Growth Coach (May 2026)

"We've removed the old Growth Coach pages and the broken company growth redirect." Before: Growth Coach reports (introduced Nov 2025, still refreshed Dec 2025). After: pages removed.

- Who: bookmarkers, and teams that used the written report.
- Detect: old `/growth` style link fails (exact URL not in the source, so not given).
- Fix: not in the source. The MCP docs still list five `get_coach_*` tools ("Latest growth-coach report", and others) and the MCP overview mentions "coach insights".

#### 16. Removed fields and columns (Oct 2025, Dec 2025)

```
Oct 2025: social share fields removed from topics.
Dec 2025: per-topic Google Search Console and Google Analytics metric columns removed from the sprint table.
```

- Who: anyone who entered social share text or read per-topic metrics in the sprint table.
- Fix: Topics page and Referrals show Search Console metrics (the changelog says so for topics, Nov 2025). Where existing social share data went: not in the source.

#### 17. Cluster links and pages (Oct 2026)

"We fixed cluster links to use the cluster slug." Old link format: not in the source. Someone with saved or shared cluster links may need new ones.

#### 18. Navigation and screen names (Mar, Oct, Nov 2026, and docs on 2026-11-26)

```
Mar 2026: GEO sidebar: Overview, All Prompts, Prompt Research, AEO Audit, then clusters.
Nov 2026: sidebar organised into Monitor, Market and Grow with live counts;
          Sources, Listicles, Reddit and Distribution rebuilt, 20 rows per page.
Docs 2026-11-26: Recommendations section removed ("Do these next" on the GEO Overview);
          prompt statuses now Owned, Cited, not first, Dropped, Never cited;
          Sources page keeps the URL /geo-dashboard/citation-domains.
```

- Who: trainers, support, runbooks and screenshots. No error, only different words and positions.
- The Recommendations tab: the Sprint page docs show it as "coming soon", the docs-updates page says the app has no Recommendations page, and MCP still lists `get_sprint_recommendations` and `list_geo_recommendations` (question 7).

### Access and defaults

#### 19. Client organisation isolation (Dec 2026)

"A client organisation now only ever receives its own company's pages and data." Dec 2025 fixed related leaks (sprint dropdown listing other companies' sprints). Before: not in the source.

- Who: agency admins and any user who saw another company's pages through a client organisation.
- Detect: pages or data missing that you used to see.
- Fix: not stated. The Oct 2026 note says admins can link two client organisations so people can switch between dashboards.
- This is a security fix and also a behaviour change.

#### 20. Free trial length (Nov 2026)

"The free trial now lasts 3 days." Previous length: not in the source. No trial length appears in the docs, so users cannot find the policy. Affected: prospects and anyone planning an evaluation longer than 3 days.

#### 21. Sign-in stack and email accounts (Aug, Dec 2026)

```
Aug 2026: sign-in and the database moved to Auth.js and Neon. "There is nothing to do on your side."
Dec 2026: email verification and password reset added for accounts.
Current sign-up docs: Google or email and password, work-email rule, minimum 6 characters;
          no mention of email verification or password reset.
```

- Who: email-and-password users. Unknown whether existing accounts are asked to verify, or whether sessions were ended at migration. Not verified.

#### 22. Limits and defaults (Dec 2026, Jun 2026, Oct 2025)

```
Dec 2026: cluster prompt cap 40 -> 45 (loosening).
Jun 2026: Prompts tables paginated at 15 per page; the 30-prompt limit in the cluster dashboard removed.
Oct 2026: the listicle cap is gone.
Oct 2025: topics can only be created inside a sprint.
Nov 2026: Checklist data refreshes every 12 hours for all organisations (before: not in the source).
```

- Loosened limits are not breaks for existing use. The 45 and 40 conflict is a docs-versus-changelog contradiction (below).
- "Topics can only be created inside a sprint" is a restriction at the time of the October 2025 release; whether earlier standalone topics existed is not in the source.

### Cosmetic

- New light theme and darker text colours (Feb 2026); badge colours blue and green for Approved and Published (Dec 2025); mobile layout (Dec 2026); tables with 20 rows per page (Nov 2026).
- Prompt generation: no longer names the tracked company (Sep 2026); scans your site first, OpenAEO method (Dec 2026). Outputs differ, nothing errors.
- Daily GEO run: budgeted units, resumes, saves partial results before the deadline (Nov 2026). Days may have partial data.
- Sprints get a Publish Location column at the end of the table (Jul 2026). A saved layout or export that assumes the last column may shift; not verified.

## Silent behaviour changes: search result

Searched both files for: "now", "instead of", "no longer", "removed", "only", "stricter", "default", "replaces", "floor", "limit", "cap", "moved". Silent changes were found (items 5 to 13, 17, 22, 23). The one place the changelog marks a silent change as safe is "Sign-in and the database moved to Auth.js and Neon. There is nothing to do on your side" (Aug 2026). That claim is accepted but unverified.
Not ruled out: any change not written in the changelog. The page covers only what was announced.

## Contradictions between the changelog and the current docs

Each is a question, not a conclusion.

| # | Changelog says | Current docs say | Page |
| --- | --- | --- | --- |
| C1 | Cluster limit is 45 prompts (Dec 2026) | At most 40 per cluster; Auto-Monitor cannot be turned on with more than 40 | `geo-dashboard/clusters/managing-prompts`, `auto-monitor` |
| C2 | Dev Intelligence "now has four tabs" (Dec 2026) | "The five tabs" | `dev-intelligence/overview` |
| C3 | Dev Intelligence AI checks use the Scrapeless and OpenAEO method | Citation Check uses Perplexity Sonar only | `dev-intelligence/citation-check` |
| C4 | Sprints card replaced the Published card; Citation Rate card removed; four cards (Nov 2026) | Published (30d) card listed; screenshot named dashboard-legacy | `content-planning/dashboard` |
| C5 | Scope is weighted, has Extra, 0 to 200% scale, floor limits | Delivered / quota with Complete and Over; no weighting | `content-planning/scope` |
| C6 | Growth Coach pages removed (May 2026) | MCP lists five `get_coach_*` tools and "coach insights" | `mcp-integrations/available-tools`, `overview` |
| C7 | Email verification and password reset (Dec 2026) | Not mentioned | `getting-started/sign-up-and-sign-in` |
| C8 | Sprint tabs: Recommendations (listed in the screenshot) | "coming soon" tabs; docs-updates says there is no Recommendations page; MCP has recommendation tools | `content-planning/sprints` |
| C9 | Sprints run 20th to 20th (Oct 2025) | "typically one month"; Scope resets on the 1st ("Resets Nov 1"); Sprint Clicks uses sprints "started last calendar month" | sprints, scope, dashboard |
| C10 | MCP rule: per-call maximum for GEO writes | Dialog says up to 100 per batch; MCP limit not stated | `managing-prompts`, `available-tools` |

## Semver assessment

- Not applicable under the stated assumption: no versions are published, no policy exists, and the user said no policy is followed. Nothing to bump.
- If the team did use semver, any announced release that contains items 1 to 4 (MCP behaviour) or 14 to 16 (removals) would be a major under the usual rule that removing or changing existing behaviour is breaking. The Nov 2026 and Jul 2026 MCP changes were shipped in a monthly release with no version label, so a consumer cannot tell them from additive releases.
- Recommendation: (a) publish a short versioning statement, even "calendar versioned, MCP tools are best effort" is better than none; (b) tag each changelog entry with a "Breaking" label, which this changelog never does; (c) give MCP tools a version or a deprecation window, since MCP clients are the only automated consumers; (d) for metric definition changes (items 5 to 11) add a "series change" note and state whether history was recomputed. A compat flag is only worth asking for on MCP.

## Not verified and questions for the maintainer

Not verified: all items are from changelog text. Nothing was run against the product. No usage data, customer data, tickets, API spec, tool schemas or repo were available. To check more, supply the MCP tool schemas for two dates, and usage data for the MCP write tools, `get_settings`, `list_geo_competitors`, Scope and the dashboard cards.

1. Were citation rate, ranking and score history recomputed after the July 2026 citation change, the Nov 2026 score formula, the Oct 2026 ranking change and the Dec 2026 methods? If not, which dates should users treat as series breaks?
2. What are the exact limits in the Nov 2026 write rules (length, per-call maximum, reserved ids), and do they match the dialog limits (100 per batch, 40 or 45 per cluster)?
3. Which is current: 40 or 45 prompts per cluster, and does Auto-Monitor use the same number?
4. What did old and new errors look like for GEO write tools? Is a schema published?
5. Which tokens did `get_settings` previously return, and was anything depending on it?
6. Does `list_geo_competitors` have a cap, and is there a tool for the full competitor list?
7. Is there still a Recommendations tab, and are `get_coach_*`, `get_sprint_recommendations` and `list_geo_recommendations` still backed by features?
8. What are the Scope status weights, and how are Extra and the 0 to 200% scale defined?
9. What was the free trial length before 3 days, and where is the trial policy documented?
10. Did the Auth.js and Neon move end sessions, and are existing email accounts asked to verify?
11. Old URLs: what happened to the Growth Coach URL, the cluster link format and the company growth redirect?
12. Is the dashboard doc screenshot (dashboard-legacy) still what customers see?
13. Should any removal or default change above (Growth Coach, trial length, client isolation) have had an upgrade notice? None of them is labelled breaking in the changelog.
14. Sprints: are cycles 20th to 20th or calendar months?
15. Which of the 23 items should be marked "breaking" in the public changelog now?

## Method and limits

- Counted from the files: 15 changelog entries (Oct 2025 to Dec 2026) and 1 documentation-updates entry.
- Docs cross-checked only by searching the local copy of the public docs (75 pages). No live page was opened for this run, so no web page is cited.
- No numbers on affected users exist. Severity is a judgement from the text.
