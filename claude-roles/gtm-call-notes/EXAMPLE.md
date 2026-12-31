# Example run: Call Notes

A recorded run of `/gtm-call-notes` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> I just got off the Northwind call. Here is the transcript. Summarize it, tell me what I learned and write the follow-up email.

## The result

# Call notes: Northwind Freight, first discovery call (FICTIONAL call, based on sample data)

Date of notes: 2026-12-29. Call date: not given in the input. Length 28 minutes. Stage: first discovery call. Source: sales-call-transcript.md only.

## Participants
| Person | Role | What they said or cared about |
|---|---|---|
| Maya Ortiz | Founder, Lattice | Led discovery, offered a shadow run and a paid pilot |
| Dev Rao | Head of Platform, Northwind Freight (company has 140 engineers per the call header) | Recommends tooling; cares about an incident-free quarter and an imminent platform freeze threat |
| Sam Lee | Backend lead, joined at minute 12 | Gave migration volume and how risky ones are reviewed |
| CTO, VP of Engineering, security reviewer | Not on the call; names unknown | Mentioned as threat source, signer over 10k a year, and reviewer of production database tooling |

## Pains (quotes)
| Quote | Speaker | Quantified? |
|---|---|---|
| "An index build on the orders table held a lock for eleven minutes. Checkout was degraded." | Dev Rao | Partly: 11 minutes, six weeks ago; no revenue figure |
| "Four engineers and me. Honestly the worst part is that the reviewer could not see the lock risk from the SQL." | Dev Rao | Partly: 5 people, "most of the night" lost |
| "We have about 30 migrations a month. Maybe two or three are scary. We review those by gut feel." | Sam Lee | Yes: about 30 a month, 2 to 3 risky |
| "We added a checklist. People skip it." | Dev Rao | No |
| "Our CTO has told me one more checkout incident and I own a platform freeze." | Dev Rao (paraphrase of the CTO) | No, but high stakes |
| "We looked at Atlas briefly but the team did not want another schema language." | Dev Rao | No |

Founder statements that were claims without proof: none found. Maya made offers (shadow run on a copy of their schema, a three month 600 dollar flat paid pilot), not product claims.

## Qualification
| Item | Status | Evidence |
|---|---|---|
| Problem | Met | Eleven minute lock on the orders table; "Checkout was degraded"; review by "gut feel" |
| Owner | Met | Dev: "I recommend"; the VP of Engineering is not yet identified or met |
| Budget | Partly | "the VP of Engineering signs anything over 10k a year. Under that I can approve on the team card." Pilot: "600 is nothing, I can approve that." Budget for a full deployment: not discussed |
| Timeline | Partly | Trigger exists (CTO warning, "one more checkout incident"), but "we are mid-quarter, so I cannot promise anything before the 15th" |
| Fit | Partly | Current tool is Flyway scripts; database engine and version not discussed; "we cannot give you production data"; security must review anything touching the production database |
| Competition | Partly | Flyway today, a checklist that is skipped, Atlas looked at briefly and set aside because of "another schema language"; no other vendor named |

## Objections
| Objection | How handled | Status |
|---|---|---|
| "we cannot give you production data" | Not addressed in the call; Maya moved to the pilot outline | Unresolved |
| "I cannot promise anything before the 15th" (mid-quarter) | Not addressed | Unresolved |
| Security must review anything that touches the production database; needs "a one page security note" | Dev asked for the note on Friday for the Thursday agenda | Open until the note is sent and reviewed |
| "did not want another schema language" (about Atlas) | Not discussed further | Open (preference to keep in mind) |

## Commitments
| Owner | Action | Date |
|---|---|---|
| Maya | Send the pilot outline (three months, 600 dollars flat) | "today" per the call (call date not given); proposed: same day as the call |
| Maya | Send the one page security note | Friday (stated by Dev; calendar date not in the input) |
| Dev | Put the security note on the Thursday agenda | The Thursday after the note is sent (stated as "the Thursday agenda"; calendar date not in the input) |
| Maya and Dev | Run shadow run on a copy of their schema (no production data) | Proposed, not agreed: a date after the 15th, to be set once security has reviewed |

Not a commitment: Dev said he can approve the 600 dollar pilot himself. No date was given, so it is not listed above.

## Facts to verify
- Database engine and version: unknown (not stated).
- Names of the CTO, VP of Engineering and security reviewer: unknown.
- Which month "the 15th" refers to: unknown.
- Orders table size, incident date and cost to the business: not stated (only "six weeks ago", "eleven minutes").
- Whether the Tuesday and Thursday deploy windows will fit a shadow run: not discussed.
- Whether 10k a year is per year of the whole contract or per vendor: not stated.

## Deal read
- What is true: a recent incident with a named cost in time (eleven minutes of lock, most of a night, five people); Dev owns the problem and can approve the 600 dollar pilot himself.
- What is risky: security review gates anything touching production; no production data allowed; nothing before the 15th; the VP of Engineering who signs a larger deal has not been met; the CTO's freeze threat creates urgency but also scrutiny.
- Recommended next step: send the pilot outline and the security note on time (Friday), and ask in the follow-up for a shadow run date after the 15th plus a short intro to the VP of Engineering.
- Probability: medium. Reason: clear pain and a low-friction pilot Dev can approve, offset by the security gate and timing.

## Follow-up email (about 125 words)
> Subject: Northwind pilot outline and security note
>
> Hi Dev, thanks for the time. You said the reviewer "could not see the lock risk from the SQL", and that success in 90 days is "every risky migration gets a lock report before it merges" with "no lock incident for a quarter".
>
> Next steps as I understood them:
> 1. I send the three month, 600 dollar flat pilot outline today (attached).
> 2. I send the one page security note on Friday, so you can put it on Thursday's agenda.
> 3. We set a shadow run on a copy of your schema, no production data, after the 15th. Proposed: you pick a date once security has reviewed.
>
> Could you also tell me who in security should receive the note? Maya

## Coaching notes
1. Missed question: never asked which database engine and version run in production, or who in security reviews and how long it takes; both gate the pilot.
2. Talking too long: no long monologue in this transcript; Maya's turns are short. The weak moment was moving to the pilot offer right after "we cannot give you production data", leaving that concern unanswered.
3. Product insight: the pain is that "the reviewer could not see the lock risk from the SQL" and the team "did not want another schema language". Position Lattice as a lock report on existing Flyway migrations, not a new way to write schema (the fit with Flyway itself is unverified here).
