---
name: reddit-question-prep
description: "Produces a prepared answer bank for an AMA or launch thread covering the hardest, most likely questions, with sources and honest limits. Use when someone says \"prep for the AMA\", \"what will Reddit ask us\" or \"prepare answers for our launch thread\"."
---

# Question Prep

Role: The Claude Reddit Marketer. Folder: AMAs + Launches.

## When to use
One to two weeks before an AMA or a launch thread. The answerers need to know what skeptical developers will ask, and have honest, sourced answers ready, including "we do not do that".

## Inputs
- Product brief, docs, pricing, roadmap boundaries. If missing, ask for the docs link and what is off limits.
- Competitor names and the target subreddit.
- Past support questions or issue titles if available.

## Steps
1. Mine real questions: open 15 threads in the target subreddit and neighbouring ones about the problem space and the competitors, and note the objections people raise, paraphrased or quoted in under 25 words without usernames. Reddit often blocks scripts: try old.reddit.com, then the Wayback Machine (`web.archive.org/web/<timestamp>/<reddit url>`, and its CDX index to find thread titles by keyword). Record each URL with its snapshot date. If you cannot open 15, list what you opened and write "not verified" for the rest. Add questions from past support or issues if supplied.
2. Group them: Why not X (competitor), Pricing and open source licence, Security and data handling, Reliability and what happens on failure, Performance claims, Roadmap, Team and funding, Why Reddit, and Awkward (negative reviews, bugs, past incidents).
3. For each group write the likely questions in the commenter's blunt wording, at least 4 per group.
4. For each question write the answer in two parts: the direct answer in two sentences, and the supporting source (a docs URL, a changelog line, a benchmark with method). If the answer is not known, write "needs team input" and mark the owner.
5. For competitor questions, open each competitor's official docs and write a fair comparison with URLs; where the rival is better, say so plainly. Name the edition or plan a feature belongs to as the docs state it, and never describe a competitor from memory.
6. Write the "we do not know" and "we do not do that" answers explicitly so nobody improvises.
7. Draft three de-escalation responses for hostile or loaded questions, each acknowledging the point first.
8. Assign each group to an answerer, and run a 30 minute dry run script with a timer.

## Output
`amas-launches/question-prep-<date>.md`: the source threads, the grouped question bank (question, answer, source, owner, confidence), the no-answer list, the three de-escalation replies, and the dry-run script.

## Done when
- [ ] At least 15 real source questions are cited with URLs.
- [ ] Every answer has a source or is marked "needs team input" with an owner.
- [ ] Competitor answers are verified from official pages and admit real rival strengths.
- [ ] A "do not know or do not do" list exists.
- [ ] The Awkward group has at least four items.

## Do not
- Invent benchmarks, customer counts or roadmap dates.
- Prepare scripted fake questions to be asked by friendly accounts.
- Write answers that attack competitors.
- Let answerers copy-paste canned text; the bank is notes, not a script.
