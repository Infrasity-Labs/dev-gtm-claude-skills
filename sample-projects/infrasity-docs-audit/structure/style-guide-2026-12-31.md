# Infrasity Content Hub docs style guide

Run on: the public docs at https://app.infrasity.com/docs, 2026-12-31. Built from five sample pages you named (A to E below) plus corpus counts computed from the 75 Markdown files in `docs/`. No brand voice notes were supplied, so the default applies: direct, second person, active voice. Product naming comes from `product-brief.md`, which is itself derived from the docs and not an official naming rule. Confirm product names with the product team before you enforce them.

Reading time: about eight minutes.

## Sample pages (evidence)

| Id | Page | URL |
| --- | --- | --- |
| A | Quick Start Guide | https://app.infrasity.com/docs/getting-started/quick-start-guide |
| B | Weekly AI visibility review | https://app.infrasity.com/docs/guides/weekly-ai-visibility-review |
| C | GEO Dashboard Overview | https://app.infrasity.com/docs/geo-dashboard/overview |
| D | Connect GA4 | https://app.infrasity.com/docs/integrations/connect-ga4 |
| E | Available Tools (MCP) | https://app.infrasity.com/docs/mcp-integrations/available-tools |

## What the audit found (why these rules exist)

Counts for A to E are from prose only (code, tables and link targets removed). Corpus counts are across all 75 pages.

| Habit | Finding | Source |
| --- | --- | --- |
| Sentence length | Mean 14.1 (A), 13.7 (B), 16.1 (C), 13.9 (D), 16.2 (E) words. Longest sentences: 36 (A), 22 (B), 39 (C), 45 (D), 30 (E). Five sentences over 30 words in total. | A to E |
| Person | Second person ("you", "your") is the norm: 14, 6, 10, 10, 2 uses. "We", "our" appear 0 times. Page E is mostly tables, so "you" is rare there. | A to E |
| Voice | Mostly active. Passive "is/are + past participle" appears 1 to 3 times per page. | A to E |
| Tense | Present tense throughout. Page B and D use imperative steps. | A to E |
| Contractions | Used in A (7) and D (5), E (2), B (1), absent in C. Drift. | A to E |
| Latin abbreviations | "e.g." appears 14 times in the corpus (for example A: "(e.g. one month)"). | corpus |
| Heading case | Sections in B to E are sentence case ("Automatic property matching", "Header buttons"). A has "Cluster Page" and "Content Sprints view". Page titles are split: 37 of 75 have a capital on a later word (for example "Install & Keys", "Single Page Audit"), 38 do not. | corpus |
| Lists | Bulleted definition lists use the pattern `**Label**: description` (about 167 uses). Procedures use the `<Steps>` component (B, D). | corpus, B, D |
| Callouts | 133 callouts: `gotcha` 87, `info` 39, `idea` 5, `warn` 2. `gotcha` is the default, which weakens it. | corpus |
| Screenshots | 95 `<Screenshot>` tags, every one with `alt` text (checked: none empty) and a caption. | corpus |
| Code blocks | Only one fenced block in 75 pages (`bash`, a `curl` call, `guides/when-the-docs-dont-have-the-answer`). Inline code is heavy in E (83 lines with backticks). | corpus, E |
| Term drift | See the terminology table: Auto-monitor 31 vs Auto-Monitor 12; GEO Dashboard 20 vs GEO dashboard 17; AI models 10 vs AI engines 26; sign in 17 vs Sign in 6 vs log in 3; Search Console 101 vs Google Search Console 41 vs GSC 16. | corpus |

## Voice: five rules

Every "Before" is a real sentence from the sample page shown. Every "After" is a proposed rewrite.

### 1. Speak to "you" and use active verbs

Name who does what. Do not make the product data the subject when you mean the reader's action.

- Before (D): "Once linked, GA4 data feeds into Referrals's Sessions/Users/New Users stats, the Top Performing Pages table, and the Top Referrers breakdown."
- After: "After you connect GA4, Referrals shows Sessions, Users and New Users, the Top Performing Pages table and the Top Referrers breakdown."

### 2. One idea per sentence, 25 words or fewer

Split any sentence over 25 words. Lists and tables carry parallel facts.

- Before (A): "By comparing metrics such as clicks, positions, sessions, and crawler hits against previous time periods, the dashboard helps teams ensure their content remains accessible to AI engines while tracking overall organic search health."
- After: "Compare clicks, positions, sessions and crawler hits with the previous period. A drop in crawler visits can explain a later drop in citations." (second sentence adapted from B)

