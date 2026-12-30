# Example run: Clip Cuts

A recorded run of `/launch-clip-cuts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We have the script for the 3 minute Lattice 1.0 launch video. Nobody has recorded it yet. Give the editor a cut list of short clips for X, LinkedIn and YouTube Shorts so we can post one clip at a time across launch week (launch is Wednesday 2027-03-10).

## The result

# Clip cuts: Lattice 1.0 launch video

Date: 2026-12-29 (sample run). Lattice is a FICTIONAL product; the cuts are based on sample data (`demo-script-beats.md`). No master recording exists, so every timecode is ESTIMATED from the script's planned durations and must be re-marked on the real recording. Command names are read by the editor from the recording; none are invented here.

## Platform specs (pages opened 2026-12-29)
| Platform | Value read | Page |
|---|---|---|
| X | Post video up to 20 minutes and 512 MB on a default account; aspect ratio must be between 1:3 and 3:1; a post holds 1 video; SRT subtitle files up to 1 MB are supported by the media API (whether the app UI offers the same upload is not verified); 140 s and 10 min limits apply to DM video only | https://docs.x.com/x-api/media/introduction.md and https://docs.x.com/x-api/media/quickstart/best-practices.md |
| YouTube Shorts | Upload file up to 3 minutes, square or vertical aspect ratio; maximum upload resolution 1080p | https://support.google.com/youtube/answer/12779649 and https://support.google.com/youtube/answer/10059070 |
| LinkedIn video limits (length, ratio, caption upload) | not verified: LinkedIn's post help page I opened (https://www.linkedin.com/help/linkedin/answer/a528176) states only the 3,000 character post limit; no video limits | not verified |
| Instagram Reels | not verified: https://help.instagram.com/1038071743007909 loaded without readable body text. Reels are not in this plan | not verified |

Consequence: all clips are 10 to 30 seconds, far below every limit that was read. Shorts need 9:16 or 1:1 reframes; X and LinkedIn use 16:9 (LinkedIn ratio support not verified, so a 1:1 fallback is listed).

## Moment inventory (estimated timecodes of the 3:00 master)
| Beat | Est. time | Moment that stands alone |
|---|---|---|
| 1 | 0:00-0:15 | Pain: a reviewer asks "will this lock?" on a pull request |
| 2 | 0:15-0:35 | The plan output lists each migration step |
| 3 | 0:35-1:00 | Shadow run executes the migration in a copy |
| 4 | 1:00-1:25 | Lock risk and estimated duration shown per step |
| 5 | 1:25-1:55 | Failure caught: a check fails in the shadow copy, run stops |
| 6 | 1:55-2:15 | Fix the migration, rerun, checks pass |
| 7 | 2:15-2:40 | Apply, then automatic rollback when a check fails |
| 8 | 2:40-2:50 | Scope: PostgreSQL and MySQL, SQLite in beta |
| 9 | 2:50-3:00 | Call to action: open source, Apache-2.0, try the shadow run |

## Clip table (all timecodes estimated)
Naming: `lattice-launch-clipNN-slug-RATIO.mp4`. Primary master export 16x9 for X and LinkedIn; a 9x16 reframe of clips 01, 03, 05, 07 for Shorts.

| # | Name | In | Out | Len | Ratio | Hook text (first 2 s) | Burned-in captions (summary) | On-screen overlays | End card | Single message |
|---|---|---|---|---|---|---|---|---|---|---|
| 01 | lattice-launch-clip01-lockquestion-16x9.mp4 | 0:00 | 0:15 | 15 s | 16:9 | "Will this migration lock the table?" | "Every migration review ends with the same question: will this lock the table?" | highlight the reviewer comment | "Lattice 1.0 shadow run" | The review question nobody can answer from SQL alone |
| 02 | lattice-launch-clip02-plan-16x9.mp4 | 0:15 | 0:35 | 20 s | 16:9 | "Step 1: plan, before you run anything" | "Lattice plans the migration first and prints every step." | zoom on the step list | "Plan first" | The migration is planned and visible step by step |
| 03 | lattice-launch-clip03-shadowrun-16x9.mp4 (and 9x16) | 0:35 | 1:00 | 25 s | 16:9 and 9:16 | "New in 1.0: run it in a copy first" | "New in 1.0: shadow run. The migration executes in a copy, not in production." | label "copy of the database" on the progress bar | "Shadow run, Lattice 1.0" | What shadow run is |
| 04 | lattice-launch-clip04-lockrisk-16x9.mp4 | 1:00 | 1:25 | 25 s | 16:9 | "Lock risk and duration, before apply" | "You see lock risk and estimated duration before anything is applied." | circle the lock risk and duration fields | "See it before you apply" | The output you get: lock risk and estimated duration |
| 05 | lattice-launch-clip05-failcaught-16x9.mp4 (and 9x16) | 1:25 | 1:55 | 30 s | 16:9 and 9:16 | "A check fails. Production is untouched." | "Here a check fails in the shadow copy. Nothing touched production." | red flash on the failed check line | "Caught in the copy" | A failure is caught before production |
| 06 | lattice-launch-clip06-fixrerun-16x9.mp4 | 1:55 | 2:15 | 20 s | 16:9 | "Fix it, rerun, green" | "Change the migration, run it again, and the checks pass." | before/after split on the file edit | "Iterate in the copy" | The fix-and-rerun loop |
| 07 | lattice-launch-clip07-rollback-16x9.mp4 (and 9x16) | 2:15 | 2:40 | 25 s | 16:9 and 9:16 | "If a check fails after apply, it rolls back" | "Apply runs the same checks. If one fails, Lattice rolls back automatically." | label "automatic rollback" | "Automatic rollback" | Apply is protected by rollback |
| 08 | lattice-launch-clip08-scope-1x1.mp4 | 2:40 | 2:50 | 10 s | 1:1 (slide) | "What it supports today" | "Lattice supports PostgreSQL and MySQL. SQLite is in beta." | three-line list on the slide | "PostgreSQL, MySQL, SQLite (beta)" | Which databases are supported |
| 09 | lattice-launch-clip09-tryit-16x9.mp4 | 2:50 | 3:00 | 10 s | 16:9 | "Open source. Try the shadow run." | "Lattice is open source under Apache-2.0. Try the shadow run today." | repo and install line, large | link card (tracked URL) | Where to get it |

Each clip works muted (burned-in captions carry the whole voiceover), starts mid-action (clip 08 and 09 start on the slide, no logo intro), and ends on the result or a call to action. No two clips share a message.

## Posting schedule with post text (Pacific time; launch Wed 2027-03-10)
| When (PT) | Clip | Platform | Post text |
|---|---|---|---|
| Wed 08:00 | 03 | X | Media of the 7-post thread (see launch-thread output). "New in Lattice 1.0: shadow run. The migration runs in a copy first." |
| Wed 08:15 | 03 | LinkedIn | "Lattice 1.0 adds shadow run: your migration executes in a copy before apply. Here is 25 seconds of it. [link]" (neutral, no emoji) |
| Wed 12:00 | 05 | X, LinkedIn | "A check fails in the shadow copy, and production never sees it." |
| Wed 15:00 | 04 | LinkedIn | "What a platform team reviews: lock risk and estimated duration, shown before apply." |
| Wed 18:00 | 01 and 03 (9x16) | YouTube Shorts | Titles: "Will this migration lock the table?" and "Lattice 1.0 shadow run". Descriptions with tracked link. |
| Thu 09:00 | 07 | X, LinkedIn | "Automatic rollback if a check fails after apply." |
| Thu 13:00 | 06 | X | "Fix the migration, rerun the shadow run, checks pass." |
| Fri 10:00 | 02 | X, LinkedIn | "Before the shadow run there is a plan: every step printed." |
| Mon 2027-03-15 10:00 | 08 | X | "Lattice supports PostgreSQL and MySQL. SQLite is in beta." |
| Tue 2027-03-16 10:00 | 09 | X, LinkedIn, Shorts | "Open source under Apache-2.0. Try the shadow run: [link]" |
| Evergreen | 03 | Website | Embed clip03 (no autoplay sound) on the launch page and docs landing page, with the SRT as captions. |

Post text is adapted per platform: X short, LinkedIn one neutral sentence plus link, Shorts as a title and description. Links carry `utm_source=x`, `utm_source=linkedin` or `utm_source=youtube`.

## Caption and thumbnail notes
- Caption file: export one SRT per clip from the script text above (timings re-derived from the real recording). X: the media API accepts SRT up to 1 MB (UI upload not verified), so also keep burned-in captions. Shorts: upload the SRT in YouTube Studio if offered (not verified), burned-in captions stay as the fallback.
- Thumbnails (frame, estimated): 01 the reviewer comment; 02 the step list; 03 progress bar with "copy of the database"; 04 lock risk field circled; 05 the red failed check; 06 the green rerun; 07 the rollback label; 08 the support list; 09 repo and install line.

## Quality checklist (run on the real recording)
- [ ] Audio levels even across clips; no music used (no unlicensed music; voiceover only).
- [ ] No credentials, tokens, connection strings, hostnames or personal data visible; blur or re-record, including terminal history and browser tabs.
- [ ] Text inside safe zones (keep captions away from the bottom 15 percent on 9:16; platform UI overlap not verified).
- [ ] Commands readable on a phone: at least 18 pt terminal font, zoom in on the command line.
- [ ] Each clip tested muted.
- [ ] Timecodes replaced with real ones and the "estimated" label removed after review.
