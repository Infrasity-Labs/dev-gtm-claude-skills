# Example run: Calendar Audit

A recorded run of `/chief-calendar-audit` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> I am in too many meetings. Audit my calendar for this week and tell me what to cut. My goals this quarter: ship Lattice 1.0 with shadow run, close the Northwind and Brightline deals, raise activated teams per month from 55 to 100.

## The result

# Calendar audit, week of 2027-02-01

Source: `calendar.csv` provided by the user (FICTIONAL sample, a made-up Lattice founder). I did not open any calendar or account; this works only on that file. Ownership (own vs attend) is inferred from the organizer column.

## Summary numbers
- 23 events parsed, 0 dropped (no declined or all-day items). One title contains a comma and was read as a single title.
- 20.25 meeting hours of 45 working hours (09:00 to 18:00, five days) = 45.0 percent.
- Hours by day: Mon 4.5, Tue 4.5, Wed 4.25, Thu 3.5, Fri 3.5.

## Category table
Rule for ambiguous titles: planning and review meetings with the whole team count as team rhythm; calls where an outsider is the only reason for the meeting and no deal, investor or hire is named count as external or low value; "Pricing page review" counts as product or build.

| Category | Hours | Share of 45h |
|---|---|---|
| Team rhythm (5 standups 2.5, all-hands 1.5, 1:1 0.75, quarterly planning 1, weekly review 1) | 6.75 | 15.0% |
| External or low value (vendor demo, recruiter, podcast, conference call, coffee) | 4.5 | 10.0% |
| Customer or revenue (Northwind, customer feedback, Brightline) | 3.0 | 6.7% |
| Product or build (Dana scope sync, pricing page, roadmap sync) | 3.0 | 6.7% |
| Hiring (staff engineer screen) | 1.0 | 2.2% |
| Investor or board (Harbor Ventures) | 1.0 | 2.2% |
| Admin or finance (accountant) | 1.0 | 2.2% |
| Personal | 0 | 0% |
| Total | 20.25 | 45.0% (6.75+4.5+3+3+1+1+1 = 20.25) |

## Fragmentation
Free blocks under 45 minutes: 7 in the week (Mon 1, Tue 2, Wed 2, Thu 1, Fri 1). Standup at 09:00 daily leaves a 30 minute gap before most 10:00 meetings.

| Day | Longest free block |
|---|---|
| Mon | 16:00 to 18:00 (120 min) |
| Tue | 12:00 to 14:00 (120 min) |
| Wed | 15:00 to 18:00 (180 min) |
| Thu | 12:00 to 15:00 (180 min) |
| Fri | 11:00 to 13:00 and 14:00 to 16:00 (120 min each) |

Note these include lunch time. No morning has a block over 30 minutes, so there is no morning maker time at all.

## Per-meeting decisions
Goal tags: G1 = ship 1.0, G2 = close Northwind and Brightline, G3 = activated teams. "Ext" = organized by someone else, so a change needs their agreement.

| Meeting | Goal | You needed | Decision | Reason | Confidence |
|---|---|---|---|---|---|
| Founder standup x5 (30 min) | G1 | yes | shorten to 15 min | 3 people; daily 30 minutes is long | medium |
| Design partner call: Northwind (Mon) | G2 | yes | keep | deal in verbal-yes stage per pipeline.csv | high |
| Candidate screen: Staff engineer (Mon) | G1 | yes | keep | only hiring event of the week | medium |
| Vendor demo: observability tool (Mon, ext) | none | no | decline, ask for a recorded demo | no goal link in the file | high |
| Sync with Dana on 1.0 scope (Mon) | G1 | yes | shorten to 30 min or make async | Dana asked for a decision in writing (inbox id 7) | medium |
| Pricing page review (Tue, 5 attendees) | G3 | partly | shorten to 30 min, 3 attendees | 5 people for a page review is a lot | low (attendee roles unknown) |
| Investor catch-up: Harbor (Tue, ext) | G2 | yes | keep | relationship risk if cancelled; Sam asked for metrics first | high |
| Weekly all-hands (Tue, 12 people) | G1 | yes | shorten to 45 min | 90 minutes for 12 people | medium |
| Intro call from a recruiter (Tue, ext) | none | no | decline | no open role matches | high |
| One-on-one: Dana (Wed) | G1 | yes | keep | blockers on credentials and scope | high |
| Podcast recording (Wed, ext) | G3 | yes | keep once, then decline repeats | reach is not measured in the file | low |
| Roadmap sync (Wed, 6 attendees) | G1 | yes | shorten to 45 min, merge agenda with Friday planning | overlaps quarterly planning | low |
| Customer feedback session (Wed) | G3 | yes | keep | feeds activation goal | medium |
| Proposal review: Brightline (Thu) | G2 | yes | keep | 17,280 USD deal, due Thursday per pipeline.csv | high |
| Conference organiser call (Thu, ext) | none | no | make async | inbox id 8 says submit by Feb 20; a form does it | medium |
| Finance review with accountant (Thu, ext) | none | partly | shorten to 30 min, delegate receipt gathering | 9 receipts missing (inbox id 9) | medium |
| Quarterly planning (Fri, 8 attendees) | G1,G2,G3 | yes | keep | sets the quarter | high |
| Coffee chat with a founder friend (Fri, ext) | none | no | move to evening or weekend | personal network, relationship risk is low but real | low |
| Weekly review (Fri) | all | yes | keep, add 15 min prep Thursday | calendar title says nothing is prepared | high |

## Hours recovered
Range: about 4.5 to 8.25 hours of the 20.25 (22 to 41 percent). The low end assumes outside parties resist and only half of the shorten and decline moves land; the high end assumes every one lands. This is an estimate, not a promise.

## Ideal week (respects fixed external meetings: Northwind Mon 10:00, Harbor Tue 11:00, podcast Wed 11:00, accountant Thu 15:00)
| | Mon | Tue | Wed | Thu | Fri |
|---|---|---|---|---|---|
| 09:00 | standup 15 | standup 15 | standup 15 | standup 15 | standup 15 |
| 09:30 to 12:00 | maker block (Northwind at 10:00) | maker block (Harbor at 11:00) | 1:1 Dana, then maker block | maker block: Brightline proposal | quarterly planning at 10:00 |
| 13:00 to 16:00 | candidate screen, scope sync 30 min | batch day for external calls and customer feedback | roadmap 45 min | external batch: conference form, accountant 15:00 | weekly review 14:00 |
| 16:00 to 18:00 | inbox and follow-ups | all-hands 45 min | admin | prep for review | protected, no meetings |

## First three changes this week
1. Decline the recruiter call (ext, relationship risk low). Message: "Thanks for reaching out. We are not hiring through agencies right now, so I will pass on a call. Best wishes."
2. Make the vendor demo async. Message: "Thanks for the offer of a demo. I cannot join live this week. If you can share a recorded walkthrough and pricing, I will review it when I evaluate tools."
3. Shorten the all-hands and standup. Setting change: standup to 15 minutes (edit the recurring event, 09:00 to 09:15); all-hands 14:00 to 14:45 on Tuesday. Message to team: "Starting this week standup is 15 minutes and all-hands is 45. Send updates in writing the day before."

Not shown: no meeting involving Northwind, Harbor or Brightline was declined; moves to those would need the other side first.