### 3. Cut filler and say the useful thing first

Delete "importantly", "just", "simply", "this is where" and similar. Start with the action or the fact.

- Before (A): "...and, importantly, how often AI crawlers (ChatGPT, Gemini, Perplexity) are visiting your pages."
- After: "...and how often AI crawlers (ChatGPT, Gemini, Perplexity) visit your pages."

### 4. Use plain words: no contractions, no Latin abbreviations

Both translate badly and the samples already disagree with each other (contractions in A and D, none in C).

- Before (A): "A short walkthrough of the four features you'll use most" and "Sprints are time-bound work cycles (e.g. one month)".
- After: "A short walkthrough of the four features you use most" and "Sprints are time-bound work cycles, for example one month."

### 5. One name per thing

Pick the term in the terminology table and keep it. Do not vary it for style.

- Before (A): "The GEO Dashboard tracks how often AI models cite your site." (the same page and page C say "AI engines")
- After: "The GEO Dashboard tracks how often AI engines cite your site."

## Formatting rules

1. Page title is the one H1. Use Title Case for page titles of named product areas ("Sprint Insights") and match the sidebar label. Use sentence case for all H2 and H3 headings ("Header buttons", "No properties listed"). Question headings in FAQs are sentence case questions.
2. Number headings ("1. Sprints") only in a walkthrough that follows a fixed order, as in A. Elsewhere use `<Steps>` for procedures.
3. Procedures use the `<Steps>` component, one action per step, with the UI label in bold (B, D). Start each step title with a verb ("Click Connect", "Pick the property").
4. UI labels are bold and match the screen exactly: **Add Topic**, **Scan health**. Use bold only for UI labels and the first mention of a defined state (**Real change**). Do not use bold for emphasis.
5. Definition lists use `* **Label**: description.` and a complete sentence in the description.
6. Use a table when the reader compares items across the same columns (C: Button, Where, What it does; E: Tool, What it does). Do not use a table for a single list of facts. Every table has a header row.
7. Use a numbered list only when order matters. Otherwise use bullets.
8. Menu paths use the arrow with spaces and bold labels: **Settings → Integrations → API Integrations** (18 uses in the corpus). Do not write "Settings > Integrations".
9. Link text names the destination page: "See [Referrals](/performance-reporting/referrals)". Never "click here" or a bare "here". Link to the section with its anchor when the target is a section ("[Filters & Date Ranges](/geo-dashboard/filters-and-date-ranges#narrow-to-one-day)"). Use root-relative links for docs pages.
10. Callouts: `info` for context the reader can skip, `idea` for a recommended practice, `warn` for risk of data loss or cost, `gotcha` only for a mistake that leads to a wrong conclusion or wrong action (C: "Do not read an engine that shows Low data as a drop."). Maximum two callouts per section. Give each a title when it adds meaning. Audit all 87 existing `gotcha` callouts and move the weaker ones to `info`.
11. Screenshots use `<Screenshot src alt caption />`. The alt text says what the screenshot shows and names visible labels, in one sentence under 150 characters where possible. The caption says why the reader should look at it. Never repeat the same text in both. Do not put information only in a screenshot.
12. Each page starts with one or two sentences that say what the page is for, before any heading.
13. End a page with `<RelatedPages>` of two to four items. Each has a title, a one-sentence description and an `href`.

## Code and command rules

The docs have almost no code today (one fenced block). Keep these rules small and apply them when a page adds code.

1. Every fenced block has a language tag (`bash`, `json`, `text`). Use `text` for output.
2. Do not use a shell prompt character (`$`) in commands the reader will copy. Show the command alone.
3. Show output in a separate block, labelled with a sentence such as "The response looks like this:".
4. Placeholders are uppercase with underscores, in angle-free form where the language allows: `YOUR_API_KEY`. In prose and tables use angle brackets in inline code, as the docs already do (`<sprint name>`). Say what each placeholder is right after the block.
5. Break long commands with a trailing backslash and two-space indent, one flag per line, as in the `curl` example on the docs-gap page. Quote JSON bodies with single quotes outside.
6. Inline code is for tool names, parameters, values, file names and literal UI strings the reader types or sees as data (`confirm: true`, `list_geo_clusters`, `±2.2`). UI labels the reader clicks are bold, not code.
7. Version and date: state the version or date a behaviour applies to when it can change, in the sentence ("Domain and docs audits can take 20 to 60 seconds"). Put new behaviour in the changelog (`docs/changelog.md`), not in a note on the page.
8. Never put real keys, tokens or personal emails in an example. Use a clearly fake value.

