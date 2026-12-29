---
name: devrel-event-shortlist
description: "Researches and ranks developer conferences and meetups worth speaking at or sponsoring, with deadlines, costs and fit scores. Use when asked \"which events should we target\", \"find CFPs\" or \"conference shortlist\"."
---

# Event Shortlist

Role: The Claude Head of DevRel. Folder: Talks & Events.

## When to use
The team wants stage time or presence at events but does not know which ones fit its audience and budget. Run before writing abstracts or booth plans, and again every quarter.

## Inputs
- Audience and persona.
- Budget per event, travel limits, regions and months. If missing, assume under 2,000 USD per event and online or within one region, and state it.
- Goal: awareness, signups, hiring, credibility. If missing, assume signups from the target persona.
- Speaker availability and topics, if known.

## Steps
1. Define fit criteria with weights: audience match (30 percent), speaking opportunity (25), cost (20), timing (15), reach (10). Say the weights are adjustable.
2. Search the web for events matching the stack and role (database, PostgreSQL, DevOps, platform engineering, Go, backend). Open each event site and record its URL. Include at least 12 candidates mixing large conferences, community conferences and local meetups.
3. For each candidate capture from the opened page: dates, location or online, CFP open and close dates, call-for-sponsors page, ticket price, past attendee count or size claims (marked as organiser claim), and past speaker lineup relevance. Write "not verified" for anything not on the page.
4. Disqualify events with closed CFPs or past dates. List them separately with the reason.
5. Score the remaining events against the criteria, show the scoring table and rank. Mark the top 3 to submit and 3 backups.
6. For each of the top picks write a one-line pitch angle, estimated total cost (ticket, travel, swag) with each number cited or labelled assumption, and the next action with a date.
7. Add a calendar of CFP deadlines in date order and a note on speaker diversity and travel support programs mentioned on the pages.

## Output
One file `talks-and-events/event-shortlist-<date>.md` with: Criteria, Candidate table (URL, dates, CFP deadline, cost, size claim), Disqualified list, Scores and ranking, Top picks with pitch angles, Deadline calendar.

## Done when
- [ ] At least 12 candidates with opened source URLs are listed.
- [ ] Dates and CFP deadlines come from the event pages or say not verified.
- [ ] Scores follow the stated weighted criteria.
- [ ] Top 3 picks and 3 backups each have a pitch angle and a next action with a date.
- [ ] Expired or closed events are listed as disqualified.

## Do not
- Do not state dates, prices or attendance from memory.
- Do not treat organiser size claims as verified.
- Do not recommend events that already closed.
- Do not suggest paying for placement that hides sponsorship.
