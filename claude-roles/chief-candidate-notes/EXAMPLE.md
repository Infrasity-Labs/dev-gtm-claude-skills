# Example run: Candidate Notes

A recorded run of `/chief-candidate-notes` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write up Alex and Jordan for the staff engineer debrief and compare them. Tell me what to do next.

## The result

# Candidate notes: Staff Engineer, Alex Reyes and Jordan Pike, 2027-02-01

Source: FICTIONAL interview-notes.md and the scorecard. No system was opened. Scores use the scorecard anchors (1 to 4). "Said" means a claim by the candidate; "did" means something an interviewer saw.
Excluded on purpose: the founder's line about feeling Alex is a "culture fit" (gut feel, no behaviour cited) and one personal remark in the notes that is not job related. Please remove that remark from the stored notes.

## Records
| Candidate | Stage | Interviewers and dates |
|---|---|---|
| Alex Reyes | final round complete | Founder 2027-01-18 (screen), Dana 2027-01-20 (deep dive), Raj 2027-01-21 (docs and team), take-home (reviewer not named) |
| Jordan Pike | final round complete | Founder 2027-01-19, Dana 2027-01-22, Raj 2027-01-22, take-home (reviewer not named) |

## Evidence and scores: Alex
| Competency | Said | Did | Score | Interviewer |
|---|---|---|---|---|
| C1 Migration and locking depth | led a Postgres 11 to 14 upgrade with zero downtime (Founder) | whiteboard lock-aware backfill plan, caught the index-build risk unprompted; missed that a long-running transaction blocks the ALTER and needed a hint; one factual error about lock modes in the take-home | 2 | Dana, take-home notes |
| C2 Go code quality | none | working Go in the exercise, no tests | 2 | Dana only |
| C3 Trade-off communication | none | none beyond "clear communicator" (an impression, not behaviour) | not assessed; Dana should test | Founder |
| C4 Ownership | wants more ownership and less process (Founder) | offered two concrete quickstart fixes unprompted | 3 | Raj |
| C5 Written communication | none | strong take-home write-up | 3 | take-home notes |
| C6 Raising others | "I do not enjoy writing docs, but I will if it unblocks users" | offered two fixes | 3 | Raj only |

Average of assessed (2+2+3+3+3)/5 = 2.6.

## Evidence and scores: Jordan
| Competency | Said | Did | Score | Interviewer |
|---|---|---|---|---|
| C1 | 6 years in database tooling, maintained an open source migration library (Founder) | found a real bug in the lock estimator retry path; take-home concise and correct | 3 | Dana, take-home notes |
| C2 | none | "good tests" in the exercise | 3 | Dana |
| C3 | none | "struggled to explain trade-offs at a high level, answers were short" | 2 | Dana; Founder noted "quiet at first" |
| C4 | "I want a small team where my commits matter." (Raj) | none seen; take-home had no discussion of customer impact | not assessed; Founder should test | none |
| C5 | none | wrote a clear README section live; take-home concise | 3 | Raj, take-home notes |
| C6 | none | asked for feedback twice (receiving, not giving) | not assessed; Dana or Raj should test | none |

Average of assessed (3+3+2+3)/4 = 2.75.

## Concerns as testable questions
- Alex: can they explain how a long-running transaction affects an ALTER and revise the backfill plan?
- Alex: can they add tests to their own exercise code in 30 minutes?
- Alex: how would they explain a lock trade-off to a non-engineer (C3 is untested)?
- Jordan: can they explain the estimate accuracy against shadow run time trade-off to a non-engineer?
- Jordan: what is a project they owned from problem to release, and what was their own contribution?

## Conflicts between interviewers
- Alex C1: the Founder records a claimed zero-downtime upgrade; Dana saw a miss on long-running transactions and a factual error on lock modes in the take-home. These are a said versus did gap rather than two scores.
- No other conflicting scores.

## Comparison
| Competency | Alex | Jordan |
|---|---|---|
| C1 | 2 | 3 |
| C2 | 2 (one interviewer) | 3 |
| C3 | not assessed | 2 |
| C4 | 3 | not assessed |
| C5 | 3 | 3 |
| C6 | 3 (one interviewer) | not assessed |
| Average | 2.6 | 2.75 |

Not ranked on likeability. Jordan is stronger on the technical must-haves, Alex on ownership and writing.

## Recommendation (scorecard rule applied literally)
- Alex: average 2.6 is below 3.0, so the rule does not allow a hire on this evidence. C2 and C6 rest on one interviewer. Next step: one more interview, 60 minutes with Dana on long-running transactions plus adding tests to the exercise code, and a short trade-off discussion. Note Alex mentioned a competing offer deadline of "mid-February", so schedule within the week.
- Jordan: average 2.75 is below 3.0 and must-have C4 is not assessed, so no hire on this evidence. Next step: one more interview, 45 minutes with the Founder on a past ownership story and a trade-off explanation.

## Candidate message (draft, same facts as above; send only after the founder decides)
Hi [Alex or Jordan], thank you for your time through the interview rounds. We would like one more conversation, about [45 or 60] minutes, focused on [the named topic above]. We have not made a final decision yet. Could you share a few times that suit you in the next week? Thank you, [Founder]
