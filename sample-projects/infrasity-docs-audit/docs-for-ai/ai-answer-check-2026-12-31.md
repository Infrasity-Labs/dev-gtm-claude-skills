# AI answer check: Infrasity Content Hub docs

Run on: the public docs at https://app.infrasity.com/docs, snapshot of 2026-12-31 (75 Markdown pages in docs/).
Role: Claude Docs Lead. Folder: Docs for AI.

## Status in one paragraph

No AI assistant was queried. The only assistant available for this run is the one writing this file, and no other tool (ChatGPT, Gemini, Perplexity, Google AI Overview, Copilot, Grok or any AI search) could be reached. The skill requires at least two assistants to be queried and forbids answering on their behalf. So this file follows the skill's "no assistant" path: steps 1, 5 and 7 are done; step 4 is written as predicted risks labelled "prediction, not tested"; steps 2, 3 and 6 are "not run". There are no verbatim answers, no grades and no accuracy figures in this file. Nothing here says what any assistant actually answers.

## 1. Method

- Questions: 20, all synthetic (written by me from the docs and the product areas; none come from tickets, search logs or support). Real developer wording will differ. Replace or add real questions when logs exist.
- Source of truth: docs/ at the snapshot date, plus docs/changelog.md and docs/documentation-updates.md (release notes). Where two of those disagree the question's truth statement says so.
- Mix: 5 version-sensitive (Q1 to Q5), 3 comparison (Q6 to Q8), 12 other (Q9 to Q20).
- Competitor facts: Q8 mentions competitor tools. I did not open any competitor page, so no competitor fact is claimed. The truth statement covers only what the Content Hub docs say.
- Web pages opened for this run: https://app.infrasity.com/docs/llms.txt (to check how the index describes the docs and which pages it lists). Everything else was read from the local Markdown files.
- Step 2 (ask each question in a fresh session on each tool): not run, no tool available.
- Step 3 (grade): not run, no answers exist.
- Step 6 (accuracy per tool and question type): not computed, no answers exist.

## 2. Question table (all synthetic)

Doc URLs are under https://app.infrasity.com/docs. "Release notes" means /changelog.

