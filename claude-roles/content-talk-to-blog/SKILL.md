---
name: content-talk-to-blog
description: "Converts a conference talk, webinar or demo recording into a blog post with code, sections and a clean structure, keeping the speaker accuracy. Use when asked \"turn this talk into a blog post\", \"write up the webinar\" or \"repurpose the conference video\"."
---

# Talk to Blog

Role: The Claude Content Engineer. Folder: Founder Voice.

## When to use
A talk exists as video, slides and a transcript, and the content deserves a searchable written form. A talk is linear and visual; a post needs headings, answers up front and runnable code.

## Inputs
- Transcript, slides and the video link. If only a video URL is available, use a provided transcript or captions that you can open; do not guess the content.
- Speaker name, event, date and permission to republish.
- Demo code or repo. If missing, rebuild snippets from what is shown and mark them unrun.

## Steps
1. Read the transcript and slides together. Build a timeline of topics with timestamps.
2. Write the post thesis and reader task. Cut the talk intro, jokes that need the room and housekeeping. Keep the best story and the demo.
3. Restructure: lead with the takeaway, then the problem, then the approach, with one H2 per idea. Move slide content into text, lists and tables.
4. Reconstruct code from the demo. Run it when possible (a local database or interpreter is enough); for a tool you cannot run, mark "reconstructed from slide, not run" and verify against official docs opened with URLs.
5. Use timestamps for the video embed: link each section to its moment ("Watch this part at 12:40"), built from the video URL you were given. If you cannot open the video or the URL is a placeholder, keep the links and mark them "not checked".
6. Verify every claim, number and name the speaker gave, against slides or sources. Note anything that has changed since the talk date, such as versions.
7. Add credits: speaker, event, date, link to slides and video, and a note on what was updated after the talk.

## Output
Write `founder-voice/talk-to-blog-<date>.md` with the post draft, a timestamp map, a code verification table, an updates-since-the-talk list, and sources opened.

## Done when
- [ ] The post leads with the takeaway and is organised by ideas, not by talk order.
- [ ] Section links to timestamps are present where the video exists.
- [ ] Each code block is marked run or reconstructed and unrun.
- [ ] Claims that went stale since the talk date are flagged and updated or noted.
- [ ] Credits and the original talk link appear.

## Do not
- Do not transcribe verbatim; edit for reading.
- Do not add content the speaker did not present without labelling it as an update.
- Do not publish without the speaker permission.
- Do not keep demo code that was never verified.
