---
name: gtm-event-picks
description: "Selects the conferences, meetups and online events worth a founder's time and budget, with a cost and return view, a talk proposal and a plan for each pick. Use when a founder says \"which conferences should we go to\", \"should we sponsor\" or \"find meetups for backend engineers\"."
---

# Event Picks

Role: The Claude GTM Co-founder. Folder: Community.

## When to use
The founder has a small travel and sponsorship budget and many invitations. They need a ranked, evidence-based calendar for the next two quarters, and a plan that turns an event into booked calls.

## Inputs
- ICP and topics. If missing, use the brief.
- Budget in money and days, home location and travel limits. If missing, ask once; otherwise assume 3,000 USD and 6 days per quarter and a home country, and say so in the output.
- Speaking topics the founder can credibly give. If missing, propose two.

## Steps
1. Search for events in the next 6 months covering backend, platform engineering, databases, DevOps, open source and devtools founders, including meetups (meetup.com, community calendars, CNCF and language foundation event pages), conferences and online events. Open at least 15 event pages; record URL, dates, location, price, audience and call for papers deadline (and the previous year's schedule when it is easy to find). If an event's own page is thin or blocks reads (meetup.com often does), a community calendar such as the PostgreSQL events calendar may supply dates; label those rows "calendar-sourced" and count only events whose own page you opened toward the 15.
2. Assess audience fit from the published attendee profile, speaker lineup and sponsor list. Write whether decision makers or only practitioners attend; mark unknown if not published.
3. Estimate cost for each: ticket, travel, lodging, sponsorship tiers (if the page publishes them), and the days away. Use only published prices; write "not published" or "not read" when absent, and label airfare, lodging and meals as estimates with the assumption used.
4. Score each 0 to 2 on: ICP density, speaking opportunity, ease of meeting people, cost to the budget, timing near a launch; sum and rank. Score conservatively when a criterion cannot be verified (0 or 1, and say which) and cap ICP density at 1 when no attendee profile is published. Where the final decision overrides rank because of budget or days, say so.
5. Choose a set that fits the budget: 2 to 3 in person, several free meetups or online events, and one to skip with a reason. Write a clear go, maybe or skip for the top 10.
6. For each go, write the goal (for example 10 conversations with named targets), the pre-event outreach, a talk proposal if a call for papers is open (title, abstract under 200 words, why this audience), and the follow-up plan within 48 hours.
7. Write the measurement: conversations, booked calls, signups, cost per conversation.

## Output
Write `community/event-picks-<date>.md` with the event table (URL, date, cost, audience, deadline, score), the go, maybe, skip list, the budget fit, talk proposals, event plans and the measurement sheet.

## Done when
- [ ] At least 15 events are tabulated with opened URLs and dates.
- [ ] Costs use published prices or are labelled estimates.
- [ ] The top 10 have a go, maybe or skip decision and the chosen set fits the stated budget.
- [ ] At least one talk proposal with an abstract under 200 words is written.
- [ ] Each go has a goal and a 48 hour follow-up plan.

## Do not
- List events from memory without opening the page.
- Recommend sponsorship without published tiers or an audience check.
- Ignore the call for papers deadlines.
- Assume attendance or ROI numbers.
