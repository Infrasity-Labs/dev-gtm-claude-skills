---
name: devrel-pain-map
description: "Turns raw interview notes, community threads and issues into a ranked developer pain map with evidence counts and quotes. Use when asked to \"synthesize research\", \"what do developers struggle with\" or \"map the pains\"."
---

# Pain Map

Role: The Claude Head of DevRel. Folder: Developer Research.

## When to use
You have a pile of qualitative input from interviews, Discord, GitHub issues, support or sales calls and need a prioritised list of problems for content, docs and product. The audience is the DevRel team and product.

## Inputs
- At least 3 raw sources, community-export.md and feedback-items.md. If fewer than 3 exist, say the map is provisional.
- Journey stages for the product (default: discover, evaluate, install, first run, production, team rollout).
- Optional: segment labels. If absent, infer from the sources and label them inferred.

## Steps
1. Read every source in full. Create an evidence table: one row per distinct observation with source file, id or line, verbatim quote or close paraphrase, and the developer segment.
2. Tag each row with a journey stage and a pain type: setup, comprehension, missing capability, reliability, trust or risk, team process.
3. Cluster rows into pains. Name each pain as a developer would say it ("I cannot tell how long a migration will lock my table"). Merge only when the underlying problem is the same.
4. Score each pain: frequency = distinct people (one handle or participant counts once, even across files; if two anonymous reports look like the same person or company, count once and note it), severity (blocked, slowed, annoyed) and spread (distinct channels and segments). A channel is one kind of source: interview, Discord, GitHub, support email, sales call, conference chat. Rank by people first, severity second, and break remaining ties by the earlier journey stage. Show the counts, not a made-up index.
5. Mark confidence by distinct channels: High with 3 or more, Medium with 2, Low with 1. Put Low items in a watchlist, not the top list.
6. For each of the top 5 pains write: what is happening, who feels it, best quote, which function can act (docs, content, product, community) and one suggested first action.
7. Add a "what we do not know" section with the questions the evidence cannot answer and the cheapest way to find out (another interview, a survey item, a docs analytics check).

## Output
One file `developer-research/pain-map-<date>.md` with sections: Sources used, Ranked pain table (pain, stage, people, sources, severity, confidence), Top 5 detail with quotes, Watchlist, Evidence table, Unknowns.

## Done when
- [ ] Every pain lists the number of distinct people or sources and cites source ids.
- [ ] Ranking follows the stated rule and Low confidence items are separated.
- [ ] At least 5 pains include a verbatim quote with its source.
- [ ] Each top pain names an owner function and a first action.
- [ ] An unknowns section exists.

## Do not
- Do not count one person repeating a complaint as several people.
- Do not invent quotes or merge unrelated pains to make a pattern look bigger.
- Do not include private details such as emails; use participant codes or handles already public in the source.
- Do not present counts from a small sample as market statistics.
