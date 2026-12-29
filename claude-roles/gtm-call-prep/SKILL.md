---
name: gtm-call-prep
description: "Prepares a short brief for a founder sales call: account research, hypotheses, discovery questions, the demo path and the exit criteria. Use when a founder says \"prep me for my call with X\", \"what should I ask\" or \"I have a demo tomorrow\"."
---

# Call Prep

Role: The Claude GTM Co-founder. Folder: Founder Sales.

## When to use
A discovery or demo call is booked with a prospect and the founder has 30 to 60 minutes to prepare. They want a plan that finds out whether the buyer has the problem, budget and authority, not a feature tour.

## Inputs
- Prospect name, company, contact role, how the call came about and any previous messages. If missing, ask the user for the company and role.
- Product brief and pricing. If missing, use what the user gives.
- Call length and the type (first discovery, demo, technical deep dive, pricing). If missing, assume a 30 minute discovery.

## Steps
1. Research the company for 15 minutes: homepage, engineering blog, job posts, GitHub org, docs, recent news, public talks by the contact. Record every URL and write only what you saw. Note the stack signals relevant to the product. If a source has nothing (no job posts, no GitHub org) write "not found" and do not infer headcount or stack. If the company has no public pages at all, say so and plan from the user's notes only.
2. Write 3 hypotheses: why they might need the product now, how they solve it today, and what could make them say no. Mark each as unproven.
3. Write the call agenda in 5 parts with minutes: opener and context (2), their situation (10), impact and urgency (7), a short relevant demo or view (6), next step (5).
4. Write 8 discovery questions in order: current process, the last time it hurt (a specific story), who is involved, what they tried, what it costs in time and risk, what happens if nothing changes, how decisions and budget work, what success looks like in 90 days.
5. Prepare the demo path: the 2 or 3 moments, each labelled with the hypothesis it tests, the exact commands or screens, and what to skip. If the product's exact commands are not in the inputs, name the screen or step in plain words and mark the command "founder to fill from docs". Do not invent commands.
6. Write the qualification checklist: problem real, owner identified, budget path, timeline trigger, technical fit, competing option. Define the proposed next step for a good call and for a bad call.
7. Prepare 5 likely objections with short answers and the proof you can send afterward.
8. Write the 3 sentence introduction of yourself and the product.

## Output
Write `founder-sales/call-prep-<company>-<date>.md` as a brief readable in five minutes (about 1,200 words at most): company notes with URLs, hypotheses, agenda with minutes, 8 questions, demo path, qualification checklist, next step options, objections and the intro.

## Done when
- [ ] Company notes cite at least 3 opened URLs and distinguish fact from hypothesis.
- [ ] The agenda has timed sections that sum to the call length.
- [ ] There are 8 discovery questions that are open-ended and ordered.
- [ ] The demo path lists the moments tied to a hypothesis and what to skip.
- [ ] Both a good-call and bad-call next step are defined.

## Do not
- Pitch before discovery.
- State facts about the company that were not seen on a page.
- Write leading questions that give away the answer.
- Plan a demo of every feature.
