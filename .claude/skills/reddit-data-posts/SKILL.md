---
name: reddit-data-posts
description: "Produces a complete data-driven Reddit post draft built from real, reproducible data the team owns or public data, with methodology and caveats. Use when someone says \"write a data post for Reddit\", \"share our benchmark with the community\" or \"turn our numbers into a post\"."
---

# Data Posts

Role: The Claude Reddit Marketer. Folder: Original Posts.

## When to use
The team has measurements, a survey with proper consent, or public data and wants to publish something the community can scrutinise. Data posts win trust because readers can check them; badly-sourced ones get torn apart.

## Inputs
- The dataset or findings with the method used. If only headline numbers are given, do not proceed: ask for the period, the source of each count, the definition of each step, exclusions, what is not measured and who funded the work. Write the audit and questions first, and draft the post only after the answers arrive.
- Target subreddit and rules (for example `subreddit-map/rules-digest-<date>.md`).
- Product brief for disclosure context.

## Steps
1. Audit the data: source, date range, sample size, collection method, what is missing, and whether any of it identifies people or customers. Remove or aggregate anything private. Record the audit result.
2. Decide the single finding the post is about. Write it as one plain sentence with the number. Reject findings that only hold under cherry-picked settings.
3. Check for rival explanations and write them down, including what the data cannot show. Where possible, re-run the calculation yourself from the raw data and note the check.
4. Design one or two plain visuals or tables (text tables work on Reddit). Describe each chart's axes and units. Do not exaggerate with truncated axes.
5. Write the post: title (truthful, with the number), a two sentence summary, method section (setup, versions, hardware, sample), results, limitations, how to reproduce (inline steps, or a link to a repo or gist only if the rules allow links), and an invitation to challenge the method.
6. Add a disclosure line at the top if the team sells a product related to the data, and state who funded the work. Add an AI-assistance disclosure if the subreddit requires one. If the data compares competitors, ensure settings are fair, say how you configured each tool, and invite the authors to correct you.
7. Fact-check each competitor claim by opening their official docs and recording URLs. If the post makes no competitor claim, say so; if it makes one, quote the page briefly.
8. Prepare answers to the five most likely objections for the comment section.

## Output
`original-posts/data-post-<topic>-<date>.md`: data audit, headline finding, rival explanations, the full post text with tables, the disclosure line, competitor fact-check sources, and the objection answers.

## Done when
- [ ] Every number in the post traces to the provided dataset or an opened source.
- [ ] The method and limitations are in the post itself.
- [ ] A disclosure line is included whenever the product is related.
- [ ] Competitor settings and claims are verified from official pages with URLs.
- [ ] Objection answers exist.

## Do not
- Invent or round data to look better, or fill in missing values.
- Publish customer data without consent.
- Misconfigure a competitor to win a comparison.
- Present marketing numbers (like "10x faster") with no method.
