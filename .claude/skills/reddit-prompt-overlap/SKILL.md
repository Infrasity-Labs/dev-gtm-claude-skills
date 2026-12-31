---
name: reddit-prompt-overlap
description: "Produces an overlap analysis between the prompts buyers ask AI tools and the questions asked on Reddit, showing where to be present and where content gaps exist. Use when someone says \"which prompts overlap with Reddit\", \"match AI prompts to Reddit questions\" or \"where do prompts and threads meet\"."
---

# Prompt Overlap

Role: The Claude Reddit Marketer. Folder: AI Answers.

## When to use
The team has a prompt list (from AI-search or sales work) and a view of Reddit threads, and wants to know which prompts are already answered by Reddit discussions and which are not, so effort goes where both audiences meet.

## Inputs
- A list of 15 to 30 target prompts. If missing, ask for 10 or derive 15 from the product brief and label them as assumptions.
- Cited-thread data (from the Cited Threads skill) and the threads in the reply queue, if they exist. If not, you collect them in step 2.
- Competitor names for comparison prompts.

## Steps
1. Cluster the prompts by intent: how-to, comparison or alternative, troubleshooting, tool selection, and pricing. Write the cluster names and counts.
2. For each prompt, search Reddit's public search page (and `site:reddit.com` web search if reachable) with the prompt's key phrases. If the full sentence returns noise, retry with a shorter phrase and record both. Open the top 5 results. For each record URL, subreddit, date, comment count, open or archived, and answer quality from the top comments. Mark results about another subject "not relevant". If a page does not load, write "not opened" and do not count it. Record the search page URL for every prompt.
3. Mark the prompt's overlap state: Strong (3 or more relevant threads from the last 12 months, open, discussing the exact question), Partial (older, archived or tangential threads), Absent (no relevant Reddit discussion).
4. For Strong prompts, decide whether the existing answers are correct and complete, citing what you read. If not, the plan is to contribute an accurate answer in the thread, as a disclosed participant.
5. For Absent prompts, check whether the community would plausibly ask it at all. If yes, note it as a candidate original post idea for the Post Ideas skill; if no, mark "not a Reddit question" and send it to docs or blog content instead.
6. For Partial prompts, note what is missing: updated versions, a recent comparison, a worked example.
7. Build a priority list: prompts with Strong overlap and weak existing answers first, then Partial, then Absent but plausible. Name the next skill for each item.
8. Give a short summary of the three biggest gaps and the next skill to run for each.

## Output
`ai-answers/prompt-overlap-<date>.md`: clusters, the overlap table (prompt, cluster, state, thread URLs, answer quality, action), the priority list, the three biggest gaps and sources.

## Done when
- [ ] Each prompt has an overlap state backed by opened Reddit threads or search pages with URLs.
- [ ] Strong prompts include an assessment of existing answer quality.
- [ ] Absent prompts say whether Reddit is the right channel.
- [ ] A priority list names the next skill per item.

## Do not
- Mark overlap from the thread title alone.
- Treat a prompt as a Reddit opportunity if nobody asks it there.
- Invent prompts and present them as observed demand; label assumptions.
- Plan synthetic threads or fake questions to create overlap.
