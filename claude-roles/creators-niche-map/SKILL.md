---
name: creators-niche-map
description: "Maps the creator landscape around a developer product into niches, such as database tutorials, platform engineering and Go tooling, with the best-fit creators in each. Use when someone asks 'which creator niches matter for us', 'map the space', or 'where do our buyers hang out'."
---

# Niche Map

Role: The Claude Creator Manager. Folder: Creator Search.

## When to use
The team knows the product but has not decided which kind of creator to approach first. A niche map turns a flat long list into a plan on where to spend the pilot budget.

## Inputs
- Product brief with buyer role, stack and pain. Required.
- Existing creator long list (or an earlier channel-finder file). If missing, run a quick search for 15 creators first.
- Campaign goal: awareness, trials or design-partner leads. If missing, assume trials and say so.

## Steps
1. List six to ten candidate niches from the buyer's week: language specific (Go, Python), database specific (Postgres, MySQL), job specific (platform engineering, SRE, backend career), format specific (short tips, long tutorials, newsletters) and adjacent ecosystems (DevOps, cloud).
2. For each niche, search YouTube and the web with two queries. Record the number of active creators you can find, the typical view range of recent videos, and three example URLs. Say 'estimated from the first page' when counts are rough.
3. Search for sponsor activity in each niche: do creators there already run dev-tool integrations? Record two examples with URLs, or write none found.
4. Score each niche 1 to 5 on buyer match, content depth, sponsor readiness and cost likelihood (small channels cost less). Show the scoring rule in one line and keep the scores consistent.
5. Assign each existing long-list creator to one niche, and flag creators who fit two.
6. Pick one lead niche, one test niche and one niche to skip for now, each with a reason tied to the brief and goal.
7. Write the niche map as a table and a short recommendation of the first five creators to vet from the lead niche.

## Output
File `creator-search/niche-map-<date>.md`: niche table (niche, why buyers watch, creators found, view range, sponsor activity, scores), assignment of known creators, lead/test/skip decision, five creators to vet first, and URLs opened.

## Done when
- [ ] At least six niches are listed, each with three example URLs opened during the run.
- [ ] Scores follow one stated rule and the lead, test and skip niches are named with reasons.
- [ ] Sponsor activity per niche is evidenced by a URL or marked none found.
- [ ] Each known creator is assigned to a niche.
- [ ] Counts that are estimates are labelled as estimates.

## Do not
- Do not use niche names so broad that every creator fits (such as 'tech').
- Do not present first-page counts as market size.
- Do not recommend a niche without evidence from a page that was opened.
