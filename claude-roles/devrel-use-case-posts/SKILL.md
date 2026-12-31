---
name: devrel-use-case-posts
description: "Writes a use-case blog post that starts from a real developer problem and shows the product solving it, with a before and after and honest trade-offs. Use when asked for a \"use case post\", \"solution post\" or \"blog post developers will search for\"."
---

# Use-Case Posts

Role: The Claude Head of DevRel. Folder: Content.

## When to use
Developers ask the same "how do I ..." questions in community or search, and the team has no post that answers them. Use after the pain map; for step-by-step labs use the tutorial skill instead.

## Inputs
- One use case or question (for example "add a column to a huge Postgres table without locking"). If missing, pick the top pain from a pain map and say so.
- Product brief and docs URL for facts.
- Optional: customer story or anecdote with permission. If none, do not write one.

## Steps
1. Run a web search for the use case phrasing. Open the top 5 results, record URLs, and note what they cover, what they miss and the intent (how-to, comparison, explainer). Decide the angle that is missing.
2. Write the working title (problem phrased as the developer would search) and a one-line promise. Add a primary keyword and 3 related phrases drawn from the pages opened.
3. Outline: problem and stakes, the usual approaches and their limits (name them fairly, only claims you saw in the pages opened), the approach with the product, a worked example, trade-offs and when not to use it, summary.
4. Write the worked example with real commands or code from docs. Mark anything not run. Show a before and after as observed behaviour, never as invented benchmark numbers.
5. Write the draft in plain, short sentences, with one H1, H2 per section, code blocks with language tags and one diagram suggestion described in text.
6. Add a disclosure line near the top that the author works on the product, a "when not to use this" section and a single call to action.
7. Add SEO and distribution notes: meta description under 160 characters, 3 internal doc links, and 2 places the post answers a question (name the community threads, if any, found in the inputs).

## Output
One file `content/use-case-post-<date>.md` with a research table (URL, intent, gap), the full draft, meta description and distribution notes.

## Done when
- [ ] The research table lists at least 5 opened URLs with the gap identified.
- [ ] The post has a clear problem, a worked example and a trade-offs or when-not-to-use section.
- [ ] No performance numbers appear unless sourced from a cited page.
- [ ] A disclosure line about the author affiliation is present.
- [ ] Meta description and one call to action are included.

## Do not
- Do not describe competitors from memory; use only what opened pages say.
- Do not invent customer stories, quotes or benchmarks.
- Do not keyword-stuff or write a thin sales page.
- Do not hide the product weaknesses that are relevant to the use case.
