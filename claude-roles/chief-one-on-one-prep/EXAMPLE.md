# Example run: One-on-One Prep

A recorded run of `/chief-one-on-one-prep` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Prep my one-on-one with Dana on Wednesday. I want to apologise for the credentials delay, settle the 1.0 scope, and find out what happened to her lock estimator design note.

## The result

# One-on-one prep: Dana, Wednesday 2027-02-03, 10:00 to 10:45

Sources: FICTIONAL one-on-one-notes.md, standup-notes.md, calendar.csv and inbox id 7. No other system was opened. The standup file has no dates, so I cannot place it exactly against the 27 January session.

## Snapshot (recent work from the standup file)
- Shipped: nothing merged yet. Credentials arrived (Wed standup).
- In progress: shadow run diff view, in review Wed, "review comments" Thu; CLI flags (Tue, while blocked).
- Stuck: MySQL lock estimator, "failing on one test" (Thu).
- Earlier stuck item: test database credentials, reported "blocked" Mon and "still waiting" Tue.
- Open request: a scope decision on SQLite beta (inbox id 7: "Need your call today so I can plan the sprint").

## Open threads from the last session (2027-01-27) and the one before
| Thread | Owner | Due | Status | Evidence |
|---|---|---|---|---|
| Test database credentials | Founder | 2027-01-20 | done, late | standup: "credentials arrived"; the notes on 01-27 say it was still outstanding, so it arrived after the due date; exact date unknown |
| Short design note for the lock estimator | Dana | 2027-02-03 | open or unknown | no mention in the standup file; due the day of the meeting |
| Clear 1.0 scope decision | Founder | "after the Northwind call" | open | inbox id 7 shows Dana still asking on 02-01; a scope sync is on the calendar Mon 02-01 15:00, outcome unknown to me |
| Protect one hour a week for Dana to mentor Raj on Go test setup | Founder | none | unknown | no evidence either way |
| Scope clearer by end of January | Founder | 2027-01-31 | open | same as scope decision above |

## One thing to recognise
Dana kept working while blocked: on Tuesday the standup says "working on CLI flags meanwhile", and the diff view reached review on the same day the credentials arrived (Wed). Effect: the delay did not stop all progress.

## Feedback draft (situation, behaviour, impact)
- Situation: Raj reported on Thursday that he asked Dana about the MySQL example and had "no reply yet".
- Behaviour (as reported by Raj, not observed by me): a question to Dana sat unanswered for at least a day.
- Impact: Raj stayed stuck on the MySQL example, with 3 of 8 examples fixed.
- The founder's view (opinion): Dana is carrying the diff view and the failing MySQL test, so slow replies may be a load problem rather than a habit. Frame it as a request to agree how quick questions are handled, and do not present it as a performance concern.
Own up first: the credentials were at least a week late (due 01-20, still outstanding on 01-27), and that was the founder's miss.

## Questions (five, on three themes; workload skipped because Dana said "workload is okay" on 01-27)
Blockers and help:
1. What is stopping the failing MySQL lock estimator test, and what do you need from me this week?
2. How do you want Raj's questions to reach you so they do not stall?
Growth:
3. You wanted to mentor Raj on Go test setup. Is that still the plan, and what would make it work?
4. After 1.0, what kind of work do you most want, given you enjoy the diff view?
Team:
5. How is it working with the team and me right now, especially after the credentials delay?

## Agenda in order (45 minutes)
1. Dana's topics, 15 minutes (none were sent; ask first).
2. Questions 1 to 5, 15 minutes.
3. Founder's topics, 10 minutes: apology, scope decision, lock estimator design note.
4. Record decisions and actions, 5 minutes.
Dana should speak most of the time; aim for about 30 of 45 minutes.

## Record template
Date: 2027-02-03. Decisions: ______.
Actions: | action | owner | date |.
Private notes (store carefully, not in a shared doc): ______.
