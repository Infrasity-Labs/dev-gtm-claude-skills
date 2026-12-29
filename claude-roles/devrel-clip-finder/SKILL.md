---
name: devrel-clip-finder
description: "Finds the best short-clip moments in a talk, demo or stream transcript and writes timestamps, titles, captions and cuts. Use when asked for \"clips from this talk\", \"find highlights\" or \"short video ideas from the recording\"."
---

# Clip Finder

Role: The Claude Head of DevRel. Folder: Social.

## When to use
There is a recording with a transcript (talk, webinar, live coding, demo) and the team wants 30 to 90 second clips for social and docs. The skill works from text and timestamps, not from watching the video.

## Inputs
- Transcript with timestamps (SRT, VTT, or text with times). If missing, ask for it or for the video URL with captions; do not guess timestamps.
- Audience and channel for the clips (X, LinkedIn, YouTube Shorts, docs embeds).
- Speaker consent for clipping and captions, and any content to avoid (unreleased features).

## Steps
1. Read the full transcript. Split it into segments by topic changes and note the start and end timestamps for each.
2. Score each segment 1 to 3 on: standalone sense (makes sense without context), concrete value (a command, lesson or result), surprise or clear opinion, visual interest (a terminal or diagram moment), and clean start and end. Add the five scores (maximum 15) and keep segments scoring 11 or more.
3. Select 5 to 8 clips of 30 to 90 seconds. For each, give start and end timestamps copied from the transcript (if lines carry only start times, the end is the start time of the first line after the clip), the exact opening line, and the closing line. Trim filler and false starts, and flag cuts in the middle.
4. Write each clip title (under 60 characters, states the lesson), a 2 line caption with affiliation disclosure when the speaker works for the company, and subtitle notes (a corrected term list for product names and commands).
5. Add the format spec: vertical or square, burned-in captions, safe title area, and a thumbnail frame timestamp. Mark clips where the screen needs a zoom on the terminal.
6. Check risks: unreleased features, customer names, personal data, and claims that need a source. Drop or flag clips with risk.
7. Order the clips into a 2 week publishing schedule with channel and one question to ask in the post, and add a place for views and watch-time to be recorded for the content reach report.

## Output
One file `social/clip-finder-<date>.md` with: Source and consent note, Segment scoring table, Clip list (timestamps, opening and closing lines, title, caption, format notes), Risk flags, Publishing schedule.

## Done when
- [ ] Timestamps are copied from the transcript and clip lengths are 30 to 90 seconds.
- [ ] Each clip has the opening line, title and caption.
- [ ] Segment scores show why the clips were chosen.
- [ ] Risk flags cover unreleased features and personal data.
- [ ] A publishing schedule is included.

## Do not
- Do not invent timestamps or quotes not in the transcript.
- Do not clip people without consent.
- Do not cut a quote so that its meaning changes.
- Do not include unreleased features in clips.
