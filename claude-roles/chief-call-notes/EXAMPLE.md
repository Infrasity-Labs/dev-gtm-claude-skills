# Example run: Call Notes

A recorded run of `/chief-call-notes` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Clean up the notes from my Northwind call. I want the internal version and a version I can send to Priya.

## The result

# Call notes: Northwind shadow run pilot kickoff, 2027-02-01

Source: FICTIONAL call-transcript.md only; no recording or account was opened. References are transcript timestamps [mm:ss].

## Metadata
Date 2027-02-01. Scheduled 10:00 to 11:00 (header). Speakers: Founder (Lattice), Priya (Northwind, platform lead), Marcus (Northwind, backend engineer). A fourth Northwind attendee did not speak and is unnamed. Purpose: agree pilot scope and start date (stated at [00:00]).
Gaps: the transcript runs to [12:55] while the call was scheduled for an hour, so it may be partial. One line at [04:30] contains "[inaudible]".

## Summary
This was the kickoff for a shadow run pilot on Northwind's Postgres 14 cluster. The price of 600 USD flat for three months was confirmed and the order form is promised for the next day. The pilot is to start Postgres first, with weekly Thursday check-ins. Northwind needs an accuracy figure for the lock estimate and a security note before showing it to their VP of engineering. Northwind is also comparing Atlas.

## Decisions
1. Pilot price is 600 USD flat for three months. Decided by the Founder, accepted by Priya. Support: [09:05] "Yes, 600 USD flat for the three month pilot. I will send the order form tomorrow."
2. Pilot Postgres first, MySQL later. Decided by the Founder, accepted by Priya. Support: [07:50] "I would pilot Postgres first." and [08:40] "Fine."
3. Weekly check-in on Thursdays. Support: [11:50] "Thursdays work. I will put a recurring slot in."
4. Resend the December invoice. Support: [12:55] "Yes, I will resend it today."

## Commitments
| Who | What | Date |
|---|---|---|
| Founder | send the order form | "tomorrow", i.e. 2027-02-02 ([09:05]) |
| Founder | run Northwind's anonymised schema through the estimator and share the result | date missing |
| Founder | send a short architecture note on where the shadow copy runs ([06:35]) | date missing |
| Founder | set up a recurring Thursday check-in | date missing |
| Founder | resend the December invoice | today, 2027-02-01 ([12:55]) |
| Priya | sign the order form so the pilot can start next week ([09:30]) | implied, no date given |

## Objections and concerns
- Marcus [01:30]: lock time on production changes.
- Priya [03:05]: accuracy of the estimate; trust is lost if it is far off.
- Priya [04:30]: the accuracy figure is needed before the VP review; the date is partly inaudible.
- Priya [06:00]: security wants a review, asking whether the shadow copy leaves their network.
- Marcus [10:10]: Northwind is also evaluating Atlas.

## Numbers mentioned
600 USD flat; three month pilot; 12 seats; Postgres 14; a MySQL 8 service; about four minutes of lock last month; start "next week"; Thursdays for check-ins.

## Open questions
- What accuracy number can the Founder give? [03:40] "I do not have a published accuracy number to give you today."
- The deadline at [04:30] is not recoverable: "[inaudible] by the end of the month" (the phrase suggests end of the month, but the start of the sentence is missing).
- Implied, not stated: Northwind will supply the anonymised schema ([05:10] and [06:00] "That would help."). Implied: the pilot start depends on the security review ([06:00]).
- Who is the fourth attendee?

## Quotes (verbatim)
1. Marcus [01:30]: "Last month an ALTER TABLE on orders held a lock for about four minutes and checkout stalled."
2. Priya [03:05]: "If it says ten seconds and it is four minutes, we lose trust fast."
3. Priya [04:30]: "We need the number before we show this to our VP of engineering."
4. Marcus [10:10]: "we are also looking at Atlas. I want to be fair to you, we will compare."
5. Priya [09:30]: "We would like to start next week, if the order form is signed."

## External version (to send to Priya)
Subject: Notes from today's pilot kickoff
Decisions: the pilot is 600 USD flat for three months, starts on Postgres, with a Thursday weekly check-in.
Actions on our side: send the order form on 2 February; run your anonymised schema through the lock estimator and share the result; send a short architecture note on where the shadow copy runs; resend your December invoice today; set up the Thursday slot.
Actions on your side: sign the order form so we can start next week; share the anonymised schema.
Open: we will confirm a date for the estimate and the architecture note.
