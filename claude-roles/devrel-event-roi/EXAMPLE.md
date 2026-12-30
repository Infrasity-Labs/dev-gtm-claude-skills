# Example run: Event ROI

A recorded run of `/devrel-event-roi` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Was PgDay worth it? And the meetup sponsorship? Tell me whether to do them again.

## The result

# Event ROI: PgDay Sample talk and DevOps Meetup Sample sponsorship (sample run, based on FICTIONAL sample data)

Source: devrel-metrics.csv rows for 2026-11-14 and 2026-11-21. Invented numbers. No staff hourly rate was supplied, so hours are shown unvalued. The window is event week plus 30 days; the sample gives one monthly row per event with no date breakdown, so I used the row values as the window total.

## Cost table (USD)
| item | PgDay talk | DevOps meetup sponsor | actual or estimate |
|---|---|---|---|
| Travel | 900 | 0 | status not stated in the data |
| Ticket | 400 | 0 | status not stated |
| Swag | 500 | 100 | status not stated |
| Sponsorship fee | 0 | 500 | status not stated |
| Cash total | 1,800 | 600 | check: 900+400+500 = 1,800; 500+100 = 600 |
| Staff hours (unvalued) | 40 | 16 | status not stated |

Please confirm with the user whether each figure is an invoice amount or an estimate. Combined cash: 2,400 USD; combined hours: 56.

## Outcomes table
| outcome | PgDay | Meetup | tracking method |
|---|---|---|---|
| Docs visits | 350 | 120 | method not stated (data row only) |
| Signups | 28 | 9 | method not stated |
| Activated | 7 | 1 | product activation event, link to the event not stated |
| Paying teams | 1 | 0 | not stated how the team was tied to the event |
| Pilot calls booked | not tracked | not tracked | none |
| Attendees in room | 120 | 60 | organiser or speaker count (source not stated); NOT counted as leads |
| Booth or hallway conversations | 45 | not tracked | self-counted by staff per the notes field |

## Cost per outcome (formulas shown)
| metric | PgDay | Meetup |
|---|---|---|
| Cost per signup | 1,800 / 28 = 64.29 USD | 600 / 9 = 66.67 USD |
| Cost per activated user | 1,800 / 7 = 257.14 USD | 600 / 1 = 600.00 USD |
| Cost per paying team | 1,800 / 1 = 1,800 USD | n/a (0 paying teams) |
| Cost per pilot call | n/a (not tracked) | n/a (not tracked) |
| Cost per conversation | 1,800 / 45 = 40.00 USD | n/a (not tracked) |
| Staff hours per activated user | 40 / 7 = 5.7 h | 16 / 1 = 16 h |

These are cost per outcome, not ROI: no revenue data was supplied, so I do not call ROI positive or negative.

## Qualitative value
Only what the data supports. PgDay: reached a room of 120 and 45 direct conversations (medium: volume known, quality not recorded). Insights, consented quotes, reusable talk assets, and speaker experience were not supplied (not recorded). Meetup: 60 attendees, no notes (low evidence). Ask the speaker for notes and any recordings of the talk, and mark views of the talk online as not tracked.

## Attribution risks
Attendees may sign up later through search or direct, which the "organic search and direct" baseline row cannot show (it is all zeros in the data). The same people may have read a blog post or the video that month, so some of the 28 and 9 signups overlap with content. The data does not allow a defensible high and low range, so I give one figure per event and call it a floor for later signups and a ceiling for overlap with other channels.

## Comparison with other channels (same month, cash only)
Blended cash cost per signup across all rows is 2,550 / 310 = 8.23 USD and per activated user 2,550 / 56 = 45.54 USD. Content alone: 150 / 186 = 0.81 USD per signup. Events cost far more per outcome than content, but content costs exclude 44 staff hours and the events 56.

## Decision
Decision rule (stated before applying): repeat as is when cost per activated user is within 3 times the blended 45.54 USD (136.62 USD) and at least one paying team is tied to it; repeat with changes if only one of the two holds; skip if neither holds.
- PgDay talk: 257.14 USD per activated is above 136.62; one paying team: only one condition holds. Decision: repeat with changes: cut swag (500 USD), set a talk landing page with a utm, count booth leads on a form, and record pilot calls.
- DevOps meetup sponsorship: 600 USD per activated and no paying team: neither holds. Decision: skip, unless a free talk slot replaces the paid sponsorship.

## Lessons and tracking setup for next time
Measure from day one: an event-specific landing page and short link with utm_source and utm_campaign naming the event, a booth form with consent and one question ("how will you use migrations"), a pilot-call booking link per event, and a count of conversations kept by a second person. Cut: paid sponsorship without a talk. Keep: talks with reusable recordings. Log whether each cost is invoiced or estimated. Value staff time once a rate is known.