## Terminology table

Counts are occurrences across all 75 pages, computed with a text search on 2026-12-31. A few counts include the changelog, which describes history and uses older wording. Capitalisation is a proposal where the docs disagree; confirm with the product team.

| Preferred term | Avoid | Reason | Evidence |
| --- | --- | --- | --- |
| Content Hub | Infrasity Content Hub (after first mention), the platform, the tool | Short product name. Write "Infrasity Content Hub" once at the top of the first page a reader sees, then "Content Hub". | 90 vs 2 |
| Infrasity | Infrasity.com in prose | Company name. | product-brief.md |
| GEO Dashboard (the area and page) | GEO dashboard, classic dashboard, theme dashboard | A product area name is capitalised. Generic use ("a dashboard") is lowercase. | 20 vs 17 |
| AI visibility overview | AI visibility page, overview dashboard | The on-screen title of the first GEO page. Shorten to "Overview" after the first use. | C |
| Auto-monitor | Auto-Monitor, auto monitor, Auto Monitor in body text | Body text and button labels already use "Auto-monitor" (31 uses). Keep "Auto-Monitor" only as the page title. | 31 vs 12 |
| AI engine | AI model, LLM, chatbot, search model | The engines page and filter use "engines". "Model" is wrong for Google AI Overview. Name the engine when you can. | 26 vs 10 vs 9 |
| AI assistant | AI agent (for a person's chat client), copilot | The user's MCP client, such as Claude Desktop. Use "AI agent" only for automated visitors such as crawlers. | 10 and 6 |
| AI crawler | bot, spider | Used on Referrals for crawler visits. | 20 |
| Google AI Overview | AI Overview alone on first mention, AIO | First mention is the full name. Later "AI Overview". Plural "AI Overviews" only for several results. | 27 vs 7 |
| Google Search Console | GSC, Search Console on first mention | Write the full name on first mention in each page, then "Search Console". Never "GSC" except in quoted UI text. | 41, 101, 16 |
| GA4 | Google Analytics 4 after first mention, GA | Write "Google Analytics 4 (GA4)" once, then "GA4". | 92 vs 10 |
| MCP server | MCP endpoint, MCP integration (for the server itself) | The server at `/api/mcp`. "MCP Integrations" stays as the nav section name. | 6 |
| tool (MCP) | function, command | MCP calls are tools. Names are in code format. | E |
| sprint | cycle, iteration, batch | A time-bound group of topics. Capitalise only the nav item "Sprints". | A |
| topic | post, article, piece (when you mean the planning item) | A planned item in a sprint. Use "post" only for a published blog URL. | A: "topic" 39 vs post 5 |
| cluster | theme, group (for GEO clusters) | GEO clusters group prompts. The old "theme" wording is legacy. "Cluster Mapping" is a different thing. | C, E |
| prompt | query, question | A tracked question sent to AI engines. | 155 vs 1 |
| citation rate | cite rate, mention rate, citation % | The share of checked answers that cite you. Lowercase in prose, **Citation rate** when it is the on-screen label. | 47 vs 28 |
| share of voice | SOV | Spell out. Lowercase in prose, bold when it is a label. | 8 vs 15 |
| Within noise, Real change | significant, insignificant | On-screen chip labels. Bold, capitalised as on screen. | B, C |
| sign in, sign up (verbs); sign-in, sign-up (adjectives) | log in, login, Log In, Sign In | One pair. "Sign up" creates an account, "sign in" opens it. | 17 vs 3 vs 2 |
| select | hit, pick (for a UI action when a menu is involved) | Use "click" for buttons and links, "select" for menu or list options, "enter" for fields. Today "Click" is used 233 times, "Choose" 18, "Select" 9. | corpus |
| workspace | account (for the data), company (loosely) | Use "company" only where the product does (company domain, company settings). Use "workspace" for the area a user works in. Needs product confirmation because both are common (35 vs 118). | corpus |
| Screenshot, Callout, Steps (component names) | image box, note | Use the names that authors will find in the Markdown. | A to E |
| for example | e.g., i.e., etc. | Plain words that translate. | 14 uses of e.g. |
| sprint metrics, MSV | monthly search volume without MSV on first use | Define "MSV (monthly search volume)" on first use per page. | A |

That is 26 entries. Add a new row only when you find a real drift in a review.

## Inclusive and accessible writing rules

1. Write for a reader whose first language may not be English. Prefer short common words ("use", not "utilise"; "about", not "approximately" where exactness is not needed).
2. Avoid idioms and metaphors: "at a glance", "drill into", "deep-dive", "rule of thumb", "out of the box". Say what you mean ("see summary counts", "open a single cluster").
3. Do not use the word "just", "simply", "easy" or "obvious". They blame the reader when a step is hard.
4. Describe a person's role, not their ability. Use "they" for one unnamed person.
5. Alt text: describe the screenshot's content and name visible labels. Do not start with "image of". All 95 current screenshots have alt text; keep that true. Decorative images get an empty `alt`.
6. Link text is descriptive and makes sense out of context (screen reader link lists). No "here", no bare URLs, no link text that is only a section number.
7. Do not rely on colour alone. When a state is a colour ("a red arrow", "green"), also name the label ("**Within noise**", "**Real change**"). C already does this.
8. Symbols carry text meaning. Page E uses a warning emoji and a lock emoji as markers in tables. Add the words in the table intro ("marked as writes", "needs `confirm: true`") so a screen reader user gets the meaning. Page E already does this in its first paragraph; keep it.
9. Use real table header rows and keep table cells short. A table cell over about 40 words should be a paragraph.
10. Write dates in one clear form ("2026-12-31" or "31 December 2026"). Use the same units for every range ("20 to 60 seconds").
11. Page language is American or British English, chosen once. The docs mix: for example "optimising" appears in the product brief and "prioritized" in B. Choose one and run the spell check in that dialect.

## Reviewer checklist (12 items)

A reviewer answers yes to every item before a page merges. "Lint" names the tool that can catch it. These are suggestions; none of the tools is currently set up (the repo was not provided).

| # | Check | Lint |
| --- | --- | --- |
| 1 | The first sentence says what the page is for. | No (human) |
| 2 | Headings (H2 and below) are sentence case; one H1. | markdownlint (MD001, MD025), Vale custom heading rule |
| 3 | No sentence over 25 words; no more than three sentences in a row over 20. | Vale (`Readability` or a custom `sentence length` rule) |
| 4 | Second person and active voice; no "we". | Vale (`passive`, custom `we` rule) |
| 5 | No contractions, "e.g.", "i.e.", "just", "simply", "easy". | Vale (substitution and `existence` rules) |
| 6 | Every product term matches the terminology table. | Vale (substitution rule built from the table) |
| 7 | UI labels are bold and match the screen; code is for literals. | No (human) |
| 8 | Procedures use `<Steps>`; each step starts with a verb. | No (human) |
| 9 | Every fenced block has a language tag; commands have no `$` prompt. | markdownlint (MD040) |
| 10 | Every screenshot has alt text and a caption; link text is descriptive. | markdownlint (MD045 for images), a link checker for broken links. The `<Screenshot>` tag needs a custom check |
| 11 | All internal links and anchors resolve. | A link checker such as lychee or markdown-link-check |
| 12 | Each callout has the right type; no more than two per section. | No (human). A script can count `<Callout` per section |

## Lint plan

1. Start small. Add markdownlint first: MD040 (code language), MD001 and MD025 (heading levels, one H1), MD045 (alt text for Markdown images). The docs use custom components (`<Screenshot>`, `<Callout>`, `<Steps>`), so configure markdownlint to ignore inline HTML or run it only on exported plain Markdown.
2. Add Vale with a `Infrasity` style of four rule files: terminology (from the table), contractions and Latin abbreviations, filler words, sentence length. Set all of them to `warning` for the first month, then `error` for terminology and filler.
3. Add a link checker (lychee or markdown-link-check) in CI. Treat broken internal links and anchors as errors. Anchors in these docs use `[#id]` suffixes on headings, so confirm the checker reads them or check against the live `.md` pages.
4. Add one small custom script: count callouts per section and list any `Screenshot` without `alt`.
5. Not lintable, by design: voice, correct UI labels, whether the first sentence states the page's purpose, and whether a callout is truly a gotcha. These stay on the checklist.

## Limits of this guide

- No brand voice notes, glossary or repo were supplied. Product naming was taken from `product-brief.md`, which says to confirm names with the product team. Capitalisation of "Auto-monitor", "GEO Dashboard" and the "workspace" versus "company" choice are proposals.
- The sentence-length and passive-voice counts for A to E are from a script that splits on full stops and a simple pattern for passives. Treat them as approximate. The corpus counts are plain-text matches and include the changelog and navigation text.
- Rules were not checked against any contributor feedback. Drop a rule if your team will not follow it.