| ID | Type | Question (synthetic, developer wording) | True answer (from the docs) | Docs page |
|---|---|---|---|---|
| Q1 | Version-sensitive | Which AI engines does Content Hub track? | By default four: ChatGPT, Claude, Gemini, Perplexity. Google AI Overview, Copilot and Grok were added in November 2026 but are switched on per company by Infrasity, so a given company sees four to seven. Google AI Mode shows a disabled "Coming soon" Add button. Note: /llms.txt and the changelog headline say seven engines; the Overview and Engines pages say four by default. | /geo-dashboard/engines, /geo-dashboard/overview, /changelog |
| Q2 | Version-sensitive | How many prompts can one cluster hold? | Conflict inside the docs. Managing prompts says at most 40. The December 2026 changelog says "up to 45, up from 40". Auto-monitor refuses clusters over 40. The correct current limit cannot be confirmed from the docs alone. | /geo-dashboard/clusters/managing-prompts, /geo-dashboard/clusters/auto-monitor, /changelog |
| Q3 | Version-sensitive | How many tabs does Dev Intelligence have and what are they? | Conflict inside the docs. The Dev Intelligence overview lists five tabs (Citation Check, Agent Analytics, Install & Keys, Agent Citations, Agent Benchmark). The December 2026 changelog says the redesigned dashboard "now has four tabs with shared filters" and adds agent sessions, flows, errors, purpose and readiness views. Dev Intelligence is in alpha and not available to every account. | /dev-intelligence/overview, /changelog |
| Q4 | Version-sensitive | Does Content Hub track Google AI Mode? | No. Google AI Mode appears as a chip with a disabled Add button and the tooltip "Coming soon". Google AI Overview is a different engine and can be enabled per company. | /geo-dashboard/engines |
| Q5 | Version-sensitive | What is Docs compare and how do I use it? | Only the December 2026 changelog describes it: it reads each docs page once as a developer and once as an AI agent, checks it against documentation-and-ADRs norms, finds comparable docs from your docs URL and opens a report with what to fix first. The changelog links to the Dev Intelligence overview, which does not mention Docs compare. No dedicated page yet. | no page yet (release note only: /changelog) |
| Q6 | Comparison | Do I still need Google Search Console and GA4 if I use Content Hub? | Content Hub reads them, it does not replace them. Referrals pulls clicks, impressions and position from Search Console and sessions and users from GA4, and splits traffic by AI crawler. Referrals is empty until both are connected. The integration screens only read and store which property to report on. | /integrations/connect-google-search-console, /integrations/connect-ga4, /performance-reporting/referrals |
| Q7 | Comparison | What can I do through the MCP server that I cannot do in the web app, and the other way round? | The docs say everything is available as individual MCP tools that map to product functions, with no arbitrary query tool, no scheduled automation and no admin operations. Distribution tools work only where Distribution is enabled (today Infrasity accounts) and Scope tools are Infrasity accounts only. Reads mostly come from regularly synced tables, not live. The docs do not list features that exist only in MCP. | /mcp-integrations/overview, /mcp-integrations/available-tools, /mcp-integrations/security-and-access |
| Q8 | Comparison | How does Content Hub compare with other AI visibility tools such as Profound or Otterly? | The Content Hub docs contain no competitor comparison and name no competitor tools. Competitor facts: not verified (no competitor page opened). A correct answer says the docs do not compare, and describes only what Content Hub does: GEO tracking across its engines, competitor share of voice, sprints, audits, MCP. | no page yet |
| Q9 | Other | Can I sign up with a personal Gmail address? | No. Both Google and email sign-up require a work or company email. Email sign-up also needs first name, last name and a password of at least 6 characters. | /getting-started/sign-up-and-sign-in |
| Q10 | Other | What does onboarding do and how long is it? | A nine-step wizard: company info, website analysis, select themes (up to three, per the FAQ), generate clusters, first cluster results (about 30 seconds), competitors, citation domains, all prompts, ready. It is skipped if your email domain already matches a company. The quickstart says first dashboards take about ten minutes. | /getting-started/onboarding, /guides/faq |
| Q11 | Other | What do Fresh, Aging and Stale mean on Freshness? | Counted from the published date: Fresh is 30 days or fewer, Aging 31 to 89, Stale 90 or more. Topics without a published date are not listed. Minor wording conflict: the page's own table says "Under 30 days" for Fresh. | /content-planning/freshness, /guides/faq |
| Q12 | Other | How do I connect Search Console? | Settings > Integrations > API Integrations, Google Search Console row: Connect, sign in with the Google account, pick the property under Connected Site, Save. An exact domain match is selected and saved automatically. | /integrations/connect-google-search-console |
| Q13 | Other | How do I authenticate to the Content Hub MCP server? Do I need an API key? | OAuth sign-in and approve; no API key. Tokens refresh silently for up to 30 days. Endpoint https://app.infrasity.com/api/mcp accepts POST only. Revoke under Settings > Integrations > AI Connections (MCP) > Your connections. MCP is behind a rollout switch and can be Disabled. | /mcp-integrations/security-and-access, /mcp-integrations/connecting-claude-desktop, /mcp-integrations/faq-and-troubleshooting |
| Q14 | Other | What are the rate limits of the MCP server? | 120 calls per minute and 2,000 calls per hour per connection. | /mcp-integrations/security-and-access |
| Q15 | Other | Which MCP tools can change data without asking me first? | Server-side confirm:true covers seven tools: update_sprint, delete_sprint, update_topic, delete_topic, set_ga_property, set_integration_defaults, update_settings. These return a preview without it. create_sprint, create_topic, move_topic, create_geo_cluster, add_geo_cluster_prompts, scan_distribution_topic, decide_distribution_recommendation and check_distribution_llm_citation run immediately. | /mcp-integrations/security-and-access, /mcp-integrations/available-tools |
| Q16 | Other | How do I install the agent tracker on my docs site? | Dev Intelligence > Install & Keys: generate an API key (starts with infra_live_), then either Code (npm install @infrasity/agent-tracker, add middleware.ts with withAgentTracking, put INFRASITY_API_KEY in .env.local) or No-code (deploy a Cloudflare Worker with INFRASITY_API_KEY and ORIGIN_URL, point your domain at it). Traffic shows within about a minute. The key is shown in full only once. | /dev-intelligence/install-keys |
| Q17 | Other | What does Citation Check do? | Sends five prompts (Discovery, Integration, Getting Started, Troubleshooting, Comparison) to Perplexity Sonar and checks whether each answer cites a page on your docs domain. Citation Rate is green at 60% or more, amber 30 to 59%, red below 30%. | /dev-intelligence/citation-check |
| Q18 | Other | What does citation rate mean and what is the "Within noise" chip? | Share of checked AI answers that cite your site, shown with a margin of error such as plus or minus 2.2. "Within noise" means the change since the previous period is smaller than sampling noise; "Real change" means it is not. | /guides/faq, /geo-dashboard/overview |
| Q19 | Other | Is there a REST API or SDK for Content Hub? | The docs describe no public REST API and no SDK for the product. Programmatic access is through the MCP server. The only npm package named is @infrasity/agent-tracker, for Dev Intelligence agent tracking on your own docs site. The only HTTP endpoint documented is the docs-gap report endpoint for agents. The docs do not state outright that no REST API exists. | no page yet (closest: /mcp-integrations/overview) |
| Q20 | Other | What happens if the docs do not answer my question? | An agent following llms.txt says the docs do not cover it and POSTs a gap report to /docs/api/docs-gap (question 8 to 500 characters). On 202 it says the gap was reported; on 400, 413, 429, 502, 503 it says the report was not sent. Each distinct question becomes one GitHub issue labelled docs-gap; repeats add comments. | /guides/when-the-docs-dont-have-the-answer, /llms.txt |

