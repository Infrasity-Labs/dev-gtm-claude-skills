# Example run: Booth Plan

A recorded run of `/devrel-booth-plan` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We want a desk at pgDay Paris 2027 in March. Plan the booth for our three-person team. Goal is quickstart starts and a few Cloud pilot calls.

## The result

# Booth plan: pgDay Paris 2027 (conditional on getting a desk)

Based on the real sponsor page for the event and sample data for Lattice (fictional). Read on 2026-12-29.

## Status at the top: the desk tier was sold out when read

Source: https://2027.pgday.paris/sponsors/. The page shows two levels. Partner (EUR 2500 excluding VAT) includes "a desk in the exhibitors area" and is marked "Sold out" (maximum 6 sponsors; six Partner logos were already listed). Supporter (EUR 500 excluding VAT) has no desk. So this plan is conditional: the first action is to email sponsors@pgday.paris (address on the page) and ask about a waitlist or a cancelled Partner slot. If no desk is available, the fallback is a Supporter sponsorship or a ticket plus the hallway track, using sections 3 to 6 below without the desk. Nothing here assumes a desk exists.

## Goals (targets, not forecasts)

Attendance is not stated on the page, so these are targets set by the team, not predictions.
- Primary target: 25 real conversations with backend or platform engineers.
- Secondary target 1: 10 people start the quickstart (via a QR to the docs).
- Secondary target 2: 3 Cloud pilot calls booked (3-month flat pilot, per the brief).
Scale reference (sample only): a sample talk at a different event produced 45 booth and hallway chats from 120 attendees. Do not treat that as a forecast.

## Logistics (from the sponsor page)

| Item | What the page says | Source |
|---|---|---|
| Date and venue | Thursday 18 March 2027, Paris Marriott Opera Ambassador | https://www.postgresql.org/about/news/pgday-paris-2027-a-postgresql-rendezvous-in-paris-3455 |
| Desk | "A desk in the exhibitors area"; activities must be non-disruptive; alternate furniture or equipment other than laptops, desktops and screens must be agreed with PostgreSQL Europe at least one week before the event (that is by 11 March 2027) | https://2027.pgday.paris/sponsors/ |
| Signage | One piece up to 2 m high by 1 m wide in the main session room, supplied by the sponsor, location set by the organiser | same |
| Logo and text | PNG with transparent background; 300x120 pixels for Partner; description up to 300 characters | same |
| Badge scanning and data | Partner gets contact details of attendees who opted in, by scanning a badge barcode and downloading from the sponsor dashboard; use of the data is subject to Section 5 of the Sponsorship Contract (contract not read, read it before the event) | same |
| Staff registration | Everyone must register, including exhibition staff; a voucher from the package or a purchased ticket | same |
| Vouchers | Partner includes 2 free attendee vouchers; ticket prices EUR 175 standard, EUR 135 early bird until 18 February 2027 (incl. VAT) | https://2027.pgday.paris/registration/ |
| Power, wifi, setup hours, desk size, shipping, deadlines for the contract | not on the page: ask the organiser | |

## Demo station

- A 90 second demo loop that runs fully offline on a laptop with a local sample database: plan one ADD COLUMN migration, show the lock risk and estimated duration, apply it. Commands are UNVERIFIED (the product is a sample) and must be recorded on a clean machine before the event.
- Screen layout: one 15 inch or larger screen facing the aisle, terminal font zoomed, the demo loop on the left and a QR code to the quickstart on the right.
- If wifi fails: everything is local; the QR page is also printed on a card with the short URL. Keep a recorded video of the loop on the laptop as a second fallback.
- Anything beyond a laptop and a screen needs organiser approval by 11 March 2027.

## Conversation scripts

Opening questions (about problems, not badges):
1. "What was the last schema change that made you nervous?"
2. "How do you check how long a migration will take before running it?"
3. "Who has to approve a production schema change on your team?"

30 second answers (claims only from the product brief; competitor comparisons must be checked against each tool's current docs before the event):
- What is it: "Lattice is an open-source command line tool for safe database migrations. It plans a change, runs it on a shadow copy, shows lock risk and estimated duration, and applies it with automatic rollback if checks fail."
- How is it different from X: "I would not compare from memory. Ask me what you use today and I will show what Lattice checks; the details of other tools are in their own docs." (Refresh with checked facts before the event.)
- Is it open source: "Yes, the core is Apache-2.0. Hosted dashboards, approvals and audit log are a paid product, Lattice Cloud."

## Shift table

Event hours are not on the pages (ask the organiser), so blocks below are relative. Three people: A (greeter), B (demoer), C (note taker). Rotate every block; breaks between blocks.

| Block | Greeter | Demoer | Note taker | Break |
|---|---|---|---|---|
| 1 | A | B | C | none |
| 2 | B | C | A | C |
| 3 | C | A | B | A |
| 4 | A | B | C | B |
| 5 | B | C | A | none |

Hand-off note at each swap: who is mid-conversation, any promised follow-up. Rule: if a developer starts debugging something, stop everything and help them; those moments convert.

## Lead capture (consent only)

- Collection by opt-in: an attendee scans the QR themselves to open a short form (role, stack, biggest migration pain, next step: quickstart, pilot call, newsletter). No badge scanning for our own list without the attendee's permission, and use the organiser's opt-in data only under Section 5 of the contract.
- Tags for follow-up: Tier 1 asked for a pilot call or described a current pain; Tier 2 wants the quickstart; Tier 3 only joined the community channel.
- Store only the fields above; delete on request.

## Budget

| Item | Amount | Source |
|---|---|---|
| Partner sponsorship (if available) | EUR 2,500 plus 20 percent VAT (EUR 500) = EUR 3,000 (VAT may be reverse-charged for EU sponsors outside France with a valid VAT number) | sponsors page |
| Third staff ticket (two vouchers included) | EUR 175 standard, or EUR 135 early bird until 18 February 2027 | registration page |
| Stickers | 300 USD | assumption |
| Printed QR cards | 100 USD | assumption |
| Signage 2 m x 1 m | 250 USD | assumption |
| Cables, stand, adapters | 100 USD | assumption |
| Contingency | 250 USD | assumption |
| Materials subtotal | 1,000 USD | the default assumption |
| Travel and hotel | not included (team location unknown) | |

No conversion between EUR and USD is made because no rate was verified. No giveaways other than stickers are planned, so no prize cost is missing from the table.

## Follow-up sequence (event on Thursday 2027-03-18)

| Date | Step |
|---|---|
| Fri 2027-03-19 | Thank-you email to everyone who opted in (within 48 hours) with the quickstart link |
| Mon 2027-03-22 | Personal, pain-based email to each Tier 1 contact referring to what they said |
| Fri 2027-03-26 | Recap post on the blog and in Discord with what was learned (no names without consent) |
| Thu 2027-04-01 | Metrics review |

## Post-event metrics list

Conversations held, QR scans, quickstart starts (tagged link), pilot calls booked, opt-in contacts, total cost divided by conversations, three themes heard. Use the event ROI skill for the full calculation.
