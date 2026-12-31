---
name: reddit-cited-threads
description: "Produces a map of the Reddit threads that AI answer engines and search results cite for the team's key questions, ranked by citation value and by chance to add a useful answer. Use when someone says \"which Reddit threads do AI tools quote\", \"find threads ChatGPT or Perplexity cite for us\" or \"where should we be in the thread\"."
---

# Cited Threads

Role: The Claude Reddit Marketer. Folder: AI Answers.

## When to use
The team has a list of buyer questions and wants to know which Reddit threads shape the answers that AI tools and search engines give. The goal is to participate honestly where the conversation is already being cited, not to manufacture new threads.

## Inputs
- 10 to 20 buyer questions or prompts in natural words. If missing, derive them from the product brief and state it.
- Which AI engines you can use (any with web access and visible source lists). If none are available, use Reddit's public search page and a web search engine with `site:reddit.com`, and say AI was not tested.
- Optional: prior observations. supplied rows are labelled supplied data and never counted as observed.

## Steps
1. For each prompt, run it in each available engine that shows sources, in a fresh session without personalised history. Record engine name, date, the exact prompt text and the full list of cited URLs. Do not guess citations from memory. Some hosted search tools cannot open reddit.com and will cite no Reddit at all; record the zero and the reason, and do not read it as proof that Reddit has no influence.
2. Mark every cited Reddit URL. Open each thread and record title, subreddit, date, comment count, whether the question is still open and whether the top answers are correct and current. Archived means the page shows an archived notice or an `archived` flag on the post; locked is the same for locks. If neither is visible, write "no archive or lock notice seen" and do not claim the reply box works.
3. Add threads that surface for each prompt on Reddit's own search page and on any web search engine you can reach (name each one). Label these "surfaced", not "cited", and note which appear on the first page.
4. Build a master table of threads: AI-cited count, surfaced count, engines, and the dates seen. Every row says which kind of sighting it is.
5. Judge each thread for participation value: Does it have gaps, errors or outdated advice that a first-hand answer could fix? Is it open? Do the subreddit rules allow a disclosed mention? Note when comments are closed.
6. Rank: High (cited or surfaced often, open, answers outdated or incomplete), Medium, Low, and Closed (cannot reply). If no engine cited any Reddit thread, rank on surfaced counts and say so at the top.
7. For High threads, write a one-line plan: what honest information to add and whether a product mention is appropriate. Send them to the Reply Drafts skill.
8. List the prompts that cite no Reddit at all, as a reminder that Reddit is not always the channel.

## Output
`ai-answers/cited-threads-<date>.md`: an observation log (prompt, engine, date, cited URLs), the master thread table with ranking, participation plans for High threads, uncovered prompts, and sources.

## Done when
- [ ] Every citation in the table was seen in a recorded prompt run with engine and date.
- [ ] Each ranked thread was opened and its open or closed state recorded.
- [ ] High threads have a participation plan that adds information, not just a mention.
- [ ] Prompts with no Reddit citations are listed.

## Do not
- Claim an engine cites a thread without a recorded run.
- Recommend posting in archived threads or creating many near-duplicate threads to game citations.
- Suggest hidden text, bulk fake answers or voting schemes to influence AI tools.
- Present one run as stable; citations change, so log date and repeat later.