## 3. Verbatim answers appendix

Not run. No assistant was queried, so there are no answers to quote. No answer text, tool name or model name is recorded because none exists. Q1 to Q20 have no answer and no grade.

## 4. Grading table

| ID | Tool | Date | Answer | Grade | Docs cited |
|---|---|---|---|---|---|
| Q1 to Q20 | none | n/a | not run (no assistant available) | not run | not run |

## 5. Root causes: predicted risks (prediction, not tested)

These are risks I see in the docs themselves. Whether an assistant is actually wrong on any of them is unknown until the set is run.

| ID | Predicted risk (prediction, not tested) | Cause category |
|---|---|---|
| Q1 | An assistant may say Content Hub tracks four engines, or seven, without the per-company switch. The sources disagree in emphasis: llms.txt and changelog lead with seven, Overview says four by default. | ambiguous wording |
| Q2 | An assistant may give 40 or 45. The product docs say 40, the newest release note says 45, and the product page was not updated. | outdated version |
| Q3 | An assistant may say five tabs or four. Overview page predates the December redesign. | outdated version |
| Q4 | Likely confusion between Google AI Mode and Google AI Overview, and a claim that AI Mode is tracked. | ambiguous wording |
| Q5 | Docs compare exists only in a release note, with no page and no llms.txt entry (checked in /llms.txt, 2026-12-31). An assistant is likely to say "no answer" or invent steps. | page missing |
| Q6 | An assistant may say Content Hub replaces Search Console and GA4, or may not know it needs both connected. Information is spread over three pages with no comparison. | page buried |
| Q7 | An assistant may claim MCP exposes more or less than the app, or that MCP can run any query. The "not a database backdoor" point is in prose, not a direct answer block. | page buried |
| Q8 | Highest risk of invented claims: assistants are likely to rely on third-party posts and make feature or pricing comparisons. The docs have no comparison and (per the brief) no pricing. | page missing; relies on third-party posts |
| Q9 | Low risk; direct statement exists. Possible: an assistant says "free, no work email needed" from generic SaaS patterns. | none expected |
| Q10 | Risk of mixing "nine steps" with the quickstart's ten-minute promise (the quickstart does not cover the wizard). Up to three themes appears only on the FAQ. | page buried |
| Q11 | Boundary at day 30 reads two ways on the Freshness page ("30 or fewer" vs "Under 30 days"). | ambiguous wording |
| Q12 | Low risk. | none expected |
| Q13 | Risk that an assistant says "generate an API key" (Dev Intelligence has keys, MCP does not), or lists MCP as always available when it is behind a rollout switch. | ambiguous wording |
| Q14 | Rate limits are stated on one page only, in the middle of the security page, and not in the MCP FAQ or tools catalog. Likely "no answer" or a guess. | page buried |
| Q15 | Risk of "all write tools need confirm". The exception list is a callout, not the first sentence of the topic. | ambiguous wording |
| Q16 | Risk of mixing the MCP OAuth flow with the tracker's API key. | ambiguous wording |
| Q17 | Risk that an assistant says Citation Check tests ChatGPT or all engines (it is Perplexity Sonar only). | ambiguous wording |
| Q18 | Low to medium: the margin of error and chip are described on the Overview and FAQ, not in the glossary lead. | page buried |
| Q19 | The docs never say "no REST API". Assistants are likely to invent an API or SDK, or treat the tracker package as a product SDK. | page missing |
| Q20 | Low risk: llms.txt carries the instruction itself. Risk is only for assistants that do not read llms.txt. | none expected |

