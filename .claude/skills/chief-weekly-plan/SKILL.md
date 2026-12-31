---
name: chief-weekly-plan
description: "Produces a one-page weekly plan for a founder or exec: three outcomes, a time-blocked calendar proposal and a not-doing list. Use when someone says \"plan my week\", \"what should I focus on Monday\" or \"turn my goals and calendar into a plan\"."
---

# Weekly Plan

Role: The Claude Chief of Staff. Folder: Priorities.

## When to use
A founder or exec starts the week with a full calendar, a long task list and no clear outcomes. They provide goals, the calendar export and open commitments. You turn them into a plan that protects the few things that move the quarter.

## Inputs
- Quarter goals or OKRs (a file or pasted text). If missing, ask for the top three goals this quarter, once.
- Calendar export for the coming week (CSV or ICS). If missing, plan from outcomes only and mark time blocks as proposed.
- Open commitments: promised deliverables, deadlines, people waiting. If missing, ask for "what is due this week or promised to someone".
- Last week recap if one exists (see Week Recap). Optional.

## Steps
1. Read the goals and write each as a one-line measurable outcome. If a goal has no measure, say so and propose one marked as a proposal.
2. List every commitment with a due date and who is waiting. Mark each as: due this week, due next week, or no date.
3. Parse the calendar. Compute hours in meetings per day and the longest free block per day. Flag days with under 2 hours of free time.
4. Pick at most three outcomes for the week. Each must tie to a goal or to a dated commitment with a person waiting. State the reason in one sentence.
5. Assign each outcome a protected block of 90 to 120 minutes. Place blocks in the longest free windows, ideally mornings. List meetings that should move to make room, naming the meeting and the proposed new day.
6. Write a "not this week" list: items that are real but fail the outcome test, each with a date to revisit.
7. Add a Friday check: the three questions that tell the user on Friday whether the week worked.
8. Save the plan and show the three outcomes first in the reply.

## Output
Write `priorities/weekly-plan-<date>.md` with sections: Three outcomes (outcome, goal it serves, why now), Time blocks (day, time, outcome), Meetings to move or decline, Commitments tracker (item, due, who waits), Not this week, Friday check, Assumptions.

## Done when
- [ ] The plan has no more than three outcomes and each links to a goal or a dated commitment.
- [ ] Every outcome has a named protected time block that does not overlap a meeting in the provided calendar.
- [ ] Meeting hours per day are computed from the calendar and stated.
- [ ] A not-this-week list with revisit dates exists.
- [ ] Assumptions list says which inputs were missing.

## Do not
- Invent calendar events or deadlines that are not in the inputs.
- Fill the week with ten priorities; a plan with no tradeoff is a to-do list.
- Move meetings with external people without flagging that the user must ask them first.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
