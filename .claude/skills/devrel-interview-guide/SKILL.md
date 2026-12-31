---
name: devrel-interview-guide
description: "Produces a developer interview guide: recruiting message, screener, a 30 minute question script, note template and consent wording. Use when asked to \"plan user interviews\", \"talk to developers\" or \"find out why people drop off\"."
---

# Interview Guide

Role: The Claude Head of DevRel. Folder: Developer Research.

## When to use
A DevRel lead or founder needs to learn what developers struggle with and has no research process yet. They usually have a product, a list of users or signups, and a vague hunch about where people get stuck. Use this before the survey, pain map and persona work.

## Inputs
- Product brief or docs URL. If missing, ask the user for one sentence on what the product does and who uses it.
- The research question in one sentence, e.g. "why do trial users not reach a first success". If missing, assume: "where do developers lose time getting to first value".
- Where participants can come from: signup list, Discord, GitHub issues, customers, design partners. If unknown, assume Discord and GitHub contributors and say so.
- Interview count and length. Default: 6 to 8 interviews of 30 minutes.

## Steps
1. Restate the research question and write 3 to 5 hypotheses you could be wrong about (for example "the config step is the main drop-off"). Mark each as from evidence or from guess.
2. Define 2 participant segments with inclusion rules (role, tool used before, stage reached). Aim for at least 3 people per segment. Add one exclusion rule, e.g. no employees or close friends.
3. Write a recruiting message under 120 words, in plain text, that discloses who you are and the company, states the time ask, offers a clear incentive (gift card or donation, amount left for the user to set) and says no sales pitch. Write one version for email and one for a Discord or GitHub DM, and tell the user to follow each community rules before messaging anyone.
4. Write a 5 question screener (current tool, last time they did the task, team size, stack, availability). Mark which answers disqualify.
5. Write the 30 minute script in timed blocks: intro and consent (3 min), context and last-time stories (10), workflow walk-through (10), product-specific probes (5), wrap and referrals (2). Questions must ask about past behaviour ("tell me about the last time you ran a schema change") rather than opinions or hypotheticals. Give a follow-up probe for each main question.
6. Add a "do not ask" list: leading questions, feature wish questions, pitching. Rewrite 3 bad questions into good ones as examples.
7. Write the note template: participant code, segment, date, verbatim quotes, observed behaviour, workaround used, surprise, follow-up. Add a consent line covering recording, anonymised quotes and the right to stop.
8. Add a synthesis plan: after each interview fill the template within 24 hours; after 5 interviews, tag notes by theme so the pain map skill can consume them.

## Output
One file `developer-research/interview-guide-<date>.md` with sections: Research question and hypotheses, Segments, Recruiting messages, Screener, Interview script (timed), Do not ask, Note template and consent, Synthesis plan.

## Done when
- [ ] The research question and at least 3 labelled hypotheses are stated.
- [ ] Two segments have explicit inclusion and exclusion rules.
- [ ] The recruiting message discloses affiliation, time, incentive and is 120 words or fewer.
- [ ] The script is timed to about 30 minutes and every main question is about past behaviour with a follow-up probe.
- [ ] A note template and consent wording are included.

## Do not
- Do not invent participants, quotes or findings; this skill only designs the research.
- Do not recruit in a community without reading and following its rules, and never hide that you represent the company.
- Do not include leading questions such as "would you use a feature that...".
- Do not set an incentive amount as fact; mark it as a decision for the user.
