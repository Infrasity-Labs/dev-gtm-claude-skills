---
name: devrel-booth-plan
description: "Creates a booth or sponsor presence plan: goals, staffing, layout, demo station, conversation scripts, lead capture and follow-up. Use when asked to \"plan our booth\", \"sponsor a conference\" or \"what do we do at the event\"."
---

# Booth Plan

Role: The Claude Head of DevRel. Folder: Talks & Events.

## When to use
The team has decided to sponsor or exhibit at an event and needs a run-sheet for two or three people. It also fits meetups where the presence is a table.

## Inputs
- Event name, URL, dates, booth size, setup hours and rules from the sponsor kit. If missing, ask for the sponsor prospectus; read the page and record its URL. If the tier with a desk is sold out or the event offers no booth, say so at the top and write the plan as conditional (waitlist, a cheaper tier, or a meetup table) instead of assuming the space exists. Logistics the page does not give (wifi, power, setup hours) are marked "ask the organiser", never guessed.
- Budget and staff count. If missing, assume 2 staff and 1,000 USD for materials.
- Goal and the follow-up offer (for example book a 3-month Cloud pilot, join Discord, try the quickstart).

## Steps
1. Set one primary and two secondary goals with measurable targets labelled as targets, not forecasts (for example 40 conversations, 15 quickstart starts, 5 pilot calls booked).
2. Read the sponsor kit and write down logistics: power, wifi, banner size, hours, deadlines, shipping, badge scanning rules and data protection rules for attendee data.
3. Design the demo station: a 90 second demo loop the product can run offline, the screen layout, and a laptop with the repo ready. State how to recover if wifi fails.
4. Write 3 opening questions that start a conversation about a problem (not "can I scan your badge") and a 30 second answer for "what is it", "how is it different from X" and "is it open source". Use only claims from the brief and say competitor comparisons need current checking.
5. Plan staffing: a shift table with roles (greeter, demoer, note taker), breaks, and a hand-off note. Add a rule to stop and help a developer debug, because those moments convert.
6. Plan lead capture: consent-based collection (opt-in QR to a form), the fields (role, stack, pain, next step), and tags for follow-up tiers. No scanning without permission.
7. Plan swag and materials with a budget table, and a follow-up sequence: thank-you within 48 hours, a personalised pain-based email for tier 1, and a recap post. Add the metrics sheet for event ROI.

## Output
One file `talks-and-events/booth-plan-<date>.md` with: Goals, Logistics, Demo station, Conversation scripts, Shift table, Lead capture, Budget, Follow-up sequence, Post-event metrics list.

## Done when
- [ ] Goals include measurable targets labelled as targets.
- [ ] Event rules and logistics are drawn from the sponsor kit with its URL.
- [ ] A demo station plan includes an offline fallback.
- [ ] Lead capture is consent-based and the follow-up has dated steps.
- [ ] A staffing shift table and budget table exist.

## Do not
- Do not scan badges without attendee consent or break the event data rules.
- Do not promise giveaways whose cost is not in the budget.
- Do not describe competitors from memory.
- Do not forecast leads as if they were certain.
