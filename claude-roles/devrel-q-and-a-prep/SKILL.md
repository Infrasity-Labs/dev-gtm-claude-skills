---
name: devrel-q-and-a-prep
description: "Builds a Q&A prep sheet for a talk or demo: likely and hostile questions, honest answers, bridge lines and a not-sure protocol. Use when asked to \"prepare for Q&A\", \"what will they ask\" or \"handle tough questions\"."
---

# Q&A Prep

Role: The Claude Head of DevRel. Folder: Demos.

## When to use
A speaker or demoer is about to face developers and needs answers that are accurate, short and fair, including about competitors, limits and pricing. Use after the slide outline or demo script exists.

## Inputs
- Talk or demo content and audience. If missing, ask for the title and audience.
- Source of real questions: community export, sales calls, feedback log. If none, derive from the content and mark as predicted.
- Competitor names (the brief lists Flyway, Liquibase, Atlas and Alembic).

## Steps
1. Collect real questions first from the inputs, with their source id. Then add predicted questions from the talk content, labelled predicted. Aim for 20 to 25 total.
2. Group them: how it works, setup and cost of adoption, comparison, reliability and risk, pricing and licence, roadmap and limits, and hostile or sceptical.
3. For competitor comparison questions, open each competitor official docs, record the URL, and only state differences you read there. If a feature cannot be verified, the answer says "I would check their docs".
4. Draft each answer in 3 parts: a direct first sentence, one proof or example, and a bridge to what the audience can try. Keep it under 40 words spoken.
5. Write honest answers for weaknesses (for example "SQLite support is in beta"): state the limit, the plan if one exists in the brief, and the workaround. Do not dodge.
6. Add the not-sure protocol: say you do not know, promise a follow-up in a specified place (GitHub discussion), and note the question for the feedback log. Add rules for hostile or off-topic questions and for questions about unreleased features or pricing.
7. Rank the 8 questions most likely to come up and make a one-page cheat sheet. Add a follow-up tracker table (question, owner, due, answered).

## Output
One file `demos/q-and-a-prep-<date>.md` with: Question bank grouped by theme (source: real or predicted), Answers, Competitor facts with URLs, Not-sure protocol, Top 8 cheat sheet, Follow-up tracker.

## Done when
- [ ] At least 20 questions are listed with source labelled real or predicted.
- [ ] Each answer starts with a direct sentence and is brief enough to say aloud.
- [ ] Competitor claims are supported by opened URLs or marked unverified.
- [ ] Known weaknesses are answered honestly.
- [ ] A not-sure protocol and follow-up tracker exist.

## Do not
- Do not bluff answers or make up roadmap commitments.
- Do not disparage competitors; stick to documented differences.
- Do not mix real and predicted questions without labels.
- Do not quote prices other than those in the brief.
