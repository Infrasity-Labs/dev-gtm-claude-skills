# Example run: Role Scorecard

A recorded run of `/chief-role-scorecard` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Define the staff engineer role before we hire. What are we really hiring for?

## The result

# Role scorecard: Staff engineer, 2027-02-01

Based on the FICTIONAL product brief and okrs.csv plus the user's statement of what breaks. No account was opened. Salary and equity are not provided and not invented.

## Mission
Own the technical correctness of migration safety at Lattice, so that 1.0 ships on time and design partners trust the lock estimates. Problem solved in 12 months: today the lock estimator has a single owner (Dana) and one failing MySQL test; the team has 3 people.

## Outcomes at 12 months (targets are proposals for the founder to confirm)
| # | Outcome | Measure | 90-day milestone |
|---|---|---|---|
| 1 | Lattice 1.0 stable in the field | no unresolved critical estimator bug older than 14 days; 1.0 released | 1.0 released and the MySQL test suite passes |
| 2 | Estimator accuracy is known and published | accuracy reported against at least 5 design partner schemas (sample: 11 partners exist) | accuracy method written and run on 3 schemas |
| 3 | Time to first successful run holds under 10 minutes | key result in okrs.csv at 10 or below | engineering side of the quickstart fixed (17 to 12) |
| 4 | A second person can release and debug the estimator | two people have shipped a release | one release shipped with the new hire as release owner |
| 5 | SQLite beta has a go or no-go decision | written decision with criteria | criteria drafted |

## Competencies (1 to 4)
| # | Competency | Definition | 1 | 2 | 3 | 4 | Signal |
|---|---|---|---|---|---|---|---|
| C1 | Migration and locking depth | knows how DDL, locks and long transactions interact | cannot explain lock modes | explains basics, misses interactions | spots long-transaction and index-build risks unprompted | designs a lock-aware plan and explains trade-offs | whiteboard backfill plan |
| C2 | Go code quality | clear, tested Go | no tests, hard to read | working code, thin tests | tested, readable, handles errors | also improves interfaces and test strategy | exercise code |
| C3 | Trade-off communication | explains choices to varied audiences | cannot explain | explains to engineers only | adapts explanation to the listener | gets a non-expert to agree a decision | design discussion |
| C4 | Ownership in a small team | finishes work and unblocks others | waits for direction | finishes assigned work | finds and closes gaps unprompted | drives a cross-team outcome | past examples with outcomes |
| C5 | Written communication | clear, correct writing | confusing | readable with errors | clear and correct | teaches through writing | exercise write-up |
| C6 | Raising others | review, docs, mentoring | none | answers when asked | offers help and reviews | lifts a teammate's work measurably | docs and team session |

## Must-haves (4)
C1, C2, C4, C5. A candidate who lacks one is out.
Nice-to-haves: C6; prior open source maintenance; MySQL production experience.

## Red flags (observable in interviews)
- Dismisses a failing test as "flaky" without investigating.
- Cannot name a time they were wrong and what changed.
- Gives only team outcomes, never their own contribution.
- Writes code in the exercise without any test or error handling.

## Interview map (stages proposed)
| Stage | Length | Interviewer | Competencies |
|---|---|---|---|
| S1 screen | 30 min | Founder | C3, C4 |
| S2 technical deep dive | 90 min | Dana | C1, C2, C3, C6 |
| S3 docs and team | 45 min | Raj | C4, C5, C6 |
| S4 take-home (3 hours) reviewed and debriefed | review | Founder and Dana | C1, C2, C5 |

Coverage: C1 Dana and Founder (S2, S4); C2 Dana and Founder (S2, S4); C3 Founder and Dana (S1, S2); C4 Founder and Raj (S1, S3); C5 Raj and Founder (S3, S4); C6 Dana and Raj (S2, S3). No interviewer covers all six.

## Decision rule
Hire if the average across assessed competencies is at least 3.0 (a proposal), no must-have is below 2, and no must-have is "not assessed". On a split vote the founder decides after hearing Dana's written evidence.

## Assumptions
Budget band and location policy were not provided. Stages are proposed. Outcome targets are proposals, not sample facts.
