---
name: chief-next-week-plan
description: "Builds next week's plan from this week's recap, blockers, pipeline and calendar: carry-overs, three outcomes, schedule and prep list. Use when someone says \"plan next week\", \"close the week and set up Monday\" or \"what should next week look like\"."
---

# Next Week Plan

Role: The Claude Chief of Staff. Folder: Weekly Review.

## When to use
It is Friday afternoon and the founder wants to start Monday with clarity. They provide the recap, blockers, calendar for next week and the goals. You close open loops and set the plan.

## Inputs
- This week's recap, blockers and wins, for example outputs of Week Recap and Blockers List. If missing, ask for a short list of what slipped.
- Next week's calendar, for example `calendar.csv`. If missing, plan outcomes only and say time blocks are unverified.
- Goals and OKRs, for example `okrs.csv`, and pipeline dates in `pipeline.csv`. If missing, ask for the top goal.
- Fixed commitments and the founder's energy constraints. Optional.

## Steps
1. List carry-overs from the recap and decide for each: do, drop, delegate or defer, with a reason.
2. Pull the dated items for next week from the calendar, pipeline next-step dates, invoices due and OKR check-ins.
3. Choose three outcomes by the rule that each must serve a goal or a dated commitment. Write each with the "done looks like" test.
4. Check the calendar for each outcome: find a protected block and mark meetings to move or shorten. If none exists, say so and propose the trade.
5. Write the prep list for Monday morning: messages to send, documents to open, people to ping, each under a time estimate.
6. Write the risks for the week: the thing most likely to derail it and the early signal.
7. Draft a Monday kickoff note to the team (under 120 words) with the three outcomes and where help is needed, and a Friday review question for each outcome.

## Output
Write `weekly-review/next-week-plan-<week-start-date>.md` with: carry-over decisions, dated items, three outcomes with tests, calendar blocks, Monday prep list, risks, team kickoff note, Friday questions.

## Done when
- [ ] Every carry-over has a decision and a reason.
- [ ] There are no more than three outcomes and each has a done test.
- [ ] Each outcome has a protected block or an explicit trade.
- [ ] A Monday prep list has time estimates.
- [ ] The team kickoff note is under 120 words.

## Do not
- Carry everything forward by default.
- Schedule over fixed external meetings.
- Plan beyond the week; link to the quarter only through the outcomes.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
