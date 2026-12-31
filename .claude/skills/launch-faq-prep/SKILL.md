---
name: launch-faq-prep
description: "Builds a launch FAQ and objection bank with short, honest answers and evidence links, from real questions found in competitor and community threads. Use when the user says \"prep for questions\", \"what will people ask on launch day\" or \"write the launch FAQ\"."
---

# FAQ Prep

Role: The Claude Launch Lead. Folder: Story.

## When to use
A launch is within weeks and the team will face questions in comments, DMs and sales calls. The best preparation is mining actual questions people ask about comparable tools, then writing answers that admit limits. The output feeds the public FAQ, the Hacker News comment prep and the support channel.

## Inputs
- Product facts, pricing, license, supported platforms, roadmap. If a fact is unknown, mark the answer "needs owner input" and name who knows.
- Competitor list. If missing, search for the top three alternatives in the category.
- Any questions already received from users or design partners. If none, state that all questions come from research.

## Steps
1. Collect questions from at least five real threads: Hacker News and Reddit discussions of competitor launches, GitHub issues and discussions on competitor repos, and Product Hunt comments. Use only public pages without login, open each page, and record each URL. If a source type is blocked or you did not open it, list it as "not opened" and fill the five from the others.
2. Cluster the questions into themes: what is it versus alternative X, pricing and license, security and data handling, supported platforms, production readiness, performance claims, open source sustainability, and how it works.
3. For each theme, write the exact question as a person would phrase it, then a direct answer of 60 words or fewer (the answer only, not the evidence line). Lead with the answer. State limits and non-goals plainly, such as beta features. If the answer needs a fact you do not have, give the honest limit and tag it "needs owner input"; never guess. Leave commenter names out.
4. Mark every answer with evidence: a doc link, a repo path, a test result or "founder statement". Mark claims that cannot be shown as such and decide whether to soften or delete them.
5. Write the five hardest questions (hostile or skeptical) with a calm answer for each, and a rule for when not to reply.
6. Write the comparison answer once: what the product is better and worse at, using only facts you checked on the competitor pages, with their URLs. Keep it fair enough that a competitor employee would not object.
7. Split the output into a public FAQ (8 to 12 entries) and an internal bank with the hard questions and routing (who answers what, within how long).

## Output
One file `story/faq-prep-<date>.md` with: Sources opened (URLs), Public FAQ (question, answer, evidence), Internal hard-question bank with routing, Fair comparison paragraph with sources, Items needing owner input.

## Done when
- [ ] At least five public threads were opened and their URLs listed.
- [ ] The public FAQ has 8 to 12 entries, each answer 60 words or fewer and leading with the answer.
- [ ] Every answer has an evidence link or an explicit "founder statement" tag.
- [ ] The hard-question bank has at least five items with routing.
- [ ] The comparison section cites competitor pages and makes no unsourced claim.

## Do not
- Do not invent customer names, performance figures or roadmap dates.
- Do not copy commenter names or private messages into the output.
- Do not dodge a limit; an honest "not yet" builds trust.
- Do not paste long marketing copy as an answer.
