# Example run: Live Streams

A recorded run of `/creators-live-streams` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We want a sponsored live coding stream for Lattice 1.0 with a programming streamer. Plan a 60 to 90 minute stream: format, run of show, rehearsal, fail-safes, disclosure and the clip plan. Target date: week of 2027-02-09 (Lattice 1.0 launch). Budget 1,500 USD. Our standby engineer is the technical contact on the team (name to be given by the team).

## The result

# Live stream plan: Tsoding (stand-in for a fictional programming streamer), 2026-12-29

Stand-in notice: no fictional creator in the sample files streams, so the real, public streamer "Tsoding" (VODs on the YouTube channel "Tsoding Daily", streams on Twitch) is used as a stand-in. Only public VOD pages were read; he was not contacted and does not sponsor Lattice. Lattice is a FICTIONAL product (sample data); the demo is "not run". Dates below are a test scenario only.

## 1. Stream review (2 past streams)
I could not play video. For each VOD I read the YouTube page (title, length, description, views, and the chat-replay text the page exposes as its "transcript"). I did NOT watch 20 minutes of video; what follows is from page metadata and chat replay. Concurrent viewers: not visible on a VOD page.

| | VOD 1 | VOD 2 |
|---|---|---|
| URL | https://www.youtube.com/watch?v=ZM2YGd1HSwQ | https://www.youtube.com/watch?v=-JeQmz9Xsts |
| Title | Syncing Song Lyrics - Tsoding Stream | Environment Variables as Configuration - Tsoding Stream |
| Date, length | 2026-12-26, 2:28:16 | 2026-12-22, 2:51:04 |
| Views | about 18K (17,665 in the channel feed https://www.youtube.com/feeds/videos.xml?channel_id=UCrqM0Ym_NbK1fqeQG2VIohg) | about 41K (40,856 in the feed) |
| Description | "Streamed Live on Twitch: twitch.tv/tsoding", a support link, a topic line ("Finishing the Lyrics Editor for Sowon2") | Same format; topic "Add TATR_GREP environment variable to Tatr", references the repo |

- Format and segments: recreational programming on his own projects, one topic per stream, mostly C with some other languages. The chat has a bot that answers commands (!today shows the current project and link, !playlist links the music playlist, !when, !weather). He plays a music playlist and credits tracks in chat. The two streams ran 2.5 to 2.9 hours; VOD 2 was without a webcam (chat asked about it).
- Chat style: fast, jokey, many in-jokes and emotes, heavy banter, some profanity, technical questions from readers (vim vs emacs, grep alternatives, printf format bugs), subscriber and raid messages (one raid of 55 viewers in VOD 2). Readers give coding suggestions live and the streamer reacts.
- Sponsor handling: in both pages I found no sponsor read, no sponsor label and no promo link; the only monetisation shown is subscriptions and a donate link ("Since Twitch, YouTube and Patreon don't actually pay Tsoding, here is how you can actually support him": github.com/tsoding/donate, posted by his bot). In VOD 2 a chat user who posted a link to their own product asking for feedback was banned via a !ban command, and chat said "no self promos". So: no sponsor precedent, and the chat is hostile to promo links from viewers. Whether his stance extends to paid partners is not verified; ask him directly. (Based on two VODs only.)
- Not observed: his real concurrent viewer counts, whether he has ever taken sponsors on Twitch, any paid-partnership label.

## 2. Format choice
Pick: the creator solves a task with the product, live (not a team-led Q and A). Reason: his streams are him working through a real task on a codebase while chat comments; a scripted engineer-led walkthrough would break that pattern and his chat would not tolerate a pitch. Task: add Lattice to a small Go service with a Postgres `orders` table and ship a risky rename, first the plain way, then with a shadow run. A team engineer is on standby (not on stream) for questions the creator wants answered. He keeps full control of what he says.

## 3. Run of show (target 90 minutes, planned as one segment of his usual stream; his streams run 2.5 to 3 hours, so 90 minutes is a justified shorter focus)
| Time | Segment |
|---|---|
| 0:00 | Intro in his usual style, music, topic announced |
| 0:05 | Disclosure 1: spoken "this stream is sponsored by Lattice, I was paid, I chose how to cover it"; paid-partnership label on; chat command `!lattice` posted by his bot |
| 0:10 | Problem: run the rename the plain way against a table with a long query held open and watch writes queue |
| 0:25 | Live build: install the single binary, init, write the migration, shadow run, read the lock risk and duration report |
| 0:35 | Disclosure 2 (spoken, 30 minutes after the first) |
| 0:45 | Planned checkpoint: stop and state what works; if not, switch to the fallback (see section 5) |
| 0:55 | Apply with a forced failing check; show automatic rollback |
| 1:05 | Disclosure 3 (spoken) |
| 1:05 | Viewer questions, his chat decides what is asked; unknowns go to the standby engineer or "we will check the docs" |
| 1:20 | Wrap up: what he liked, what he did not, honest limits (Postgres and MySQL, SQLite beta); CTA: link via `!lattice` and the VOD description |
| 1:25 | Disclosure 4 (spoken) then hand back to his normal stream |

## 4. Environment and rehearsal checklist
- Clean repo, tag pinned to Lattice 1.0 release candidate; seeded Postgres with synthetic data only (no real customer data); a script that writes about 200 rows per second to simulate traffic; a script that holds a long query.
- Offline fallback recording: a 5 minute screen capture of the full demo, on the creator's disk and a USB stick, plus the demo container image already pulled so nothing downloads live.
- Rehearsals: full team-only run on Fri 2027-02-05; 15 minute dry run with the creator on Mon 2027-02-08 (3 days before the stream) on his machine; stream on Thu 2027-02-11 (launch is about 2027-02-09). Not run in this sample run.
- Account setup: sponsor label toggled on Twitch (setting name from general knowledge, not verified in this run) and "includes paid promotion" on the YouTube VOD upload.

## 5. Fail-safes and standby
- Install fails: the binary and image are preinstalled during the dry run; fall back to the pre-pulled image.
- Network drops: switch to the offline local stack; if that fails, play the fallback recording with live commentary and say so on stream.
- Chat asks something nobody knows: say "I don't know", note it, and answer in the VOD description after the stream.
- Demo breaks: stop at the 0:45 checkpoint, restore from the snapshot, or switch to the recording.
- Standby team member: to be named by the team before booking (no name was supplied in the input). The standby is on a private call or channel with the creator, not in the public chat.

## 6. Disclosure plan
Paid-partnership/branded label where the platform has it (Twitch and YouTube; exact setting names not verified here); spoken disclosure at the start and every 30 minutes (0:05, 0:35, 1:05, 1:25); `!lattice` posts the tracked link https://lattice-sample.example/live?utm_source=twitch&utm_medium=stream&utm_campaign=lattice-1-0 (FICTIONAL domain); the VOD description repeats the disclosure and link. No scripted chat messages, no bots to inflate chat, and team members do not post links in chat (his mods remove outside promo).

## 7. After the stream
- VOD chapters from the run of show (intro, problem, shadow run, rollback, questions, wrap).
- Clip timestamps to cut (planned times, to be corrected against the real VOD): 0:12 writes queue behind the lock; 0:30 the shadow run report with lock risk; 0:57 automatic rollback; 1:08 best viewer question; 1:22 the creator's honest verdict.
- Measurement: peak and average concurrent viewers (creator shares Twitch stats screenshots), chat link clicks via the UTM link, signups and activated users by UTM at 7 and 30 days, VOD views at 7 and 30 days vs the stand-in's typical VOD views (18K to 41K in the two VODs read). Budget check: 1,500 USD; the sample newsletter slot cost 900 USD for 260 clicks.
