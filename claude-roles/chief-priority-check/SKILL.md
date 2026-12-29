---
name: chief-priority-check
description: "Produces a ranked priority verdict on a founder's task and meeting list, scored on impact, urgency, effort and who is waiting. Use when someone says \"what should I do first\", \"I have too much on my plate\" or \"sanity check my priorities\"."
---

# Priority Check

Role: The Claude Chief of Staff. Folder: Priorities.

## When to use
The user has a messy list of tasks, asks and projects and needs a defensible order today. They paste the list and the current goals. You score, rank and cut it, and make the tradeoff visible.

## Inputs
- The list of tasks and asks (pasted or a file). If missing, ask the user to paste everything on their mind, unsorted.
- Current goals or OKRs. If missing, ask for the one goal that matters most this month.
- Hard dates and who is waiting on each item. If unknown, mark them unknown and ask at the end.
- Available hours this week. If missing, assume 25 focus hours and state it.

## Steps
1. Normalise the list into one row per item with an id, a verb-first title and an owner. Split any item that hides two actions.
2. Score each row 1 to 5 on four axes: impact on a stated goal, urgency (date or decay), effort (5 is small), and blocking (does a person or team wait on it). Write one phrase of evidence per score. Also give an hours estimate per item, labelled as an estimate, for the capacity check.
3. Compute rank as impact x urgency, with blocking as the tie-break and effort as the second tie-break. Show the arithmetic in the table.
4. Sort into four lanes: Do now, Schedule, Delegate (name who and the brief in one line), Drop or defer (name the cost of dropping).
5. Add up the effort of Do now plus Schedule against the available hours. If it exceeds the hours, cut from the bottom of the ranking and say what was cut.
6. Write a challenge section: the three scores you are least sure about and the one question to the user that would change them.
7. Save the file and reply with the top five and the cut line.

## Output
Write `priorities/priority-check-<date>.md` with: the scored table (id, item, impact, urgency, effort, blocking, rank, lane, evidence), the capacity check, the delegate briefs, the dropped list with costs, and the open questions.

## Done when
- [ ] Every item has four scores with a phrase of evidence each.
- [ ] Rank arithmetic is shown and the ordering follows it.
- [ ] The capacity check compares effort to stated hours and names what was cut.
- [ ] Delegate items name an owner and a one-line brief.
- [ ] Open questions list at most three items.

## Do not
- Score without evidence; "high" with no reason is noise.
- Rank everything as urgent. Force a cut line.
- Treat other people's urgency as the user's priority without checking it against a goal.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
