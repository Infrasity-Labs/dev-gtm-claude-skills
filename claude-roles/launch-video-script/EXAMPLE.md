# Example run: Video Script

A recorded run of `/launch-video-script` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We launch Lattice 1.0 in six weeks and the headline feature is "shadow run". Product Hunt wants a video and I want it on the site and on X too. Can you script the launch video? I have no demo story yet, just the product brief. Founder will do the voiceover over a screen recording. We have no music license.

## The result

# Launch video script: Lattice 1.0 shadow run (draft 2026-12-29)

Based on sample data: Lattice is a FICTIONAL product (product-brief.md). The CLI cannot be run, so every command name below is marked UNCONFIRMED and every terminal output is marked ILLUSTRATIVE until recorded from the real tool. No performance numbers are used anywhere.

## Message and action

- Message (one sentence): Lattice 1.0 shadow run shows you the lock risk and duration of a migration on a copy before it touches production.
- Action at the end: install Lattice and run your first shadow run (one URL on the end card).
- Shot check: all 8 shots serve the message. Cut candidates marked and removed: a company intro, a logo sting, and a PostgreSQL vs MySQL tour (none serve the message).

## Shot table (90 second master)

Parts and budgets: Hook 0:00-0:10, Demo 0:10-1:05, Proof 1:05-1:20, Call to action 1:20-1:30 (total 90 seconds). The product is on screen in every row, so the longest gap between visible product moments is 0 seconds (limit 12).

| # | Part | Time | Visual (exact) | Voiceover (words / max at 2.5 per s) | On-screen text (words) | Caption line |
|---|---|---|---|---|---|---|
| 1 | Hook | 0:00-0:04 (4s) | Full-frame terminal, 1080p, dark theme. Finished output already on screen: a table headed `shadow run result` with one red row `lock risk: HIGH`. Slow zoom to the red row. (Output is ILLUSTRATIVE until recorded from the real tool.) | "Your migration passed review. Will it lock production?" (8 / 10) | "Know the lock before prod." (5) | "Will it lock production?" |
| 2 | Hook | 0:04-0:10 (6s) | Cut to a clean terminal. Type the command `lattice shadow-run 0042_add_index.sql` and press Enter. Command name UNCONFIRMED, replace with the real one from `lattice --help`. | "Lattice one point oh adds shadow run. It rehearses your migration on a copy." (14 / 15) | "Lattice 1.0: shadow run" (4) | "Shadow run rehearses first." |
| 3 | Demo | 0:10-0:22 (12s) | Same terminal, 2x zoom on the left half. Show the plan step output scrolling: statements listed, then a line with the copy being created. Highlight the statement list with a thin box. | "First, Lattice plans the migration and lists every statement it will run. Then it builds a shadow copy of your database, so nothing touches production." (25 / 30) | "Plan. Then copy." (3) | "Plan, then a shadow copy." |
| 4 | Demo | 0:22-0:36 (14s) | Zoom on the result block. Animate a box around `lock risk` for 3 seconds, then around `estimated duration` for 3 seconds. Values are ILLUSTRATIVE until recorded. | "The shadow run replays the migration there and reports two things you usually guess: the lock risk, and how long it will take." (23 / 35) | "Lock risk. Duration." (3) | "It reports lock risk and duration." |
| 5 | Demo | 0:36-0:50 (14s) | Edit the migration file in a split pane: change the index statement so the risk line turns from red to green. Re-run the same command. Show the second result block. | "So you fix the statement and run the same command again. This time the risk is lower, and you see it before anyone merges." (24 / 35) | "Fix it. Run it again." (5) | "Fix, re-run, see the risk drop." |
| 6 | Demo | 0:50-1:05 (15s) | Back to full terminal. Run the apply command (UNCONFIRMED name) on the same migration. Show checks passing, then a short second clip where a check fails and the output says it rolled back automatically (ILLUSTRATIVE). | "Happy with it? Apply it. If any check fails along the way, Lattice rolls the migration back automatically, so you are never left half migrated." (25 / 37) | "Failed check? Auto rollback." (4) | "A failed check rolls back." |
| 7 | Proof | 1:05-1:20 (15s) | Cut to the recorded real output of a real run on a sample database, full width, unedited, with the command visible above it. Caption this clip `Recorded run, sample database`. No numbers added. | "This one is a real run on a sample database. The plan, the risk and the outcome are all right there in your terminal, ready to copy." (27 / 37) | "Real run. Sample database." (4) | "Recorded run on a sample database." |
| 8 | CTA | 1:20-1:30 (10s) | Terminal shows the install command (UNCONFIRMED, take it from the docs) then end card with one URL: the docs quickstart (fictional placeholder `lattice-sample.example`). | "Lattice one point oh is open source. Install it, point it at a copy of your schema, and run your first shadow run today." (24 / 25) | "Try it: lattice-sample.example" (3) | "Open source. Try shadow run." |

Voiceover word counts: every row is at or under 2.5 words per second (checked per row in the table: spoken words / maximum for that row). Rows 4 to 7 are well under the cap on purpose, to leave room for the on-screen action.

## Production notes

