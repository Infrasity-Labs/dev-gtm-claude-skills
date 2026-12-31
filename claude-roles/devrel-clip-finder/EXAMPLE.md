# Example run: Clip Finder

A recorded run of `/devrel-clip-finder` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Find the best clips in Dana's lightning talk for X, LinkedIn and Shorts. Avoid anything we have not shipped.

## The result

# Clip finder: "Boring migrations" lightning talk (sample run)

## Source and consent note
Transcript: talk-transcript.md (FICTIONAL, 58 timestamped lines, about 10 minutes, written for this sample run). Lines carry only start times, so each clip end is the start time of the first line after the clip. Consent: the sample has none, so the test **assumes speaker consent for clipping and captions** and the real process must obtain it in writing first (labelled assumption). Content to avoid per the brief: unreleased features (the sampling mode in the talk), customer names and personal data. Channels: X, LinkedIn, YouTube Shorts.

## Segment scoring table
Scale 1 to 3 per criterion; maximum 15; keep at 11 or more. Criteria: standalone sense (SA), concrete value (CV), surprise or opinion (SO), visual interest (VI), clean start and end (CE).
| segment | span | length | SA | CV | SO | VI | CE | total | content | decision |
|---|---|---|---|---|---|---|---|---|---|---|
| S11 | 00:00 to 00:36 | 36 s | 2 | 1 | 1 | 1 | 2 | 7 | intro, little value | drop |
| S1 | 00:36 to 01:40 | 64 s | 3 | 3 | 3 | 1 | 3 | 13 | story plus lesson, surprising 11 minute lock | C1 |
| S2 | 01:40 to 02:28 | 48 s | 3 | 3 | 3 | 1 | 3 | 13 | staging timing lesson | C2 |
| S3 | 02:32 to 03:40 | 68 s | 2 | 3 | 2 | 3 | 2 | 12 | terminal demo of plan output | C3 |
| S4 | 03:40 to 04:21 | 41 s | 3 | 3 | 2 | 1 | 3 | 12 | three questions rule | C4 |
| S5 | 04:27 to 05:14 | 47 s | 2 | 2 | 3 | 1 | 2 | 10 | ORM tool versus checker layer, opinion | drop (score 10) |
| S6 | 05:14 to 05:51 | 37 s | 3 | 1 | 2 | 1 | 2 | 9 | unreleased sampling mode and release hint | drop (score 9, risk) |
| S7 | 05:51 to 06:36 | 45 s | 3 | 1 | 1 | 1 | 2 | 8 | customer name, person name and email | drop (score 8, risk) |
| S8a | 06:36 to 07:06 | 30 s | 2 | 1 | 2 | 1 | 1 | 7 | rollback opinion with a self-correction and an unverifiable claim | drop (score 7) |
| S8 | 07:06 to 07:42 | 36 s | 2 | 3 | 2 | 1 | 3 | 11 | up, down, up again test in CI | C5 |
| S9 | 07:47 to 08:31 | 44 s | 3 | 2 | 2 | 1 | 3 | 11 | small, single-purpose migrations | C6 |
| S10 | 08:31 to 09:03 | 32 s | 3 | 2 | 1 | 1 | 2 | 9 | recap | drop (score 9) |
| S13 | 09:03 to 09:38 | 35 s | 3 | 1 | 1 | 1 | 2 | 8 | outro and offer of talk help | drop (score 8) |