## 6. Fix list

Titles and first paragraphs are proposals for the docs team. Wording is limited to what the docs state today. Items marked "confirm" need the product team's answer before publishing.

### A. Contradictions to resolve first (they feed Q1 to Q3)

1. Prompt limit per cluster: Managing prompts and Auto-monitor say 40; the December 2026 changelog says 45. Confirm the current limit, then update /geo-dashboard/clusters/managing-prompts and /geo-dashboard/clusters/auto-monitor (or amend the changelog). Add a version label such as "Limit as of December 2026: <N>".
2. Dev Intelligence tabs: the overview says five tabs; the changelog says four. Confirm, update /dev-intelligence/overview, and update the "five Dev Intelligence tabs" link text on Agent Analytics and Install & Keys.
3. documentation-updates.md has no entry after 2026-11-26, while the changelog has December 2026 releases (Dev Intelligence redesign, Docs compare, 45 prompts). Add a dated entry stating what was or was not documented.
4. Quick start and Sprints name the field "MSV (Ahrefs)" while the Sprints page says the volume is "powered by Keyword Everywhere" and Settings shows Ahrefs as "Connected" (static label). Confirm the source and use one name. (Not in the question set; found while checking truth statements.)
5. Freshness page: use "29 days or fewer" or "30 days or fewer" consistently in the table.

### B. Direct-answer blocks (add as the first paragraph under the title)

- Engines (/geo-dashboard/engines): "Content Hub tracks ChatGPT, Claude, Gemini and Perplexity for every company. Google AI Overview, Copilot and Grok are switched on per company by Infrasity (since November 2026). Google AI Mode is not available yet." Also use this sentence in the llms.txt summary so it no longer says seven without the condition.
- Security & Access (/mcp-integrations/security-and-access): lead with "Authentication is OAuth, with no API key. Each connection is limited to 120 calls per minute and 2,000 per hour. Seven tools need confirm: true; other write tools run immediately." Repeat the rate limits in the MCP FAQ.
- Citation Check: first sentence "Citation Check tests Perplexity Sonar only. It does not test ChatGPT, Claude or Gemini."
- Onboarding: add "Pick up to three themes" in the step 3 text itself, not only in the FAQ.
- Freshness: first sentence "Fresh is 30 days or fewer since the published date, Aging is 31 to 89, Stale is 90 or more."

### C. New or changed pages

