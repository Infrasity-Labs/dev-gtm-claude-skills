# Support themes: what users are expected to ask, and where the docs fall short

Run date: 2026-12-31. Run on: the public Infrasity Content Hub docs (75 pages at https://app.infrasity.com/docs, saved as Markdown), checked against the live site where noted. No ticket, chat or community export was provided.

## 1. Sample summary and what this report is

The request was: no tickets are available, so use the FAQ pages and the troubleshooting text in the docs to list the questions the docs already expect, find the ones with no clear answer, and say which are likely product issues.

So the 'tickets' below are **expected questions**, not real customers. Each row is one question the docs already answer or imply. Consequences:

- Counts are the number of expected questions in a theme. They are **not** ticket volume and say nothing about how often users ask. No percentages are shown: the sample is a list of 67 questions that I built, not a sample of users.
- Ranking by 'count times severity' therefore ranks where the docs carry the most question surface and risk. Severity (1 to 3) is my judgment: 3 = blocks setup or makes users distrust data, 2 = confusing but recoverable, 1 = minor.
- Personal data: none present. Nothing was removed because no customer text was used.
- Source column: **FAQ** = docs/guides/faq.md; **MCP FAQ** = docs/mcp-integrations/faq-and-troubleshooting.md; **Callout** = a gotcha or warn callout elsewhere; **Inline** = troubleshooting text inside a page; **Inferred** = a question the docs content makes likely but never states (lowest confidence); **Verified on live site** = checked on https://app.infrasity.com/docs.
- Pages searched for the answer: the 75 Markdown files in docs/, searched for each topic, plus the live Markdown and HTML of the Claude Desktop page, the sign-in page and the changelog. Release notes used: docs/changelog.md (Dec 2026 back to May 2026). Product version: not stated in the docs; I treated the December 2026 changelog as current.

Totals: 67 expected questions in 11 themes. Docs answer: clear 50, partial 8, conflicting 1, none 8.

## 2. Tagged question table

Cause tag rule: the primary cause this question would carry if a user raised it as a ticket. Skill tags used as written. I added one extra value, **answered (no docs gap)**, for questions whose answer is clear and sits where the symptom appears; forcing one of the seven causes onto those would label a working doc as broken. Where a documented limitation is the cause, the tag is **product bug** or **feature request**.

| # | Source | Expected question | Answer page in docs | Answer status | Primary cause tag | Theme |
|---|---|---|---|---|---|---|
| Q01 | FAQ | Why does MSV show 0 for a keyword that clearly has demand? | https://app.infrasity.com/docs/guides/faq | Partial (says probably not fetched; no how or when) | unclear doc | T1 |
| Q02 | Callout | Why do GSC Clicks, GA4 Sessions and MSV show 0 on Topics? | https://app.infrasity.com/docs/content-planning/topics | Clear | answered (no docs gap) | T1 |
| Q03 | Callout | Why does Sprint Clicks show 0 on the dashboard? | https://app.infrasity.com/docs/content-planning/dashboard | Clear | answered (no docs gap) | T1 |
| Q04 | Callout | Why is the Referrals table empty when the cards show numbers? | https://app.infrasity.com/docs/performance-reporting/referrals | Clear | answered (no docs gap) | T1 |
| Q05 | Inline | Charts are empty right after setup: how long should I wait? | https://app.infrasity.com/docs/guides/set-up-your-workspace | Partial (says 'can take time', gives no duration) | unclear doc | T1 |
| Q06 | Inline | What do the Reconnect GA4 and Reconnect GSC banners mean? | https://app.infrasity.com/docs/performance-reporting/referrals | Clear | answered (no docs gap) | T1 |
| Q07 | Callout | Why do Marketing MIS rows show Not set and dashes? | https://app.infrasity.com/docs/performance-reporting/marketing-mis-report | Clear | answered (no docs gap) | T1 |
| Q08 | MCP FAQ | The browser said 'Site can't be reached' after I signed in | https://app.infrasity.com/docs/mcp-integrations/faq-and-troubleshooting | Clear | answered (no docs gap) | T2 |
| Q09 | MCP FAQ | The browser did not open to sign in | https://app.infrasity.com/docs/mcp-integrations/faq-and-troubleshooting | Partial (generic: check link or OS default browser) | unclear doc | T2 |
| Q10 | MCP FAQ | My connection stopped working, how do I reconnect? | https://app.infrasity.com/docs/mcp-integrations/faq-and-troubleshooting | Clear | answered (no docs gap) | T2 |
| Q11 | MCP FAQ | How do I revoke access? | https://app.infrasity.com/docs/mcp-integrations/faq-and-troubleshooting | Clear | answered (no docs gap) | T2 |
| Q12 | MCP FAQ | Which MCP clients are supported, and how do I connect one that is not Claude Desktop? | https://app.infrasity.com/docs/mcp-integrations/faq-and-troubleshooting | Partial (only Claude Desktop has steps; others 'should work') | unclear doc | T2 |
| Q13 | MCP FAQ | The MCP card says Disabled, what do I do? | https://app.infrasity.com/docs/mcp-integrations/faq-and-troubleshooting | Partial (cause given, fix is 'ask your Content Hub contact' with no contact route) | feature request | T2 |
| Q14 | MCP FAQ | Why does opening the endpoint in a browser fail? | https://app.infrasity.com/docs/mcp-integrations/faq-and-troubleshooting | Clear | answered (no docs gap) | T2 |
| Q15 | MCP FAQ | Why can't I see Distribution or Scope tools? | https://app.infrasity.com/docs/mcp-integrations/faq-and-troubleshooting | Clear | answered (no docs gap) | T2 |
| Q16 | Inline | What exactly happens when I hit the rate limit? | https://app.infrasity.com/docs/mcp-integrations/security-and-access | Partial (limits given; no error text or status code, only 'wait a moment') | unclear doc | T2 |
| Q17 | Verified on live site | I asked an AI assistant to walk me through Claude Desktop setup from the Markdown page and got no steps | https://app.infrasity.com/docs/mcp-integrations/connecting-claude-desktop | None in the .md (the Setup section is the unrendered tag <MCPSetupGuide />; the HTML page shows the steps) | wrong doc | T2 |
| Q18 | MCP FAQ | Is the data live? | https://app.infrasity.com/docs/mcp-integrations/faq-and-troubleshooting | Clear | answered (no docs gap) | T3 |
| Q19 | FAQ | Can an MCP client delete my data by accident? | https://app.infrasity.com/docs/guides/faq | Clear | answered (no docs gap) | T3 |
| Q20 | MCP FAQ | Can it change data without me approving it? | https://app.infrasity.com/docs/mcp-integrations/faq-and-troubleshooting | Clear | answered (no docs gap) | T3 |
| Q21 | Inline | Why is my Gmail address rejected at sign-up? | https://app.infrasity.com/docs/getting-started/sign-up-and-sign-in | Clear (work email only) | answered (no docs gap) | T4 |
| Q22 | Callout | After Google sign-in I did not land in the onboarding wizard | https://app.infrasity.com/docs/getting-started/onboarding | Clear | answered (no docs gap) | T4 |
| Q23 | Inferred | I forgot my password, how do I reset it? | https://app.infrasity.com/docs/changelog | None on the sign-in page; only a changelog line (Nov 2026) says password reset exists | hard-to-find doc | T4 |
| Q24 | Inferred | Do I have to verify my email, and what happens if the mail does not arrive? | https://app.infrasity.com/docs/changelog | None; changelog says email verification was added, no user steps | missing doc | T4 |
| Q25 | FAQ | What does citation rate measure? | https://app.infrasity.com/docs/guides/faq | Clear | answered (no docs gap) | T5 |
| Q26 | FAQ | Why do models disagree? | https://app.infrasity.com/docs/guides/faq | Clear | answered (no docs gap) | T5 |
| Q27 | FAQ | How do I get my first clusters? | https://app.infrasity.com/docs/guides/faq | Clear | answered (no docs gap) | T5 |
| Q28 | FAQ | What do Owned, Cited not first, Dropped and Never cited mean? | https://app.infrasity.com/docs/guides/faq | Clear | answered (no docs gap) | T5 |
| Q29 | FAQ | Why does a row say Low data? | https://app.infrasity.com/docs/guides/faq | Clear | answered (no docs gap) | T5 |
| Q30 | FAQ | What is the difference between Competitors and Domains? | https://app.infrasity.com/docs/guides/faq | Clear | answered (no docs gap) | T5 |
| Q31 | Callout | A red arrow says Within noise, is my visibility dropping? | https://app.infrasity.com/docs/geo-dashboard/overview | Clear | answered (no docs gap) | T5 |
| Q32 | Callout | My citation rate is near 0% but AI engines cite my pages | https://app.infrasity.com/docs/geo-dashboard/clusters/managing-prompts | Clear | answered (no docs gap) | T5 |
| Q33 | Callout | A prompt is Owned but the citation rate is low | https://app.infrasity.com/docs/geo-dashboard/all-prompts | Clear | answered (no docs gap) | T5 |
| Q34 | Callout | My page is linked in an answer but I am not counted as mentioned | https://app.infrasity.com/docs/geo-dashboard/prompt-detail | Clear | answered (no docs gap) | T5 |
| Q35 | Callout | One engine shows every prompt as not cited. How do I re-run that scan? | https://app.infrasity.com/docs/geo-dashboard/overview | None for the how (page says 'Re-run the scan'; no scan button or cadence is documented for GEO prompts) | missing doc | T5 |
| Q36 | Inferred | How often do scans run, and when will new numbers appear after I turn Auto-monitor on? | https://app.infrasity.com/docs/geo-dashboard/clusters/auto-monitor | None (says 'regular schedule' and 'next scheduled scan'; only a No recent scan flag at 5 days) | missing doc | T5 |
| Q37 | Callout | Agent Citations gave me an F: are my docs broken? | https://app.infrasity.com/docs/dev-intelligence/agent-citations | Clear | answered (no docs gap) | T6 |
| Q38 | Callout | Citation Check shows 0%: is that a docs problem? | https://app.infrasity.com/docs/dev-intelligence/citation-check | Clear | answered (no docs gap) | T6 |
| Q39 | Inline | Why is Dev Intelligence missing from my sidebar? | https://app.infrasity.com/docs/dev-intelligence/overview | Clear (alpha, allowlist) | answered (no docs gap) | T6 |
| Q40 | Callout | Where is the AEO Audit? It is not in the sidebar | https://app.infrasity.com/docs/geo-dashboard/aeo-audit | Clear (URL given), but the feature has no entry point | product bug | T7 |
| Q41 | Callout | Where is Content Map? It is not in the sidebar | https://app.infrasity.com/docs/geo-dashboard/content-map | Clear (two routes given) | product bug | T7 |
| Q42 | Callout | Where is the Publication Tracker? | https://app.infrasity.com/docs/geo-dashboard/publication-tracker | Clear (two routes given) | product bug | T7 |
| Q43 | Callout | The Insights button at the top of a sprint opens nothing | https://app.infrasity.com/docs/content-planning/sprints | Clear (workaround given) | product bug | T7 |
| Q44 | FAQ | What is the difference between Sprints and Topics? | https://app.infrasity.com/docs/guides/faq | Clear | answered (no docs gap) | T8 |
| Q45 | FAQ | Why does a topic show a dash under Freshness? | https://app.infrasity.com/docs/guides/faq | Clear | answered (no docs gap) | T8 |
| Q46 | Callout | Published + In Review + In Progress is lower than Topics | https://app.infrasity.com/docs/content-planning/sprints | Clear | answered (no docs gap) | T8 |
| Q47 | Callout | The Topics status filter does not list every status I use | https://app.infrasity.com/docs/content-planning/topics | Clear | answered (no docs gap) | T8 |
| Q48 | Callout | My dated topic is missing from the Calendar | https://app.infrasity.com/docs/content-planning/calendar | Clear | answered (no docs gap) | T8 |
| Q49 | Callout | Calendar Upcoming Content shows past dates | https://app.infrasity.com/docs/content-planning/calendar | Clear (documented behaviour) | product bug | T9 |
| Q50 | Callout | Dashboard trend chart shows fixed values for Sprint 1 to 5 | https://app.infrasity.com/docs/content-planning/dashboard | Clear (documented as placeholder) | product bug | T9 |
| Q51 | Callout | The same topic appears twice in the Freshness Audit report | https://app.infrasity.com/docs/performance-reporting/content-freshness-audit-report | Clear (documented) | product bug | T9 |
| Q52 | Callout | Add Member, Save Settings, Export CSV and Delete All Data do nothing | https://app.infrasity.com/docs/settings | Clear (documented as not wired up) | product bug | T9 |
| Q53 | Callout | Sprint Insights shows sample sprints, not mine | https://app.infrasity.com/docs/content-planning/sprint-insights | Clear (documented as sample data) | product bug | T9 |
| Q54 | Callout | Docs audit says 7 sections and single-page audit says 50 checks, but the results show 9 and 48 | https://app.infrasity.com/docs/geo-dashboard/aeo-audit/docs-audit | Clear (documented UI copy mismatch) | product bug | T9 |
| Q55 | Callout | Send to Threadflow is always disabled | https://app.infrasity.com/docs/geo-dashboard/reddit-threads | Clear (documented) | feature request | T9 |
| Q56 | Callout | Listicles Pitched, Replied and Listed always show 0 sample | https://app.infrasity.com/docs/geo-dashboard/listicles | Clear (documented) | feature request | T9 |
| Q57 | Callout | My Chat conversation disappeared after reload | https://app.infrasity.com/docs/content-planning/chat | Clear (documented) | feature request | T9 |
| Q58 | Inline | Blog Detect finds no posts | https://app.infrasity.com/docs/integrations/connect-blog-cms | Clear | answered (no docs gap) | T10 |
| Q59 | Callout | Slack cannot post to my private channel | https://app.infrasity.com/docs/content-planning/sprints | Clear | answered (no docs gap) | T10 |
| Q60 | Callout | My alert rule never fired | https://app.infrasity.com/docs/settings/notifications | Clear | answered (no docs gap) | T10 |
| Q61 | Callout | Meta checks fail on my site that returns 403 to bots | https://app.infrasity.com/docs/content-planning/sprints/meta-checks | Partial (cause given; no fix, no crawler identity to allow) | unclear doc | T10 |
| Q62 | Callout | Checklist says my Search Console connection needs write access | https://app.infrasity.com/docs/content-planning/checklist | Clear, but the verified-owner requirement is only on the Checklist page, not on the Search Console connect page | hard-to-find doc | T10 |
| Q63 | Callout | A cluster rejects my prompts at the limit: is it 40 or 45? | https://app.infrasity.com/docs/geo-dashboard/clusters/managing-prompts | Conflict: Managing Prompts and Auto-monitor say 40; the December 2026 changelog says up to 45 | wrong doc | T11 |
| Q64 | Inferred | What does it cost and what are the usage limits of my plan? | none | None (no pricing, plan or credit page in the 75 docs pages) | missing doc | T11 |
| Q65 | Inferred | How do I invite teammates and set roles? | https://app.infrasity.com/docs/settings | None that works (Team tab shows sample rows and its buttons do nothing) | feature request | T11 |
| Q66 | Inferred | How do I export or delete all my data? | https://app.infrasity.com/docs/settings | None that works (Data tab buttons do nothing; per-page CSV exports exist) | feature request | T11 |
| Q67 | Inferred | Who do I contact for support? | https://app.infrasity.com/docs/mcp-integrations/faq-and-troubleshooting | Partial (only 'your Content Hub contact'; no public channel or response time) | missing doc | T11 |

## 3. Theme table

Counts add up to 67. Share is not shown (see section 1).

| Theme | Name (as the user's problem) | Count | Severity | Count x severity | Answer page or none | Cause tags in theme |
|---|---|---|---|---|---|---|
| T1 | I connected Google but see zeros, dashes or empty tables | 7 | 3 | 21 | /performance-reporting/referrals, /content-planning/topics, /guides/faq (answers scattered, no single page) | answered (no docs gap) 5, unclear doc 2 |
| T2 | I cannot connect or keep my AI assistant (MCP) connected | 10 | 3 | 30 | /mcp-integrations/faq-and-troubleshooting | answered (no docs gap) 5, unclear doc 3, feature request 1, wrong doc 1 |
| T3 | I am not sure the assistant sees live data or can change my data | 3 | 1 | 3 | /mcp-integrations/faq-and-troubleshooting, /guides/faq | answered (no docs gap) 3 |
| T4 | I cannot sign in, sign up or recover my account | 4 | 2 | 8 | /getting-started/sign-up-and-sign-in (no password reset) | answered (no docs gap) 2, hard-to-find doc 1, missing doc 1 |
| T5 | My AI visibility numbers look wrong or I cannot read them | 12 | 3 | 36 | /guides/faq, /geo-dashboard/overview (scan cadence and re-run: none) | answered (no docs gap) 10, missing doc 2 |
| T6 | My Dev Intelligence score is bad or the page is missing | 3 | 1 | 3 | /dev-intelligence/agent-citations, /dev-intelligence/citation-check | answered (no docs gap) 3 |
| T7 | I cannot find the page or feature the docs mention | 4 | 2 | 8 | /geo-dashboard/aeo-audit, /geo-dashboard/content-map, /geo-dashboard/publication-tracker | product bug 4 |
| T8 | Sprint, topic and calendar counts do not match what I expect | 5 | 1 | 5 | /guides/faq, /content-planning/sprints, /content-planning/topics | answered (no docs gap) 5 |
| T9 | A button, page or number does nothing or is placeholder data | 9 | 2 | 18 | /settings, /content-planning/sprint-insights, /content-planning/dashboard (documented, not fixed) | product bug 6, feature request 3 |
| T10 | An integration or check fails (blog, Slack, alerts, meta checks, Search Console) | 5 | 2 | 10 | /integrations/connect-blog-cms, /settings/notifications, /content-planning/sprints/meta-checks | answered (no docs gap) 3, unclear doc 1, hard-to-find doc 1 |
| T11 | I need to know limits, plans, team access, data export or who to ask | 5 | 3 | 15 | none for plans, team, export, support | missing doc 2, feature request 2, wrong doc 1 |

## 4. Fix list

Owner roles: Docs lead, Technical writer, Support lead, Product manager, Engineering. Effort: S under 1 day, M 1 to 3 days, L over 3 days. Product tickets are in section 5.

| Fix | Theme | Type | Owner | Effort |
|---|---|---|---|---|
| Replace the unrendered <MCPSetupGuide /> in the Markdown export of Connecting Claude Desktop with the actual steps, config path per OS and JSON block (Q17). AI assistants read the .md and get no setup steps today. | T2 | correction | Technical writer + Engineering (export) | M |
| Add a 'Forgot password' and email verification section to Sign up and sign in; link it from the sign-in screen copy (Q23, Q24). | T4 | new section | Technical writer | S |
| Add a 'Scans and freshness' page: scan cadence, how to trigger or wait for a GEO scan, what 'Re-run' means on the Overview and Engines pages, and how long first data takes (Q35, Q36, Q05, Q01). Link it from Overview, Engines, Auto-monitor and Set up your workspace. Needs facts from Engineering first. | T5, T1 | new page + links | Docs lead + Engineering for facts | M |
| Reconcile the cluster prompt limit: Managing Prompts and Auto-monitor say 40, the December 2026 changelog says 45 (Q63). Fix the wrong one, and state the auto-monitor limit separately if it differs. | T11 | correction | Docs lead | S |
| Create a Help and support page: how to reach support, what to include in a request, plan and usage-limit pointers if the company wants them public, and link it from the Still stuck callout (Q64, Q67). Pricing content may belong to marketing, not docs. | T11 | new page | Support lead + Docs lead | M |
| Give the Disabled MCP card state a self-serve next step or a named route to request enablement (Q13). | T2 | error message improvement | Product manager + Technical writer | S |
| Add per-client steps or a generic 'JSON config' recipe for the next two most-used MCP clients, or say plainly that only Claude Desktop is tested (Q12). | T2 | new section | Technical writer | M |
| Rate limit response: document the HTTP status and error text clients see when 120 per minute or 2,000 per hour is exceeded (Q16). | T2 | correction | Technical writer + Engineering | S |
| Meta checks 403: document the crawler user agent or IP so customers can allow it (Q61). | T10 | correction | Technical writer + Engineering | S |
| Put the 'verified owner' requirement on Connect Google Search Console next to Read and write access, not only on Checklist (Q62). | T10 | correction | Technical writer | S |
| Create one 'My numbers are 0 or empty' troubleshooting page that links the seven scattered answers in T1 and name the Google reconnect steps once (Q01 to Q07). | T1 | new page + links | Technical writer | M |
| Add a short 'Pages without a sidebar link' note to the GEO Dashboard overview listing AEO Audit, Content Map and Publication Tracker URLs (Q40 to Q42), until navigation ships. | T7 | link from where users start | Technical writer | S |
| Browser-did-not-open entry: add the exact OS settings or a copyable sign-in URL step (Q09). | T2 | correction | Technical writer | S |
| Dev Intelligence: no fix needed for T6 beyond keeping the gotcha callouts; they already answer the questions. | T6 | none | n/a | n/a |

Q numbers refer to the Q column in section 2.

## 5. Product bugs and feature requests routed out of docs

These are limits the docs already describe honestly. Rewriting the docs will not remove the question; the product has to change. Source for each is the page named in the table.

| Q | Item | Type | Page that documents it | Suggested route |
|---|---|---|---|---|
| Q13 | The MCP card says Disabled, what do I do? | feature request | https://app.infrasity.com/docs/mcp-integrations/faq-and-troubleshooting | Product backlog (Product manager) |
| Q40 | Where is the AEO Audit? It is not in the sidebar | product bug | https://app.infrasity.com/docs/geo-dashboard/aeo-audit | Product ticket (Engineering) |
| Q41 | Where is Content Map? It is not in the sidebar | product bug | https://app.infrasity.com/docs/geo-dashboard/content-map | Product ticket (Engineering) |
| Q42 | Where is the Publication Tracker? | product bug | https://app.infrasity.com/docs/geo-dashboard/publication-tracker | Product ticket (Engineering) |
| Q43 | The Insights button at the top of a sprint opens nothing | product bug | https://app.infrasity.com/docs/content-planning/sprints | Product ticket (Engineering) |
| Q49 | Calendar Upcoming Content shows past dates | product bug | https://app.infrasity.com/docs/content-planning/calendar | Product ticket (Engineering) |
| Q50 | Dashboard trend chart shows fixed values for Sprint 1 to 5 | product bug | https://app.infrasity.com/docs/content-planning/dashboard | Product ticket (Engineering) |
| Q51 | The same topic appears twice in the Freshness Audit report | product bug | https://app.infrasity.com/docs/performance-reporting/content-freshness-audit-report | Product ticket (Engineering) |
| Q52 | Add Member, Save Settings, Export CSV and Delete All Data do nothing | product bug | https://app.infrasity.com/docs/settings | Product ticket (Engineering) |
| Q53 | Sprint Insights shows sample sprints, not mine | product bug | https://app.infrasity.com/docs/content-planning/sprint-insights | Product ticket (Engineering) |
| Q54 | Docs audit says 7 sections and single-page audit says 50 checks, but the results show 9 and 48 | product bug | https://app.infrasity.com/docs/geo-dashboard/aeo-audit/docs-audit | Product ticket (Engineering) |
| Q55 | Send to Threadflow is always disabled | feature request | https://app.infrasity.com/docs/geo-dashboard/reddit-threads | Product backlog (Product manager) |
| Q56 | Listicles Pitched, Replied and Listed always show 0 sample | feature request | https://app.infrasity.com/docs/geo-dashboard/listicles | Product backlog (Product manager) |
| Q57 | My Chat conversation disappeared after reload | feature request | https://app.infrasity.com/docs/content-planning/chat | Product backlog (Product manager) |
| Q65 | How do I invite teammates and set roles? | feature request | https://app.infrasity.com/docs/settings | Product backlog (Product manager) |
| Q66 | How do I export or delete all my data? | feature request | https://app.infrasity.com/docs/settings | Product backlog (Product manager) |

By type: product bug 10, feature request 6. Docs fixes in section 4 cover the remaining gaps.

Caveats on the bug label: all are product behaviour **as the docs describe it**. I did not open the app, so I cannot confirm any of them still reproduce. Q13 (Disabled card) is a rollout gate and may be intended; it is tagged feature request because the docs give users no self-serve step.

## 6. Ranking and first five fixes

Ranked by count x severity (section 3), then by whether the docs answer exists:

1. T5 My AI visibility numbers look wrong or I cannot read them: 12 x 3 = 36
2. T2 I cannot connect or keep my AI assistant (MCP) connected: 10 x 3 = 30
3. T1 I connected Google but see zeros, dashes or empty tables: 7 x 3 = 21
4. T9 A button, page or number does nothing or is placeholder data: 9 x 2 = 18
5. T11 I need to know limits, plans, team access, data export or who to ask: 5 x 3 = 15
6. T10 An integration or check fails (blog, Slack, alerts, meta checks, Search Console): 5 x 2 = 10
7. T4 I cannot sign in, sign up or recover my account: 4 x 2 = 8
8. T7 I cannot find the page or feature the docs mention: 4 x 2 = 8
9. T8 Sprint, topic and calendar counts do not match what I expect: 5 x 1 = 5
10. T3 I am not sure the assistant sees live data or can change my data: 3 x 1 = 3
11. T6 My Dev Intelligence score is bad or the page is missing: 3 x 1 = 3

Recommended first five fixes (best value first):

1. Q17 fix: publish the Claude Desktop setup steps in the Markdown copy. Highest impact because the docs are built for AI agents and this one page is blank for them.
2. Scans and freshness page (Q35, Q36, Q05, Q01): the only theme where the question is common to every new workspace and the docs say 'regular schedule' with no schedule.
3. Reconcile the 40 vs 45 prompt limit (Q63): small, and a wrong limit causes failed batches.
4. Help and support page plus a self-serve MCP Disabled path (Q64, Q67, Q13): users who are stuck are told only to contact 'your Content Hub contact'.
5. Password reset and email verification section (Q23, Q24): common first-session question, answer exists only in the changelog.

## 7. Docs checked and not found lacking

The FAQ and MCP FAQ answers on citation rate, statuses, Low data, Competitors vs Domains, revoke, token refresh, endpoint 405 and write confirmation are clear and match the pages they link to. The gotcha callouts across Planning and GEO already answer most 'why is this 0' questions; the issue is that they are scattered (T1), not absent.

## 8. Confidence notes and limits

- Confidence is low for any claim about what users ask most, because no tickets, chat, search logs or ratings were supplied. To get real counts, export the last 30 to 90 days of support tickets (subject, body, tags, date, plan, product area) and the docs site search log with zero-result queries, then rerun this skill. A smaller sample lowers confidence further; under 30 tickets, show counts only.
- 'Inferred' rows (Q23, Q24, Q36, Q64 to Q67) are my guesses from gaps in the docs, not observed questions. The docs state no pricing or plans; the product brief says pricing was not provided, so absence of pricing in the docs is not by itself a defect.
- Version: the docs give no product version. I used the changelog months May to December 2026 for mismatch checks. One conflict was found (prompt limit). Other numbers in the docs (for example 'current build' placeholders) may already be fixed in the app; I did not open the app.
- Verified on the live site on 2026-12-31: the Markdown of /mcp-integrations/connecting-claude-desktop contains only the tag <MCPSetupGuide /> under Setup, while the HTML page renders the steps (including the Site can't be reached note); the sign-in page HTML has no 'forgot' text. Not verified: whether password reset exists on the app's sign-in form, how often scans actually run, and whether the Claude Desktop setup guide in the app has the Troubleshooting section that Settings describes (the docs say it has one, but its text is not in the Markdown).
- Not done: no tickets could be numbered or stripped of personal data (none exist); no Discord, Slack or GitHub discussion text was supplied.

