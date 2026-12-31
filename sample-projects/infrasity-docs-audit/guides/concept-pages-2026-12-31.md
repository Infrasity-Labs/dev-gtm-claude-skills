# Concept page drafts: citation rate, share of voice, prompts, clusters, sprints

Run on: the public Infrasity Content Hub docs (https://app.infrasity.com/docs, 75 Markdown pages saved in docs/), 2026-12-31. Skill: docs-concept-pages.

Request: users need the ideas behind citation rate, share of voice, clusters, prompts and sprints. Existing text read: getting-started/core-concepts-glossary.md, geo-dashboard/overview.md, geo-dashboard/clusters.md and its four sub-pages, content-planning/sprints.md, content-planning/sprints/clusters.md, content-planning/cluster-mapping.md, geo-dashboard/all-prompts.md, prompt-detail.md, competitors.md, citation-domains.md, performance-reporting/sources.md and onboarding.md. Product facts come only from those pages and product-brief.md. No tickets, search logs or maintainer input were available, so the concepts are ordered by my reading of where the docs are thin or contradictory (see "Why these five, in this order"), not by measured confusion.

## Reading guide

- Five page drafts follow, each in the skill's shape: Question, Definition, Example, How it works, Diagram, Vocabulary, Limits, Related.
- Page 6 is the terminology inconsistency list. Page 7 lists link targets that do not exist yet, facts only maintainers can confirm, and the proposed placement.
- Proposed home: a new "Concepts" group (suggested paths `/concepts/<slug>`). Those paths are my proposal, not existing URLs. Existing task and reference pages are linked by their real paths.
- Examples use numbers that already appear in the docs (for example "487 of 1,691 prompts", "13/13", "37/76"). Where I build a small worked example, it is marked "illustrative" and is not product output.
- New vocabulary I introduce is flagged with [NEW TERM]. There are two: "answer" used as the unit (see inconsistency 1) and "sample". Both are proposals; confirm before publishing.

## Why these five, in this order

1. Citation rate: it is the headline number, and the docs define its denominator three different ways ("answers", "prompts checked", "prompts"). See inconsistency 1.
2. Share of voice: it is shown on five pages and is missing from the Core Concepts glossary entirely. Its definition varies by page (pages cited vs citations).
3. Prompts: the glossary says "A user question"; the product also gives a prompt a status, an intent, a per-engine rank and a 40-per-cluster cap. Editing a prompt resets its history, which is a model-level fact users need before they touch the text.
4. Clusters: three different features carry the name "cluster" (GEO prompt clusters, sprint keyword clusters, Cluster Mapping). The glossary defines only one.
5. Sprints: sprint status is derived, not set, the counters do not add up, and a topic belongs to one sprint. The existing page is a thorough reference, but there is no short page of the mental model.

---

# PAGE 1. Citation rate

## Question
What does "citation rate" measure, and when is a change in it real?

## Definition
Citation rate is the share of the AI answers Content Hub collected, in the dates you picked, that cite your site as a source. It is a measurement of a sample of what AI engines said, not of everything people ask them.

## Example
The Overview can show "487 of 1,691 prompts" under the Citation rate tile. Read that as: in the selected dates, 1,691 answers were checked (one answer to one prompt on one engine counts as one "prompt checked") and 487 of them cited you. 487 / 1,691 is about 28.8%. The `±` number next to the rate is the 95% margin of error in percentage points. A rate of 28.8% with `±2.2` means the true rate for the questions you track is plausibly between about 26.6% and 31.0% (illustrative reading of the docs' definition; the arithmetic of the interval is not published).

## How it works
1. You add prompts to a cluster and turn Auto-monitor on.
2. Scheduled scans ask each tracked engine each prompt and store the answer.
3. For every answer, Content Hub checks whether it cites a domain in the cluster's target domains. Citing a target domain counts as citing you.
4. Citation rate = answers that cite you / answers checked, in the selected dates and engines and, if you filtered, one cluster.
5. The margin of error shrinks as more answers are checked.
6. The change chip compares this period with the previous one of the same length: **Real change** if the difference is larger than sampling noise (two-proportion test at 95%), **Within noise** if not, no chip if either period has fewer than 10 answers.
7. A cluster or engine row with too little data gets **Low data**: fewer than the larger of 30 answers or 3% of all answers in the period. Its rate shows as a dash.

## Diagram
```mermaid
flowchart LR
  P[Prompt in a cluster] --> S[Scheduled scan]
  S --> A[One answer: 1 prompt x 1 engine]
  A --> C{Cites a target domain?}
  C -- yes --> Y[Counts as cited]
  C -- no --> N[Counts as not cited]
  Y --> R[Citation rate = cited / answers checked]
  N --> R
  R --> M[Margin of error and change chip]
```

## Vocabulary
| Term | How the product uses it | Differs from common usage? |
| --- | --- | --- |
| Citation | An AI answer that references your site as a source (glossary). Matching is by target domain. | A citation is not a mention of your brand name. The docs do not say whether unlinked brand mentions count. Confirm. |
| Citation rate | Cited answers / answers checked, for the filters you set. | It is not click-through or traffic. |
| Prompt checked | One answer to one prompt on one engine (Overview). | In everyday use "prompt" means the question, so "487 of 1,691 prompts" reads as 1,691 questions. It is 1,691 answers. Flag on the page. |
| Margin of error | The `±` after a rate: the 95% interval in percentage points. | Same as the statistics term. |
| Within noise / Real change | Chips on the change since the previous period. | "Real" is a statistical statement, not a business one. |
| Low data | Too few answers to trust the rate for that row. | None. |
| Target domain | A domain that counts as you in a cluster's answers. | Not a keyword target. |

## Limits
- It helps for: tracking direction over weeks, comparing clusters or engines that each have enough answers, deciding whether a move is worth a reaction.
- It surprises when: a wrong target domain makes the rate about 0% although your pages are cited (the Overview flags this as **Target domain looks wrong**); an engine returns no answers and every prompt shows as not cited; a red arrow sits next to **Within noise**.
- Adding or editing prompts changes what is measured. An edited prompt starts a fresh history.
- It cannot tell you how many people saw the answer. The figures sample what engines say, not what everyone searches.
- Not confirmed by the docs: how many answers a prompt gets per scan, how often scans run (the docs say only "regular schedule" and "scheduled scans"), and whether repeated runs of the same prompt are averaged. Ask the product team before adding any of these.

## Related
- Task pages that exist: Weekly AI visibility review (`/guides/weekly-ai-visibility-review`), Close a content gap (`/guides/close-a-content-gap`), Filters & Date Ranges (`/geo-dashboard/filters-and-date-ranges`).
- Reference pages that exist: GEO Overview (`/geo-dashboard/overview#margin-of-error-real-change-and-within-noise`), Prompt detail (`/geo-dashboard/prompt-detail`), Engines (`/geo-dashboard/engines`).
- Missing, to create: a troubleshooting page "My citation rate is 0% or has no change chip" covering wrong target domain, **Low data**, **No recent scan** and engine failures. Today this is spread across Overview, Managing Prompts and Auto-Monitor.

---

# PAGE 2. Share of voice

## Question
If citation rate says whether I am cited, what does share of voice add?

## Definition
Share of voice is your slice of all the citations engines handed out, for a scope you choose (everything, one cluster, or one prompt). Citation rate asks "was I cited?" per answer; share of voice asks "how much of the citation pie is mine compared with other domains?".

## Example
On the Overview, Share of voice might read "#2 of 2,576 domains": across the selected answers, 2,576 distinct domains were cited and yours ranks second by share. On one prompt's page it reads like "#1 of 10 domains cited". You can have a high citation rate and a small share of voice if every answer also cites many other sites, and the reverse is possible on a narrow prompt.

## How it works
1. Each answer cites zero or more sources, each on some domain.
2. Content Hub adds up citations per domain in the chosen scope (all clusters, a cluster, or a prompt) and engines and dates.
3. A domain's share of voice is its citations as a share of the total. Your domains (target domains) are shown as **You**; domains you tagged are labelled **Competitor**; others are typed (for example Editorial or UGC).
4. Domains are ranked by share. Your rank appears with the share ("#4 in this cluster").
5. The same measure is drawn over time on the Citation timeline (metric toggle) and the Sources > Competitors leaderboard.

## Diagram
```mermaid
flowchart TD
  A[Answers in scope: cluster, dates, engines] --> B[Count citations per domain]
  B --> C[Divide by all citations]
  C --> D[Share of voice per domain]
  D --> E[Rank: you vs rivals]
  D --> F[Top rival = largest non-you share]
  D --> G[Competitor alert: Rising, Falling, Steady vs first scan day]
```

## Vocabulary
| Term | How the product uses it | Differs from common usage? |
| --- | --- | --- |
| Share of voice | Your share of all citations in the scope (cluster and prompt pages), "share of all the pages cited across answers" (Overview). | In marketing, share of voice often means brand mentions or ad spend. Here it is citations only. Whether the unit is a citation or a cited page is worded both ways; see inconsistency 2. |
| Competitor share | Portion of citations going to domains you tracked as competitors (glossary). | Only tagged domains count, not every rival. |
| Usage % | A domain's share of citations; read with Avg Position (glossary). | Appears only in the glossary in this form; see inconsistency 5. |
| Avg position | Average rank when you are cited. Lower is better. Best position shown below. | It is not the Google rank. |
| Top rival | The most cited domain that is not yours, and its share. | Not necessarily a tagged competitor. |
| Prompts topped | On how many prompts a domain is the most cited one (Competitors table). | None. |
| Answer leader | Domain with the most citations for one prompt. | None. |

## Limits
- It helps for: seeing who takes the citations you do not, comparing against a named rival, noticing a rival rising.
- It surprises when: the share looks small because the total includes thousands of domains; target domains were set wrongly (your share is understated); a competitor is not tagged, so it is typed as Editorial or UGC, not Competitor.
- It cannot show: rival traffic, or why an engine chose a source.
- The **Competitor alerts** panel is read-only. It does not notify anyone. Alerts are set in Settings > Notifications.
- Not confirmed by the docs: whether multiple citations of one domain inside a single answer count once or many times, and how the `#N of M domains` total is bounded. Ask the product team.

## Related
- Exists: Competitors (`/geo-dashboard/competitors`), Sources (`/geo-dashboard/citation-domains`), Managing Prompts > Edit competitors and Edit target domains (`/geo-dashboard/clusters/managing-prompts`), Overview KPI row (`/geo-dashboard/overview#kpi-row`).
- Missing, to create: a how-to "Tag competitors and compare head to head" (steps now live inside reference pages), and the glossary entry for Share of voice.

---

# PAGE 3. Prompts

## Question
What is a prompt in Content Hub, and why does changing its wording matter?

## Definition
A prompt is a question that Content Hub asks each AI engine on your behalf, again and again, to see who the answers cite. It is a fixed test question, not a keyword and not something a visitor typed.

## Example
In the cluster "Developer Marketing", a prompt such as "best developer marketing agencies" (illustrative wording) is asked on ChatGPT, Claude, Gemini and Perplexity. On the Prompts page it gets one status (Owned, Cited not first, Dropped, Never cited or Not scanned yet), a Cited rate, a Rank and one column per engine.

## How it works
1. You (or **Generate prompts** or the onboarding wizard) put prompts into a cluster. One cluster holds at most 40 prompts; you can add up to 100 at once, but a batch that would pass 40 is rejected whole.
2. A new prompt is **Not scanned yet** until a scan collects answers. Scans run only for clusters with Auto-monitor on.
3. After scans, each prompt gets exactly one status, checked in this order: Never cited, then Dropped, then Owned, then Cited not first. Statuses depend on the date range.
4. Intent (pricing, how-to-choose, ROI, how-to, best-of, other) is worked out from the wording.
5. Editing the wording starts a fresh history: results are stored against the prompt's text, so old results stay with the old text.
6. From a prompt you can **Add to sprint**, which creates a Draft topic linked to the prompt. That is how a citation gap turns into planned content.

## Diagram
```mermaid
flowchart LR
  W[Prompt text added to cluster] --> NS[Not scanned yet]
  NS -->|scan, Auto-monitor on| ST{Latest results}
  ST -->|never cited in range| NC[Never cited]
  ST -->|cited before, not in latest scan| DR[Dropped]
  ST -->|cited at #1 in latest scan| OW[Owned]
  ST -->|cited, not #1| CN[Cited, not first]
  NC --> SP[Add to sprint: Draft topic]
  DR --> SP
  W -->|edit wording| FH[New history starts]
```

## Vocabulary
| Term | How the product uses it | Differs from common usage? |
| --- | --- | --- |
| Prompt | A tracked question (glossary). | In AI tools, a prompt is an instruction you type once. Here it is a recurring probe. |
| Prompts checked | Number of answers collected (see Page 1). | See inconsistency 1. |
| Intent | One label per prompt derived from wording. | Not a search-intent class like "informational". The sprint Clusters tab uses a different set (Informational, Commercial Investigation, and so on); see inconsistency 6. |
| Owned | Cited at #1 in the latest scan. | Does not mean you control the answer; it can be Owned with a low citation rate. |
| Cited not first | Cited, not at #1 (prompt page label: Weak (Cited)). | Same status, two labels. |
| Dropped | Cited earlier in the range, not in the latest scan. | None. |
| Never cited | Scanned and never cited in the range. (Prompt page label: Missing.) | Not "absent from the list". |
| Not scanned yet | No answers yet: new prompt, or cluster has Auto-monitor off ("Tracking off" chip). | None. |
| Rank | Your position in the latest scan; a dash means not ranked. Engine cells: number, check mark (cited, no position), cross (not cited), question mark (no recent scan). | None. |

## Limits
- Helps for: watching the same questions over time so changes are comparable.
- Surprises when: editing the wording to "fix a typo" discards the trend; a narrower date range turns Dropped into Never cited; Owned shows next to a weak citation rate.
- Limits stated by the docs: 40 prompts per cluster; Auto-monitor cannot be turned on above 40; 100 new prompts per batch.
- It cannot guarantee the prompts match what your buyers ask. Intent is inferred from words, not from user data.
- Not confirmed: what happens to a deleted prompt's past answers. Managing Prompts itself says the two delete dialogs word this differently and the screen does not show it.

## Related
- Exists: All Prompts (`/geo-dashboard/all-prompts`), Prompt detail (`/geo-dashboard/prompt-detail`), Managing Prompts (`/geo-dashboard/clusters/managing-prompts`), Auto-Monitor (`/geo-dashboard/clusters/auto-monitor`), Close a content gap (`/guides/close-a-content-gap`).
- Missing, to create: a how-to "Write good tracking prompts" (no page says how to choose them), and a reference note that reconciles prompt status labels (Owned (#1) / Weak (Cited) / Missing vs Owned / Cited not first / Never cited).

---

# PAGE 4. Clusters (three meanings)

## Question
The docs mention clusters in three places. Are they the same thing?

## Definition
No. "Cluster" names three separate features that do not share data: a GEO cluster groups prompts you track in AI engines, a sprint cluster groups one sprint's topics by search intent using AI, and Cluster Mapping groups all your topics by hand. The most common one, and the one the Core Concepts glossary defines, is the GEO cluster.

## Example
You have a GEO cluster "Developer Marketing" with 76 prompts (cluster page header: "76 prompts, 800 prompts checked, status: growing"). In a sprint, the Clusters tab may show "3 clusters covering 8 of 25 sprint topics". In Cluster Mapping you may see "212 topics total, 93 unmapped". All three can use the same words and still be about different objects.

## How it works
GEO cluster
1. A theme you want to be cited for. It holds prompts, target domains (who counts as you) and competitors.
2. A cluster is **active** if Auto-monitor is on and it has at least one prompt; only active clusters are scanned and counted in Overview totals.
3. Its status comes from its citation rate: leading (40% or more), growing (15% to under 40%), low (under 15%), check_target (under 2% on at least 10 prompts while you are in the top three cited domains), no_data.
4. Created by hand (**Add cluster**: Name, ID, Target domain) or by **Generate prompts** and the onboarding wizard (up to 3 themes). New clusters start with no prompts and Auto-monitor off. No rename. Delete removes prompts and all history.

Sprint cluster
1. Exists only after you click **Cluster with AI** in one sprint. It groups that sprint's topics by search intent.
2. It never re-runs on its own; a stale banner appears when topics changed. Coverage % = published topics / all topics in the sprint (not in the cluster). Cannibalization Risk flags overlapping keywords.

Cluster Mapping
1. Company-wide, hand-managed groups of topics; a topic can be in several. The Unmapped slice holds topics in none.

## Diagram
```mermaid
flowchart TD
  subgraph GEO [GEO cluster: visibility]
    C1[Cluster] --> PR[Prompts max 40]
    C1 --> TD[Target domains = you]
    C1 --> CP[Competitors]
    C1 --> AM[Auto-monitor on/off]
  end
  subgraph SPR [Sprint cluster: planning]
    S1[Sprint] --> T1[Topics] --> K1[AI intent groups, re-run by hand]
  end
  subgraph MAP [Cluster Mapping: planning]
    T2[All topics] --> K2[Hand-made clusters, many to many]
  end
  PR -. Add to sprint creates a Draft topic .-> T1
```

## Vocabulary
| Term | How the product uses it | Differs from common usage? |
| --- | --- | --- |
| Cluster (GEO) | Group of prompts under one theme. | In SEO, a cluster usually means keywords or pages. Here it means prompts. |
| Cluster (sprint) | AI intent group of a sprint's topics. | Recomputed only on demand. |
| Cluster Mapping cluster | Hand-managed topic group. | Topics can be in more than one. |
| Active / inactive | Active = Auto-monitor on and 1 or more prompts. | Not the same as "has data". |
| Tracked | Same condition as active, used on the Overview and in Auto-Monitor. | See inconsistency 7. |
| Auto-monitor | Per-cluster switch for scheduled scans. Turning it on does not start a scan. | Not live monitoring. |
| Target domain | Domains counted as you in a cluster. | Must be kept right by you; the product does not guess after creation. |
| Content hub tag | A grouping label on a topic (Topics table filter). | Not a cluster; see inconsistency 8. |

## Limits
- GEO clusters help you compare themes; they surprise when numbers are missing (Auto-monitor off, no prompts, or no scan yet) or about 0% (wrong target domain).
- Deleting loses history; switching Auto-monitor off keeps it.
- The three kinds cannot be merged or synced. Sprint clusters do not feed GEO numbers.
- Prompt cap per cluster is 40, so a broad theme needs several clusters.
- Not confirmed: scan frequency, and how **Generate prompts** reads the sitemap and chooses themes. The docs say only that it reads the sitemap and can take up to a minute.

## Related
- Exists: Clusters (`/geo-dashboard/clusters`), Cluster Detail View, Creating & Deleting Clusters, Managing Prompts, Auto-Monitor (all under `/geo-dashboard/clusters/`), Sprint Clusters (`/content-planning/sprints/clusters`), Cluster Mapping (`/content-planning/cluster-mapping`), Onboarding (`/getting-started/onboarding`).
- Missing, to create: a short disambiguation block to put at the top of all three cluster pages (the sprint Clusters page already has one, the other two do not); troubleshooting "Cluster shows no data".

---

# PAGE 5. Sprints

## Question
What is a sprint in Content Hub, and why does its status change by itself?

## Definition
A sprint is a time-boxed content planning cycle, typically one month, that holds every topic your team is working on, from first idea to published article. It is a container with dates, and its status is computed, not chosen.

## Example
A sprint "November 2026" runs Nov 1 to Nov 30 with 13 topics. When all 13 are Published it shows "13/13" and 100% progress. If Nov 30 passes with 11 published it reads **Pending**; with 13 it reads **Completed**. Neither needs a close action.

## How it works
1. Create a sprint with a name, start and end date (end after start) and optional goals. You become the owner.
2. Add topics (title, focused keyword, priority, status, links) or import published posts from a connected blog; imports arrive as Published.
3. Every topic belongs to exactly one sprint. Moving a topic reassigns it and keeps its status.
4. Progress = Published topics / all topics. Other views (Dashboard, Freshness, Topics) read from topics in sprints.
5. Status pill is derived from today's date and progress: Current Cycle (today inside dates), Upcoming (not started), Completed (ended and 100% published), Pending (ended and under 100%).
6. A topic moves through its own statuses from Suggested By Infrasity to Published, then Freshness takes over (Fresh at 30 days or fewer, Aging 31 to 89, Stale 90 or more).
7. Stale or Aging topics can be sent forward with **+ Next Sprint**, which moves them to the earliest upcoming sprint and resets status to Draft.

## Diagram
```mermaid
flowchart LR
  I[Idea / GEO gap] --> T[Topic in ONE sprint]
  T --> ST[Status: Suggested ... Published]
  ST --> PUB[Published]
  PUB --> F[Freshness: Fresh / Aging / Stale]
  F -- Aging or Stale: + Next Sprint --> T2[Topic in next sprint, status Draft]
  subgraph Derived
    D[Sprint dates + published share] --> SS[Current Cycle / Upcoming / Completed / Pending]
  end
```

## Vocabulary
| Term | How the product uses it | Differs from common usage? |
| --- | --- | --- |
| Sprint | A content cycle, typically one month. | Not an agile sprint with a fixed team velocity; there is no close or velocity feature. |
| Topic | One piece of content with keyword, MSV, priority, status. | Not a GEO prompt. |
| Status (topic) | One of nine values in the sprint forms. | The Topics page uses a shorter list; see inconsistency 4. |
| Sprint status | Derived pill, never set by hand. | Differs from the topic status. |
| Progress | Published / total topics. | Trend arrow is only a 50% threshold, not a forecast. |
| Counters | Published, In Review, In Progress, Topics. | They do not sum to Topics (some statuses are in none). |
| Freshness | Age pill after publish. | Based on days since publish only. |
| MSV | Monthly search volume of the focused keyword. | None. |

## Limits
- Helps for: one shared view of what is written, by whom, and how close the cycle is to done.
- Surprises when: counters do not add up to Topics; a sprint with 0 topics still shows 0%; a Pending sprint stays editable; "Client" in statuses is replaced by your company name; the capacity warning at 6 topics is advisory only.
- Not available yet per the docs: the Topics, Calendar, Insights and Recommendations tabs show "coming soon". The header **Insights** button opens a path with no page.
- Delete Sprint is the only card action and cannot be undone. The **All Owners** filter has one option.
- No forecasting or team-capacity maths is documented.

## Related
- Exists: Sprints (`/content-planning/sprints`), Dashboard, Topics, Freshness, Sprint Insights, Sprint Performance report, Meta Checks, Quick Start Guide (`/getting-started/quick-start-guide`), Connect Blog / CMS.
- Missing, to create: a how-to "Plan your first sprint from AI visibility gaps" linking Prompt > Add to sprint with Sprints; a single reconciled status reference (nine statuses vs the six on Topics).

---

# 6. Terminology inconsistency list

All items found by search across docs/ on 2026-12-31. Page paths are relative to docs/.

1. **Unit behind citation rate.** Glossary: "share of checked AI answers". Overview: "share of prompts checked where an answer cited you" and "each answer ... counts as one prompt checked". Cluster header: "800 prompts checked" against "76 prompts". Same word "prompts" means questions in one place and answers in another. Fix: pick "answers checked" in tiles and keep "prompts checked" only as a parenthetical, or rename the tile.
2. **Share of voice definition.** Overview KPI: "share of all the pages cited across answers". Clusters, Competitors, Prompt detail: "share of all citations". Pages versus citations may differ. Also missing from the glossary (grep of glossary: no entry), though it is on five pages and the index card promises it.
3. **Citation, "cited" and "mention".** Glossary "Citation" is an answer that references your site; Overview Owned/Dropped use "cited" per prompt. Cited rate columns are labelled "Cited" in tables and "Citation rate" in KPIs.
4. **Topic status lists.** Glossary: "Suggested, Outline, Writing, In Review, or Published". Sprint forms: nine statuses (Suggested By Infrasity ... Published). Topics page: six (Draft, In Review, Approved, Scheduled, Published, Blocked). Dashboard: anything but Published is "in progress". Sprints page admits this. Add Topic default "Suggested By Infrasity" versus "Draft" created by **+ Next Sprint** and **Add to sprint**.
5. **Usage % and Competitor share.** Glossary lists "Usage %" and "Competitor share"; the product pages use "Share of voice", "Share", "Your share" and "Prompts topped". Confirm "Usage %" still exists in the UI.
6. **"Intent" has two vocabularies.** Prompts: pricing, how-to-choose, ROI, how-to, best-of, other. Sprint clusters: Informational, Commercial Investigation, Transactional, Navigational.
7. **Tracked / active / monitored.** Clusters page: active/inactive. Auto-Monitor and Overview: tracked/untracked. Prompts: "Tracking off". Onboarding: "monitoring is now active". Same state, four names.
8. **Cluster has three meanings**, plus **"hub"**: "Content hub tag" (glossary), "Content Hub" (field on Add Topic, comma-separated tags), "Hub" (table column), and Content Hub as the product name. Cluster Mapping says "cluster" for a hand-made topic group.
9. **Source / Sources.** Glossary "Source" = a blog location scanned and listed (Performance > Sources, titled "Blog Sources"). GEO "Sources" = domains AI engines cite (also called "Citation Domains" in changelog, "Who owns the answers" on Overview and Competitors). The sources page itself warns of this, but the glossary lists only the blog meaning for Source and uses "Sources" for the citation domains in the UGC row.
10. **Prompt status labels.** Prompt page: Owned (#1), Weak (Cited), Dropped, Missing. List: Owned, Cited not first (also "Cited, not first" with comma on Overview and cluster page), Dropped, Never cited. Chips for per-engine: check mark, cross.
11. **Recommendations.** Overview says recommendations live in **Do these next** and "There is no separate Recommendations page", yet a sprint has a Recommendations tab ("coming soon"). Insights similarly: tab "coming soon", header button leads nowhere, Sprint Insights page exists.
12. **Create brief.** Overview **Create brief** (Do these next) versus Prompt detail **Create brief**, which opens the classic dashboard with `?legacy=1`, while the Overview says the legacy dashboard is not covered by the docs.
13. **Rank vs position.** Citation rank (glossary), Rank (prompts table), Avg position / Avg pos (Overview), Average AI position (prompt tile), US Rank (sprint topics: a Google US position). "Rank" in sprints is a Google rank, not a citation rank.
14. **Engines.** The product brief lists seven engines (ChatGPT, Claude, Gemini, Perplexity, Google AI Overview, Copilot, Grok). Overview and Engines say four are tracked by default and three more are switched on per company by Infrasity. Pages that say "4 engines" and pages that list seven can look contradictory without that note.
15. **Cluster capitalisation and "Prompts" page name.** Sidebar item "Prompts", page file "All Prompts", title "All Prompts" in related cards.
16. **Competitor** is used for tagged domains (**Competitor** type) and for any rival ("Top rival", "rivals"). Only tagged domains are labelled Competitor.

# 7. Gaps, flags and proposed edits

## Not confirmed by the docs (ask maintainers before publishing; excluded from the drafts)
- Scan frequency and number of answers per prompt per scan. Docs say "regular schedule" only.
- Whether unlinked brand mentions count as citations.
- Exact interval method for the margin of error (the docs state 95% and a two-proportion test for change).
- Whether share of voice counts citations or cited pages, and whether repeats of one domain in one answer count once.
- How Generate prompts picks themes and what happens to deleted prompts' history.

## Missing link targets to create
- Concept pages: `/concepts/citation-rate`, `/concepts/share-of-voice`, `/concepts/prompts`, `/concepts/clusters`, `/concepts/sprints` (my proposed paths).
- Glossary entries: Share of voice, Target domain, Scan, Active cluster, Prompt status, Intent.
- How-to: Tag competitors and compare head to head; Write good tracking prompts; Plan your first sprint from AI visibility gaps.
- Troubleshooting: "My citation rate is 0%, has no change chip, or shows Low data".
- Reference: reconcile prompt status labels and topic status lists.

## Proposed edits to existing pages (concept text only, no procedures moved)
- Glossary: add the missing terms; link each of Citation rate, Share of voice, Cluster, Prompt and Sprint to its concept page; split "Cluster" into its three meanings.
- GEO Overview: replace "prompt checked" wording per inconsistency 1; link the KPI row to the concept pages.
- Clusters (GEO) and Cluster Mapping: copy the disambiguation callout from the sprint Clusters page.
- Sprints: keep as reference; add a link to the Sprints concept page near the opening paragraph.

## What this run could not do
- Rank concepts by confusion: no tickets, search logs or analytics exist here. The order is my judgement from the docs.
- Check the product itself: nothing was run or signed into. All statements are limited to what the docs state; the drafts need a maintainer read before publishing.
- To rank properly, export docs search queries and support tickets from the last 90 days, tagged by page.
