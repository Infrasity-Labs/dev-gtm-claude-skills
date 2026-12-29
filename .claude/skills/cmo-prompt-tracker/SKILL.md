---
name: cmo-prompt-tracker
description: "Builds a set of 30 to 40 buyer prompts and a manual baseline of which products ChatGPT, Claude, Perplexity and Google AI answers recommend, with a repeatable tracking sheet. Use when someone says 'are we recommended by AI', 'track our AI search visibility' or 'what do chatbots say about us'."
---

# Prompt Tracker

Role: The Claude Devtool CMO. Folder: AI Search.

## When to use
The team has no idea whether AI assistants mention the product when developers ask for a tool in its category. They need a baseline before they change content. This skill defines the prompts and records the answers so the next month can be compared.

## Inputs
- Product brief and category. If missing, ask for the category and top competitors.
- ICP or buyer roles. If missing, assume backend engineer and platform lead and say so.
- Access to AI assistants. If you cannot query other assistants, record only the ones you can reach and mark the rest 'not run'. Never invent an answer. Web search results may serve as a stand-in only if every such row is labelled 'web search stand-in (not an AI assistant)'; they must not be reported as assistant answers.

## Steps
1. Write 6 prompt groups: category discovery ('best tool for X'), comparison ('A vs B'), alternatives ('alternatives to <competitor>'), problem ('how do I do X safely'), integration ('X with <stack>') and brand ('what is <product>'). Create 5 to 7 prompts per group, written the way a developer would type them.
2. Mark each prompt with intent (learn, shortlist, compare, buy) and the buyer role asking.
3. Run every prompt in each assistant you can access. For each run record: date, assistant and mode (web search on or off), whether the product is mentioned, its position in any list, the sentiment in one word, the competitors mentioned and the sources cited with URLs. List all prompts even if time allows running only a sample: unrun prompts get a row marked 'not run'. Say how many of the total were run.
4. If a run cites pages, open at least the top 5 cited pages across the sheet and note what kind of page each is (listicle, docs, forum, vendor blog).
5. Compute simple counts: mention rate per group, mention rate per assistant, top 5 competitors by mentions, top 5 cited domains. Show raw counts as well as percentages. Sample size is small, so say that results are directional.
6. Write 5 findings and 3 actions, each tied to a table row.
7. Add a re-run protocol: same prompts monthly, same settings, log changes in wording or model version when visible.

## Output
Write `ai-search/prompt-tracker-<date>.md` with sections: Method and limits, Prompt list (group, prompt, intent, role), Results table (one row per prompt per assistant), Summary counts, Top cited domains with URLs, Findings, Actions, Re-run protocol.

## Done when
- [ ] At least 30 prompts across the 6 groups are listed with intent.
- [ ] Every result row has date, assistant, mention yes or no, competitors and cited URLs, or says 'not run'.
- [ ] Summary counts are shown as raw numbers with the denominator.
- [ ] The report states that sample size is small and results are directional.
- [ ] Findings link to specific rows.

## Do not
- Do not fabricate assistant answers or run them from memory.
- Do not call the results statistically significant.
- Do not use accounts or methods that break an assistant's terms of use.
- Do not drop prompts where the product is absent; they are the useful data.
