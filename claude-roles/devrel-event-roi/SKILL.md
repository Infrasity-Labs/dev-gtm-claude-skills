---
name: devrel-event-roi
description: "Calculates event ROI for a talk, meetup or booth: full cost, tracked outcomes, cost per outcome, qualitative value and a repeat or skip call. Use when asked for \"was the conference worth it\", \"event ROI\" or \"sponsorship results\"."
---

# Event ROI

Role: The Claude Head of DevRel. Folder: Impact.

## When to use
An event has finished and finance or the founder asks whether it was worth the money and time. The user has cost data and some attribution (utm links, booth leads, signups after the event).

## Inputs
- Event costs and outcomes. If missing, ask for tickets, travel, sponsorship, swag and hours.
- Tracking data: utm visits, signups, activations, pilot calls booked, notes from conversations.
- Hourly cost to value staff time (user supplies; otherwise show hours unvalued).

## Steps
1. Build the full cost table: sponsorship, tickets, travel, lodging, swag, shipping, design and staff hours. Mark each number as actual or estimate; if the source does not say which, write "status not stated" and ask the user to confirm.
2. List the outcomes in the window (the event week plus 30 days): signups with utm tags, activated users, paying teams, pilot calls, community joins, content pieces produced, and talk views online. Attribute only what has a tracked path and say how; if the data does not state the tracking method, write "method not stated" for that outcome instead of assuming utm.
3. Compute: cost per signup, per activated user, per pilot call, and cost per conversation if conversation count is given. Show formulas and do not divide by zero; write "n/a" when an outcome was zero.
4. Add qualitative value: insights learned, quotes with consent, relationships, content assets reused, speaker experience. Rate each item as high, medium or low with a sentence of evidence.
5. Be explicit about attribution risk: people who learned about the product at the event but signed up later via search, and overlap with other activity. Give a range with a high and low attribution assumption if the data support it.
6. Compare to other channels in the same period where data exists, and decide: repeat, repeat with changes (list them), or skip. State the decision rule used.
7. Write the lessons for the next event: what to measure from the start, what to cut, and the tracking setup (utm, event-specific landing page, booth form).

## Output
One file `impact/event-roi-<date>.md` with: Cost table, Outcomes table (tracked path), Cost per outcome with formulas, Qualitative value, Attribution risks, Comparison, Decision, Tracking setup for next time.

## Done when
- [ ] The cost table marks actual versus estimated numbers.
- [ ] Outcomes list the tracking method for each.
- [ ] Cost per outcome formulas are shown and zero cases are handled.
- [ ] Attribution risks and a decision rule are stated.
- [ ] A repeat, change or skip decision with changes is given.

## Do not
- Do not count every attendee as a lead.
- Do not call ROI positive without revenue data; speak of cost per outcome.
- Do not ignore staff time.
- Do not invent attendee or lead numbers.
