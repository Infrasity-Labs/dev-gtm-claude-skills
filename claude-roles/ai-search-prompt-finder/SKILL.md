---
name: ai-search-prompt-finder
description: "Builds a list of 40 to 60 real-sounding prompts developers type into ChatGPT, Claude and Perplexity about a product's category, each with its evidence source. Use when asked to \"find what developers ask ChatGPT\", \"build our prompt list\" or \"what should we track in AI search\"."
---

# Prompt Finder

Role: The Claude AI Search Lead. Folder: Prompt Research.

## When to use
A founder or marketer has no AI search tracking yet and needs the starting list of prompts to monitor. They have a product brief and a category, but no list of the questions buyers actually ask. This skill produces the raw, evidence-backed list that other skills then tier and cluster.

## Inputs
- Product brief (what it does, category, buyers, competitors). Usually a file. If missing, ask for a one-paragraph description.
- Named competitors. If missing, find 3 to 5 from a web search for the category and record the URLs.
- Optional: support tickets, sales call notes, docs search logs, community threads the user pasted. If none, say the list is built from public sources only.

## Steps
1. Write the category in three plain phrases a developer would use (for example "database schema migration tool", "postgres migration rollback"). Do not use marketing wording.
2. Web search each phrase. Open at least 8 pages across: Reddit or Hacker News threads, Stack Overflow questions, GitHub issues or discussions, and "People also ask" or related-search boxes. Record the URL of every page opened. If a page is blocked (Reddit often serves a bot check) or shows no content, list it as "blocked", do not cite it, and do not use its search snippet as a source; open another page instead.
3. Extract question wording exactly as people wrote it (title of the thread, the question line). Keep the original phrasing; only trim noise.
4. Convert each into a prompt as a person would type it into an AI assistant: first person, with context such as stack, team size or constraint ("we run postgres 15 with 200 GB, how do we...").
5. Add 15 prompts from the brief itself: 10 about problems the product solves, each phrased without naming the product, plus 5 that name a competitor ("alternatives to X"). Aim for at least 30 sourced prompts as well, so open more pages if 8 do not yield 30 distinct questions.
6. Remove duplicates and near duplicates. Keep 40 to 60 prompts. Mark each row with source type: thread, Stack Overflow, issue, related search, docs page (a question you wrote from a failure scenario on an opened docs page), brief-derived.
7. Flag any prompt where you could not find an outside source as "brief-derived, unverified demand". Never state or imply a search volume.

## Output
Write `prompt-research/prompt-finder-<date>.md` with: a one-line scope (product, date, real), a table with columns `#`, `Prompt`, `Source type`, `Source URL`, `Names a brand? (none / competitor / us)`, then a "Pages opened" list and a short "Gaps" section listing audiences you could not reach.

## Done when
- [ ] The file contains between 40 and 60 prompts, none duplicated.
- [ ] At least 30 prompts have a source URL that was opened during the run.
- [ ] Prompts are written in the first-person conversational style of an AI chat, not as keyword fragments.
- [ ] Every brief-derived prompt is labelled as such and no search volume numbers appear.
- [ ] A Pages opened list is present.

## Do not
- Invent prompts and present them as observed demand.
- Quote a thread you did not open.
- Include volume, traffic or "popularity" figures; none of these sources provide them.
- Put the product name in the unbranded prompts.