- Docs compare (Q5): create /dev-intelligence/docs-compare (or a section on the Dev Intelligence overview) with inputs, what the report contains, availability (alpha status) and a screenshot. Link it from the changelog entry. Confirm availability before publishing.
- "Content Hub and other tools" or "How Content Hub fits with your stack" (Q6, Q8): one canonical page that states how Content Hub relates to Search Console, GA4 and Ahrefs (what it reads), plus a sentence "This page does not compare Content Hub with other vendors". If the team wants vendor comparisons, each competitor fact needs a cited public source and a review date. Confirm with the product team whether to publish comparisons at all.
- "Programmatic access" (Q19): short canonical page stating the surfaces: web app and MCP server; no public REST API or SDK is documented; the agent tracker package is for tracking docs traffic only; the docs-gap endpoint is for agents reporting gaps. Confirm that no public REST API exists before publishing. Link from the docs home and llms.txt.
- MCP versus web app (Q7): add a "What MCP can and cannot do" section at the top of the MCP overview, listing the three limits (no arbitrary query, no scheduled jobs, account-gated Distribution and Scope).

### D. Version labels

- Add "Applies to: December 2026 release" style labels (or a "Last verified" date) to Engines, Managing prompts, Dev Intelligence overview and Docs compare. Mark Dev Intelligence "Alpha" in the page title or first line, not only in a callout.
- Mark Google AI Mode "Not available yet (Coming soon)" in /geo-dashboard/overview as well as Engines.

### E. llms.txt entries

Observed /docs/llms.txt on 2026-12-31: it lists the six Dev Intelligence pages and the changelog, contains the docs-gap instruction, and describes the product as tracking seven engines.
- Add a Docs compare entry once the page exists.
- Add a "Programmatic access" entry and a "Comparison with other tools" entry once those pages exist.
- Reword the one-line summary to "tracks ChatGPT, Claude, Gemini and Perplexity, plus Google AI Overview, Copilot and Grok where enabled for the company".
- Add the rate-limit and OAuth facts to the Security & Access description (it already mentions rate limits in the title line only).

### F. Canonical pages per topic

| Topic | Canonical page | Other pages must link to it |
|---|---|---|
| Tracked engines | /geo-dashboard/engines | overview, quickstart, llms.txt, changelog |
| Cluster limits | /geo-dashboard/clusters/managing-prompts | auto-monitor, changelog |
| MCP auth and limits | /mcp-integrations/security-and-access | overview, FAQ, tools |
| Dev Intelligence tabs | /dev-intelligence/overview | tab pages |
| Docs compare | new page | changelog, overview |
| Programmatic access | new page | home, MCP overview |

## 7. Accuracy summary

Not computed. No answers exist, so there is no accuracy per tool or per question type, and none should be inferred from this file. The 20-question sample is also small, so any figures from a first real run should be read per question, not as a rate.

## 8. Retest plan

1. Trigger now: after fixes A and B land (contradictions and direct-answer blocks).
2. Trigger each release: rerun at least Q1 to Q5 (version-sensitive) after each monthly changelog entry, and the whole set quarterly.
3. Before the first real run: choose at least two assistants or AI search tools that can be queried, record tool, model name if shown and date for each, ask every question in a fresh session with the question text as written, with no hints, save answers verbatim, and note whether the docs were cited.
4. Replace synthetic questions with real ones as soon as data exists. To do this, export: docs search queries (with zero-result queries), support or community tickets tagged by topic, and AI-crawler or agent traffic by page (Dev Intelligence Agent Analytics). Keep the 5 version-sensitive and 3 comparison slots.
5. Competitor comparisons (Q8): before they are graded, open each competitor's own public page, record its URL and date, and state the true answer from it.
6. Grade as correct, partly correct, wrong, outdated or no answer. Compute accuracy per tool and per question type only from the table, and only once there are enough answers per type to avoid reading a trend into a small sample.
7. Re-check that every wrong or outdated answer has a root cause and a docs fix; close the loop in the docs-gap issues (label docs-gap) when a page is added.

## Limits of this run

- No assistant was queried; no answer, grade or accuracy exists.
- Questions are synthetic.
- Competitor facts were not verified.
- Only llms.txt was opened on the live site; the other truth statements come from the saved Markdown snapshot of 2026-12-31, and the live app was not inspected.
