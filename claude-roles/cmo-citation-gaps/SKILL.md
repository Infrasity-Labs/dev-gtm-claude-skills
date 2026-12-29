---
name: cmo-citation-gaps
description: "Finds which pages AI assistants and search results cite for your category, and which of them cite competitors but not you, then ranks the gaps by effort and impact. Use when someone says 'why do chatbots cite our competitors', 'where are we missing citations' or 'which sources should we get into'."
---

# Citation Gaps

Role: The Claude Devtool CMO. Folder: AI Search.

## When to use
A prompt baseline already exists, or the user can run a few prompts. They want to know which third-party pages shape AI answers so they can earn presence there. This skill is about sources, not about writing new pages.

## Inputs
- A prompt tracker result (from `cmo-prompt-tracker`) or 10 to 15 buyer prompts to run now. If missing, write the prompts from the product brief and run them. If no AI assistant can be queried, run the prompts through web search as a labelled stand-in ('web search stand-in, 0 assistants') and say that assistant citations were not collected.
- Product and competitor names.
- Our domain and key pages. If missing, ask for the homepage and docs URLs.

## Steps
1. Collect cited sources: for every prompt, record each URL the assistant or the search result cites. Open each URL and note the page type: listicle, comparison, docs, forum thread, GitHub repo, video, review site or vendor blog.
2. Group by domain and count citations. Keep a table of domain, page type, number of citations and whether the page mentions us, each competitor, or none.
3. Mark gap rows: pages cited at least once that mention a competitor and not us. For each, record who owns the page, whether it accepts contributions or outreach (check its about or contribution page), and the date it was last updated.
4. Classify each gap into one fix type: get listed (listicle or directory), fix our own content (a missing answer page), contribute (forum, awesome list, docs integration page) or no action (not feasible, paywalled or irrelevant).
5. Score effort (1 to 3) and impact (1 to 3, based on citation count and page relevance) and sort by impact divided by effort. Keep the scoring visible.
6. Check our own pages: do we have a page that directly answers the prompt in the gap? Write yes, partial or no with the URL.
7. Write the top 10 actions with owner role, first step and the page to open or write. Pass listicle targets to `cmo-listicle-outreach` and missing answers to `cmo-answer-pages`.

## Output
Write `ai-search/citation-gaps-<date>.md` with sections: Scope, Citation table (URL, domain, page type, mentions us, mentions competitors), Gap list with fix type, Priority scoring, Top 10 actions, Own-content coverage, Sources opened.

## Done when
- [ ] Every cited URL in the table was opened and has a page type.
- [ ] Gap rows exist only where a competitor is present and we are not, and each has a fix type.
- [ ] Effort and impact scores are shown and the list is sorted by the ratio.
- [ ] The top 10 actions each name a first concrete step.
- [ ] The report states how many prompts and assistants the data came from.

## Do not
- Do not list sources the assistant mentioned but you did not open.
- Do not treat one citation as a trend; show counts.
- Do not recommend paid placements disguised as editorial content.
- Do not scrape sites behind logins.
