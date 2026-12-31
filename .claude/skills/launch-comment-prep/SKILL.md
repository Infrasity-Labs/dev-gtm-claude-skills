---
name: launch-comment-prep
description: "Prepares the technical answers, numbers and honest limitations the maker needs for a Hacker News thread, as a briefing document. Use when the user says \"prep for the HN comments\", \"what will HN ask us\" or \"technical Q&A for Hacker News\"."
---

# Comment Prep

Role: The Claude Launch Lead. Folder: Hacker News.

## When to use
A Show HN is scheduled. Hacker News commenters probe architecture, security, licensing and benchmarks, and a slow or defensive answer costs more than a missing feature. This skill produces a briefing the maker can scan in seconds while the thread is live.

## Inputs
- Product facts, architecture notes, license, pricing. If an architecture fact is unknown, mark it "ask the engineer" and list the question.
- The Show HN draft. If none, ask for the one-line pitch.
- Benchmarks or test results the team has. If none, state that no performance claims will be made.

## Steps
1. Open at least five Hacker News threads about launches of developer tools, including at least two of competitors or similar tools (a discussion about a named competitor counts as one extra, not as a launch), and record each URL. Pull the first 30 top-level comments of each; if a thread has fewer, take all of them and state the number found. Tag each by theme: alternatives, architecture, performance, security, licensing and business model, usefulness, criticism of the pitch, other.
2. Count the themes per thread and in total, and rank the ten most common questions as a briefing list. Say which themes had zero comments. Do not quote usernames.
3. For each of the ten, write an answer card: the shortest true answer (two sentences), the supporting fact or link, the known weakness and a follow-up if challenged. Use only facts the user supplied or you verified; mark anything else "ask the engineer".
4. Prepare the open-source and business model answer: why the license, what is paid, how the project is sustained, with the product pricing as supplied.
5. Write the comparison answers for each named competitor using only facts read on their pages in this run with URLs, stating where they win.
6. Create a number sheet with every figure the maker may cite (versions, supported databases, timings) with its source and date, and a list of figures they must not cite.
7. Prepare a tone card: how to disagree politely, how to concede a point, how to handle a hostile comment (reply once, then stop), and what to say when you do not know.

## Output
One file `hacker-news/comment-prep-<date>.md` with: Threads reviewed (URLs), Theme counts, Ten answer cards, Open-source and business model answer, Competitor comparison cards with sources, Number sheet, Tone card, Questions for the engineer.

## Done when
- [ ] At least five HN threads were opened with URLs and themes counted.
- [ ] Ten answer cards each have a short answer, a supporting fact or link, and the known weakness.
- [ ] The number sheet lists each citable figure with its source and a do-not-cite list.
- [ ] Competitor claims cite pages opened in this run.
- [ ] The tone card covers disagreement, concession and hostile replies.

## Do not
- Do not include commenter usernames or quotes that identify individuals.
- Do not fabricate benchmarks or architectural details.
- Do not write defensive or promotional answers.
- Do not suggest coordinating replies from multiple accounts.
