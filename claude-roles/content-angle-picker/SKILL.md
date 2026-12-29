---
name: content-angle-picker
description: "Generates and scores several angles for one topic and recommends the one most likely to earn attention and rank, with reasons. Use when asked \"what is the angle for this post\", \"pick between these ideas\" or \"how do we make this not generic\"."
---

# Angle Picker

Role: The Claude Content Engineer. Folder: Briefs.

## When to use
A topic is chosen but the take is not. Topics like "database migrations" have a thousand same-looking posts. The team needs a defensible angle with evidence that it is different and useful.

## Inputs
- Topic or keyword.
- Product brief and any unique assets: data, a feature, a founder story, a failed experiment.
- Audience and channel (search, newsletter, community). If missing, assume search first, social second.
- Optional candidate angles from the team.

## Steps
1. Search the topic and open the top 8 results yourself. If the search tool returns a summary instead of a result list, open the cited URLs; a summary does not count as opened. Record URL, title and the angle each takes in a few words. Cluster them; typical clusters are "ultimate guide", "listicle", "beginner tutorial" and "versus".
2. Name the saturated angles and the ones nobody takes.
3. Generate 6 to 8 angles using different levers: contrarian claim, a measured experiment, a postmortem, a decision framework, a checklist from real failures, an audit of common mistakes, a migration story, a cost analysis.
4. Score each 1 to 5 on five criteria: distinctiveness versus the SERP, evidence available to us, audience pull, product fit without forced pitching, and effort (5 means least effort). Show the arithmetic and total. Give every angle an "evidence source or status" cell (a URL, a file, or "experiment to run" or "none yet"). Where audience pull has no search data, say it is judgement; use the search and analytics supplied if present, and say how small the sample is.
5. For the top two angles, write a headline draft, the first paragraph, and the evidence still needed. Check that each claim can be supported by something runnable or citable. If an angle depends on a result you have not produced, put square-bracket placeholders where the result goes; never write the number or outcome.
6. Recommend one angle and one fallback, and state the concrete condition that triggers the switch (for example a result the experiment must show).
7. List the assets to create (a benchmark script, a dataset, a diagram) with owner placeholders marked "assign".

## Output
Write `briefs/angle-picker-<date>.md` with: SERP angle map with URLs, scoring table with totals, two developed angles (headline, opening paragraph, evidence needed), the recommendation and fallback, and assets to create.

## Done when
- [ ] The SERP map covers at least 8 opened URLs with the angle each takes.
- [ ] At least 6 angles are scored on five stated criteria with visible totals.
- [ ] The two finalists each have a headline, an opening paragraph and an evidence list.
- [ ] The recommendation names a fallback and the condition for switching.
- [ ] No angle relies on a claim that has no stated evidence source.

## Do not
- Do not pick the clickbait angle that the evidence cannot support.
- Do not score product fit highly when the pitch would be forced.
- Do not invent data for a "we measured" angle; list it as an experiment to run.
- Do not choose an angle only because competitors avoid it; check that readers want it.
