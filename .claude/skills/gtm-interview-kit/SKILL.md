---
name: gtm-interview-kit
description: "Builds a structured interview kit for a first GTM hire: stages, scored questions tied to the scorecard, a work sample with a rubric, reference questions and a decision template. Use when a founder says \"prepare interviews\", \"how do I interview a salesperson\" or \"give me a rubric for candidates\"."
---

# Interview Kit

Role: The Claude GTM Co-founder. Folder: First Hires.

## When to use
Candidates are arriving and the founder (who is not trained in hiring) must compare them fairly. The kit reduces gut-feel decisions, tests the competencies that matter and gives candidates a respectful, predictable process.

## Inputs
- The role scorecard (gtm-role-scorecard output). If missing, ask for the role, the outcomes and competencies.
- The process stages and time per stage. If missing, propose 4: intro, work sample, founder deep dive, references.
- Interviewers available. If missing, assume the founder plus one advisor or engineer.

## Steps
1. Map each competency from the scorecard to the stage that assesses it; each competency must be assessed at least twice by different methods.
2. Write the intro call script (30 min): the opener about the company, 5 questions on motivation and the past work, candidate questions, and the next step.
3. Write 3 behaviour questions per competency in the form "tell me about a time" with follow-up probes (what exactly did you do, what was the result in numbers, what would you change) and a rubric of 1 to 4 with the observable signs for 1, 2, 3 and 4. One rubric per competency may serve its 3 questions; the three standard probes may be written once and applied to every question, plus any question-specific probe.
4. Design the work sample (for example for a founding AE: research an ICP account from public pages and write a first email and a call plan; for DevRel: draft a technical post outline and a community plan): the brief, 2 to 3 hours cap, deliverables, the real public inputs, and a scoring rubric. State that candidates are paid or that the task is small; do not use real company work as free labour.
5. Write the founder deep dive: a role play of a discovery call with a scripted skeptical buyer (provide the buyer persona, the objections and the ending conditions) and the scoring grid.
6. Write reference check questions (6) including "what would you want me to know to manage them well" and "would you work with them again", and rules about contacting only the references the candidate offers unless they consent.
7. Write the scoring sheet and the decision process: independent scores before discussion, a debrief, a weighting of the must-haves, a hire or no hire statement with evidence, and the list of questions that are not allowed (family, age, health and other protected topics, to be checked against local law); open one public page on lawful interview questions (for example the US EEOC page) and cite it.
8. Write the candidate communication templates: scheduling, rejection with brief feedback, and offer call outline.

## Output
Write `first-hires/interview-kit-<role>-<date>.md` with the stage map, intro script, the question bank and rubrics, the work sample and rubric, the role play, reference questions, the scoring sheet and decision rules and the templates.

## Done when
- [ ] Every competency is assessed by two methods in the stage map.
- [ ] Each question has probes and a 1 to 4 rubric with observable signs.
- [ ] The work sample has a brief, a time cap, deliverables and a rubric, and says candidates are not used for free labour.
- [ ] The role play includes the buyer persona, objections and scoring grid.
- [ ] The decision process requires independent scoring before the debrief and lists topics not to ask.

## Do not
- Ask illegal or discriminatory questions.
- Use unstructured chat as the main assessment.
- Use the candidate's work in the business without pay.
- Decide by who is most like the founder.
