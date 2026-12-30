# Example run: Agenda Writer

A recorded run of `/chief-agenda-writer` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write an agenda for Wednesday's roadmap sync. Do we even need this meeting?

## The result

# Agenda: roadmap sync, Wednesday 2027-02-03

Built from FICTIONAL sample files. Pre-reads are the user's own files; I did not invent documents. No calendar or account was opened. Meeting type: decision (inferred).

## Goal
Decide the 1.0 release date and name one owner and one finish date for each remaining 1.0 blocker.

## Async verdict
Partly async. The SQLite beta question (Dana asked for an answer "today", inbox id 7) is a single yes or no and should be answered in writing before Wednesday, so it is not an agenda item. The release date needs a live conversation because it depends on three people's estimates, but a 45 minute slot is enough. Recommendation: shorten from 60 to 45 minutes. The timings below use the 45 minute length: 40 minutes of topics plus 5 minutes of buffer.

## Agenda table (45 minute slot)
| # | Topic | Type | Owner | Minutes |
|---|---|---|---|---|
| 1 | Release date: given diff view in review and one failing MySQL lock estimator test, which date can we commit to? | decide | Founder | 15 |
| 2 | Blockers: assign owner and date to (a) diff view review, (b) failing MySQL test, (c) quickstart from 17 to 10 minutes | decide | Dana | 15 |
| 3 | Examples repo: the MySQL example is stuck, who helps and when? | discuss | Raj | 7 |
| 4 | Read decisions and actions aloud | inform | Founder | 3 |

Total 40 minutes plus 5 buffer = 45. Decisions come first in the first two thirds.

## Pre-reads (the user's own files)
- okrs.csv: Ship Lattice 1.0 at 0.6 of 1, quickstart at 17 against 10 (last updated 2027-01-29 and 01-30).
- standup-notes.md: this week's status and the MySQL block.
- Each attendee comes with a stated position on the release date.

## Attendees
| Person | Role in this meeting |
|---|---|
| Founder | needed for decision |
| Dana | needed for decision |
| Raj | needed for decision (topics 2 and 3) |
| Three other invitees | names not provided; calendar shows 6 attendees. Ask the user who they are. Marked informed only until confirmed, and removable if they do not own a 1.0 blocker |

## Invite text (84 words)
Subject: Roadmap sync, Wed 3 Feb, 13:00 to 13:45. Goal: decide the 1.0 release date and who owns each remaining 1.0 blocker. Please read okrs.csv and this week's standup notes first. Come with a proposed date and your own risk. The SQLite beta question is being settled in writing before the meeting, so we will not spend time on it. We end by reading decisions and actions aloud. If you are not listed as needed, you are welcome to skip and read the notes.

## Closing ritual
In the last 3 minutes the founder reads every decision aloud, then each action with one owner and one date. Dana or Raj types it into the notes; the founder confirms before anyone leaves.
