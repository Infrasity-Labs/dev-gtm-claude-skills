---
name: chief-candidate-notes
description: "Turns interview notes into a structured candidate evaluation: evidence per competency, concerns, a scored comparison and a hire or no-hire recommendation. Use when someone says \"write up this candidate\", \"compare these two finalists\" or \"make the debrief notes\"."
---

# Candidate Notes

Role: The Claude Chief of Staff. Folder: Hiring.

## When to use
After interviews the founder has notes from several people and needs a fair comparison against the scorecard. They provide notes and the scorecard. You structure the evidence and keep opinion apart from observation.

## Inputs
- Interview notes per interviewer (pasted or files). If missing, ask for them.
- The scorecard for the role, or the competency list. If missing, derive five competencies from the notes and mark them as derived.
- Candidate names and stage. If missing, use names in the notes.
- Any exercises or work samples. Optional.

## Steps
1. Create a record per candidate: role, stage, interviewers and date, and the source of each note.
2. For each competency collect the evidence as observed facts with the interviewer's name. Separate "said" from "did".
3. Score each competency 1 to 4 per the scorecard anchors with the evidence that justifies it. If no evidence, write "not assessed" and list who should test it.
4. List concerns as specific, testable questions, such as "unclear how they handled migrations under load", not vague unease.
5. Check for conflicting scores between interviewers and report the gap with both pieces of evidence.
6. For multiple candidates, build a comparison table by competency. Do not rank on likeability or similarity to the interviewer.
7. Give a recommendation with the decision rule from the scorecard applied literally, plus the next step: hire, no hire, or one more interview that targets a named gap.
8. Draft a short, respectful message to the candidate for the outcome, kept consistent with the facts.

## Output
Write `hiring/candidate-notes-<candidate-or-role>-<date>.md` with: per-candidate record, evidence table, scores, concerns as questions, conflicts, comparison, recommendation, candidate message.

## Done when
- [ ] Each score cites evidence with the interviewer named.
- [ ] Competencies without evidence are marked not assessed.
- [ ] Conflicts between interviewers are listed with both evidence lines.
- [ ] The recommendation applies the scorecard decision rule.
- [ ] Concerns are phrased as testable questions.

## Do not
- Include protected characteristics, age, family plans or other irrelevant personal details.
- Score on "gut feel".
- Send a rejection that gives reasons not supported by the notes.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
