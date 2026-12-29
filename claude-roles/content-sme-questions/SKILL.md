---
name: content-sme-questions
description: "Generates a short, high-yield question list for a subject matter expert so a technical post gets real specifics, war stories and corrections. Use when asked \"what should I ask the engineer\", \"prepare SME interview questions\" or \"questions for the founder about this topic\"."
---

# SME Questions

Role: The Claude Content Engineer. Folder: Briefs.

## When to use
A writer must extract expertise from a busy engineer, founder or support lead in 20 to 30 minutes or by asynchronous written replies. The aim is facts and opinions that no search result contains.

## Inputs
- Topic and outline or brief. If missing, ask for the topic in one line.
- The SME role and what they know (for example the maintainer of the shadow run feature). If unknown, assume a core engineer.
- Format: live call or written. Assume written with a 15 minute budget, and say so.
- What is already known from docs, search and any earlier interview notes or transcripts, so questions avoid repeating it. If the SME has been interviewed before, read that transcript and ask for new detail, not the same answers.

## Steps
1. Read the available docs, earlier transcripts and the top 3 search results on the topic and write down what is already known. Record URLs opened and files read. If the product docs are not reachable, say so and use the product brief instead.
2. List the claims the post will make and mark which ones only the SME can confirm.
3. Write 10 to 14 questions in five groups: motivation (why this exists), mechanics (how it works under the hood), failure (what breaks, what surprised you), opinion (what do people get wrong, what would you not do), and numbers (what can be measured, from a real run).
4. Make each question concrete and answerable in one to three sentences. Prefer "Describe the last time this failed" to "What are best practices?".
5. Mark five questions as must-ask if time is short (they should fit in about 8 minutes of writing) and tag each with the post section it feeds. Tag every other question with a section too.
6. Add a verification request: ask the SME to review specific draft statements and to supply the command or dataset that proves each number.
7. Add a consent line asking whether quotes may be attributed by name.

## Output
Write `briefs/sme-questions-<date>.md` with: context paragraph, already-known list (with URLs), grouped questions with section tags, must-ask five, review requests, consent line, and a reply template the SME can fill.

## Done when
- [ ] There are 10 to 14 questions in the five named groups.
- [ ] Each question is tagged to a post section.
- [ ] Five must-ask questions are marked.
- [ ] At least two questions target failures or surprises and at least one targets a measurable number with a request for the evidence.
- [ ] A consent line about attribution is included.

## Do not
- Do not ask questions answered by the public docs.
- Do not ask yes or no questions.
- Do not ask for opinions on competitors that would be put into print without checking facts.
- Do not invent answers or fill the reply template.
