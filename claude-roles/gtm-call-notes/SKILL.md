---
name: gtm-call-notes
description: "Turns a sales or customer call transcript or rough notes into structured call notes: pains with quotes, qualification, objections, commitments, next steps and a follow-up email draft. Use when a founder says \"summarize this call\", \"clean up my notes\" or \"what did I learn from this call\"."
---

# Call Notes

Role: The Claude GTM Co-founder. Folder: Founder Sales.

## When to use
Right after a discovery, demo or customer call, the founder has a transcript or messy bullets. They want notes that survive in a CRM or doc, keep the buyer's own words and drive the next action.

## Inputs
- A transcript, recording summary or messy notes. If missing, ask the user to paste them.
- Call context: company, participants and roles, stage. If missing, infer from the text and mark it inferred.
- The qualification checklist from call prep, if any. If missing, use: problem, owner, budget, timeline, fit, competition.

## Steps
1. Read the whole input once. List participants with role and what each said or cared about. Mark roles not stated as unknown.
2. Extract pains as short quoted phrases from the buyer, each with the speaker and whether the impact was quantified. Keep a separate list of the founder's statements that were claims without proof.
3. Fill the qualification checklist with evidence from the text: for each item write met, partly, not met or not discussed, plus the supporting phrase.
4. Capture objections and how they were handled; mark unresolved ones.
5. Record every commitment: who agreed to do what by when, including what the founder promised. Convert vague items such as "let us circle back" into a proposed dated action and label it proposed. If the input gives only a weekday or "today" and no call date, write that wording plus "calendar date not given"; never invent a date. Stated abilities ("I can approve that") are not commitments: list them under the table.
6. Capture facts to verify: stack, headcount, tools, budget, procurement path. Do not guess; list as unknown if absent.
7. Write the deal read in three lines: what is true, what is risky, the recommended next step. Include a probability judgement only as high, medium or low with the reason.
8. Draft a follow-up email under 150 words that recaps in their words, lists agreed next steps with dates and attaches proof relevant to their objection.
9. Add 3 coaching notes for the founder: a question missed, a moment of talking too long (if the founder never did, write that and name the weakest moment instead), and one product insight.

## Output
Write `founder-sales/call-notes-<company>-<date>.md` with Participants, Pains (quotes), Qualification table, Objections, Commitments, Facts to verify, Deal read, Follow-up email, Coaching notes. Quote only text that appears in the input.

## Done when
- [ ] Pains are direct quotes or close paraphrases from the input with the speaker identified.
- [ ] Qualification table has evidence for each item or states not discussed.
- [ ] Every commitment has an owner and a date, with proposed dates labelled.
- [ ] The follow-up email is under 150 words and references the buyer's own words.
- [ ] Nothing in the notes is absent from the input.

## Do not
- Invent quotes, budgets or timelines.
- Smooth over a no or a silence.
- Record the founder's hopes as the buyer's commitments.
- Include private chat content unrelated to the deal.