## Clip list (6 clips, all 30 to 90 seconds)
### C1: A valid ALTER can still close your table (00:36 to 01:40, 64 s, segment S1)
- Opening line [00:36]: "A team I know ran an ALTER TABLE on a very large Postgres table. The statement was perfectly valid."
- Closing line [01:30]: "So the table is not slow, it is closed. Your users see timeouts, not slowness."
- Title (40 characters): A valid ALTER can still close your table
- Caption: A team ran a valid ALTER TABLE; it held an exclusive lock for eleven minutes and the API timed out. Dana works with the Lattice team, so we disclose that. Disclosure included.
- Thumbnail frame: 00:36. Cuts in the middle: none (the clip is contiguous).
### C2: Staging lies about migration timing (01:40 to 02:28, 48 s, segment S2)
- Opening line [01:40]: "Second lesson. Staging. Everybody has a staging database. Mine is about five percent of the size of production."
- Closing line [02:15]: "So the question is not, did it pass on staging. The question is, what will it lock and for how long on real data."
- Title (35 characters): Staging lies about migration timing
- Caption: Dana ran a migration on a staging copy (about 5% of production) and felt safe. Production told another story. Dana works with the Lattice team. Disclosure included.
- Thumbnail frame: 01:40. Cuts in the middle: none (the clip is contiguous).
### C3: Plan first, apply second (02:32 to 03:40, 68 s, segment S3)
- Opening line [02:32]: "Here I run the plan command against a copy of the schema. This is the command, and now the output."
- Closing line [03:27]: "Plan first, apply second. It sounds obvious, but most of us apply first and read the log later."
- Title (24 characters): Plan first, apply second
- Caption: A terminal demo of planning a migration: the lock and duration before anything is applied. Dana works with the Lattice team (a Lattice demo). Disclosure included.
- Thumbnail frame: 02:32. Cuts in the middle: none (the clip is contiguous).
### C4: Three questions before you merge a migration (03:40 to 04:21, 41 s, segment S4)
- Opening line [03:40]: "Now the rule. Before I merge a migration I ask three questions."
- Closing line [04:10]: "Write those three questions on a sticky note. Put it on your monitor. Seriously, it works."
- Title (44 characters): Three questions before you merge a migration
- Caption: Three questions Dana asks before merging any migration: what lock, how long on a full-size copy, how to undo. Dana works with the Lattice team. Disclosure included.
- Thumbnail frame: 03:40. Cuts in the middle: none (the clip is contiguous).
### C5: Test the undo in CI, on a throwaway database (07:06 to 07:42, 36 s, segment S8)
- Opening line [07:06]: "So here is a cheap trick. In CI, apply up, apply down, apply up again, on a throwaway database. If that passes, you have tested the undo."
- Closing line [07:32]: "Never run that trick against a database that matters. Throwaway means throwaway."
- Title (44 characters): Test the undo in CI, on a throwaway database
- Caption: A cheap trick: apply up, down, then up again on a throwaway database in CI. Only on a throwaway database. Dana works with the Lattice team. Disclosure included.
- Thumbnail frame: 07:06. Cuts in the middle: none (the clip is contiguous).
### C6: Small migrations are an argument you can finish (07:47 to 08:31, 44 s, segment S9)
- Opening line [07:47]: "The best migration culture I have seen is boring on purpose. Small migrations, merged often, one purpose each."
- Closing line [08:22]: "Because when it goes wrong you want to know which half went wrong."
- Title (47 characters): Small migrations are an argument you can finish
- Caption: Why small, single-purpose migrations make review easier. Dana works with the Lattice team. Disclosure included.
- Thumbnail frame: 07:47. Cuts in the middle: none (the clip is contiguous).

Format notes (all clips): 9:16 vertical for YouTube Shorts and a 1:1 export for X and LinkedIn, burned-in captions, keep the title in the safe area (top 15 percent and bottom 20 percent free), one thumbnail frame per clip as listed. Zoom on the terminal for C3 (the output lines at 02:41 to 03:04). Subtitle term list: Postgres, ALTER TABLE, Lattice, Alembic, ORM, CI, up and down migrations.

## Risk flags
- Unreleased features: S6 (05:14 to 05:51) names a sampling mode "not released yet" and a release hint: dropped and must not appear in any clip. Check C3: it shows planning output of the current tool only.
- Customer names and personal data: S7 (05:51 to 06:36) names a customer, a person and an email address: dropped. No clip contains them.
- Claims that need a source: C1 states that Postgres ALTER TABLE takes the strongest lock and blocks plain SELECT; source: https://www.postgresql.org/docs/current/sql-altertable.html and https://www.postgresql.org/docs/current/explicit-locking.html (opened in this sample run). The 11 minute story in C1 and the 5 percent figure in C2 are the speaker's anecdotes; the speaker must confirm they can be shared. C3 says "most of us apply first and read the log later" (a generalisation, unsourced: keep it as the speaker's opinion or cut the line).
- C5: add an on-screen note "throwaway database only".
- Disclosure: every caption states that Dana works with the Lattice team.

## Publishing schedule (2 weeks) and tracking
| date | clip | channel | question for the post | views | watch time |
|---|---|---|---|---|---|
| 2027-01-12 (Tue) | C1 | X and LinkedIn | What migration have you merged that looked harmless and was not? | not yet tracked | not yet tracked |
| 2027-01-14 (Thu) | C4 | LinkedIn | Which of the three questions do you skip most often? | not yet tracked | not yet tracked |
| 2027-01-18 (Mon) | C2 | X | How far is your staging data from production size? | not yet tracked | not yet tracked |
| 2027-01-19 (Tue) | C3 | YouTube Shorts and X | Would a plan-first step fit your pipeline? | not yet tracked | not yet tracked |
| 2027-01-21 (Thu) | C5 | LinkedIn | Do you test your down migrations in CI? | not yet tracked | not yet tracked |
| 2027-01-22 (Fri) | C6 | X | What is the largest migration you have ever reviewed, in lines? | not yet tracked | not yet tracked |

The views and watch-time columns feed the content reach report; fill them 7 days after each post.
