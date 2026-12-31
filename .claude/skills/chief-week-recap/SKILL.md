---
name: chief-week-recap
description: "Writes a weekly recap from calendar, notes, inbox and task exports: what happened, what moved, what slipped and the numbers, in one page. Use when someone says \"recap my week\", \"what did I actually do this week\" or \"write the Friday summary\"."
---

# Week Recap

Role: The Claude Chief of Staff. Folder: Weekly Review.

## When to use
On Friday the founder cannot remember the week. They provide exports and notes. You reconstruct it from evidence and compare it with the plan.

## Inputs
- Calendar export for the week, for example `calendar.csv`. If missing, ask for it or for a list of meetings.
- The weekly plan, for example output of Weekly Plan. If missing, state that no plan was provided and use the OKR export (for example `okrs.csv`) or the Monday standup intentions as a labelled stand-in baseline.
- Notes, standup messages, sent mail summary, pipeline and cash updates. If missing, say which areas are blind.
- Metrics from the week. Optional.

## Steps
1. List every meeting by day with a one-word outcome from the notes, or "no notes". Total meeting hours.
2. Group the week into five headings: customers and deals, product and team, hiring, finance, investors. Under each, state what moved with a source, such as a note or file.
3. Compare with the plan: for each planned outcome mark done, partly done or missed, and the evidence. If no plan was provided, say so and compare against the stand-in baseline from Inputs, labelled as a stand-in and not the founder's plan.
4. Identify what slipped and why: a blocker, a reprioritisation or an unplanned event; label the cause as known or hypothesis.
5. Pull the numbers that changed: pipeline value, cash, invoices paid, hires in process.
6. Write the headline: three sentences on the shape of the week and the one thing that mattered most.
7. Write the one-paragraph note to the team or investors if the user wants a shareable version, with internal details removed.

## Output
Write `weekly-review/week-recap-<week-start-date>.md` with: headline, meeting log and hours, what moved by area, plan versus actual, slipped items with causes, numbers, shareable note.

## Done when
- [ ] Meeting hours are computed from the calendar.
- [ ] Plan versus actual is compared per planned outcome with evidence, or against a labelled stand-in baseline when no plan was provided.
- [ ] Each claim under an area cites a provided source.
- [ ] Slipped items state a cause labelled known or hypothesis.
- [ ] Blind spots are named where no data was provided.

## Do not
- Fill days with imagined work.
- Count a meeting as an outcome.
- Share internal details in the shareable note.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