- Terminal: dark theme, high-contrast, font size 24 pt minimum, window 1920x1080 recorded at 1080p, 16:9. Check one frame on a phone: the command must be readable without zoom.
- Reset script: one script `reset-demo.sh` (to write) that recreates a small sample database with a clean schema and the file `0042_add_index.sql`, so every take starts identical. Not written or run here.
- Recorder: any screen recorder that captures at 1080p and 30 fps and exports MP4. Not chosen here; the team picks one it already has.
- Audio: founder voiceover recorded separately in a quiet room, no music (no license assumed). Captions burned in as large text plus an uploaded caption file.
- Rule: every command shown must be a real command that runs. Here rows 2, 6 and 8 are UNCONFIRMED: before recording, copy the exact command from `lattice --help` or the docs and delete the UNCONFIRMED marker. Rows 1, 4 and 6 show ILLUSTRATIVE output: replace them with output from the real run. Not run in this sample run.

## Cut-down plan

All cut-downs reuse rows of the master; voiceover is shortened as shown (words at or under 2.5 per second).

| Version | Rows kept | Time per row | Cut voiceover (words) |
|---|---|---|---|
| 30 second 16:9 (X, site) | 1, 2, 4, 5, 8 | 0:00-0:04, 0:04-0:09, 0:09-0:19, 0:19-0:25, 0:25-0:30 | Row 1 "Your migration passed review. Will it lock production?" (8). Row 2 "Lattice one point oh adds shadow run. It rehearses first." (10 in 5s, max 12). Row 4 "It reports two things you usually guess: lock risk, and duration." (11 in 10s). Row 5 "Fix the statement, run again, and watch the risk drop." (10 in 6s, max 15). Row 8 "Open source. Run your first shadow run today." (8 in 5s) |
| 15 second 16:9 (social ad slot) | 1, 4, 8 | 0:00-0:04, 0:04-0:11, 0:11-0:15 | Row 1 same (8). Row 4 "Lattice shadow run reports lock risk and duration first." (9 in 7s, max 17). Row 8 "Open source. Try it today." (5 in 4s) |
| 30 second 9:16 vertical (shorts, LinkedIn mobile) | Same rows as the 30 second cut | Same | Crop to the terminal region, raise font to 32 pt, keep on-screen text within the safe area, burn captions at the center-lower third |
| 1:1 square 15 second | Same rows as the 15 second cut | Same | Crop to the active terminal area, captions below |

Rows dropped from every cut-down: 3, 6, 7 (plan detail, rollback, recorded proof). Note the proof row only exists in the master, so use the master on Product Hunt.

## Thumbnail and title

- Thumbnail frame: row 1 at 0:03, the red `lock risk: HIGH` line with the text "Know the lock before prod." Export 16:9 at 3840x2160 (YouTube recommendation, see sources), under the 50 MB limit and as JPG or PNG. The first frame must stand alone, since it is also the autoplay poster.
- Title (56 characters): `Lattice 1.0: see the lock risk before you run a migration`
- Description first line: `Lattice 1.0 adds shadow run: rehearse a migration on a copy, see lock risk and duration, then apply.` (fictional product, replace links when the site exists).

## Platform limits with URLs

| Platform | Limit read on a page I opened | URL |
|---|---|---|
| YouTube | Default upload length up to 15 minutes; thumbnails: 3840x2160 recommended, 16:9 for videos, JPG or PNG, up to 50 MB on desktop | https://support.google.com/youtube/answer/71673 and https://support.google.com/youtube/answer/72431 |
| X | Default (non Premium) account: video up to 20 minutes and 512 MB via the media upload API; subtitles as SRT up to 1 MB | https://docs.x.com/x-api/media/introduction (opened via https://docs.x.com/.well-known/search?q=video+max+duration+file+size+media+upload) |
| Product Hunt | The launch media box takes video "by link" and calls it optional but recommended; the page states no maximum length. Max length: not verified | https://help.producthunt.com/en/articles/17834537-4-build-your-product-page |
| LinkedIn | Video length limit: not verified (no page opened that states it) | not verified |

The 90 second master is far below every limit that was verified. Re-check the Product Hunt and LinkedIn limits on the day of upload.

## Full caption text

The caption file text (one cue per row, spoken words only; upload as an SRT with the timecodes below):

0:00-0:04 Your migration passed review. Will it lock production?
0:04-0:10 Lattice one point oh adds shadow run. It rehearses your migration on a copy.
0:10-0:22 First, Lattice plans the migration and lists every statement it will run. Then it builds a shadow copy of your database, so nothing touches production.
0:22-0:36 The shadow run replays the migration there and reports two things you usually guess: the lock risk, and how long it will take.
0:36-0:50 So you fix the statement and run the same command again. This time the risk is lower, and you see it before anyone merges.
0:50-1:05 Happy with it? Apply it. If any check fails along the way, Lattice rolls the migration back automatically, so you are never left half migrated.
1:05-1:20 This one is a real run on a sample database. The plan, the risk and the outcome are all right there in your terminal, ready to copy.
1:20-1:30 Lattice one point oh is open source. Install it, point it at a copy of your schema, and run your first shadow run today.

Burned-in on-screen text is separate and is listed in the shot table. The master has no audio-only information: every key statement also appears as on-screen text of 7 words or fewer.
