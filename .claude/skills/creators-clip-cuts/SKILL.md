---
name: creators-clip-cuts
description: "Picks the best 30 to 60 second clips from a creator video and writes a cut list with timestamps, captions and formats for each channel. Use when someone says 'cut clips from the creator video', 'what should we repost', or 'turn the video into shorts'."
---

# Clip Cuts

Role: The Claude Creator Manager. Folder: Repurposing.

## When to use
A sponsored video is live and the contract grants the right to reuse it. The manager wants a set of short clips with clear permission, captions and a plan for where each goes.

## Inputs
- Video URL and transcript (use the platform's transcript or request the file from the creator). Required.
- The contract or deal terms on usage rights and credit. If unknown, ask before cutting anything.
- Channels you own: LinkedIn, X, YouTube Shorts, website. Ask which if unknown.
- Performance data: retention graph from the creator, if shared.

## Steps
1. Confirm usage rights in writing: where the clips can run (organic only or paid), for how long, and credit requirements. Record the source of that confirmation. If there is no written confirmation, set the status to HOLD: write the cut list as a draft marked "HOLD - rights not confirmed, do not cut or publish", and make the rights request the first action.
2. Read the transcript with timestamps and mark moments: a clear pain statement, a demo result, an honest comparison, a quotable line, a question answered.
3. Choose five to eight candidate clips of 20 to 60 seconds that stand alone without the video's context. For each, give start and end timestamps, the one idea, and the reason it will work.
4. Write on-screen captions and a post text for each, keeping the creator's words intact. If the transcript is auto-generated, quote it verbatim and flag that the wording must be checked against the audio. Never trim a sentence so that the meaning changes. Include the creator's handle and the disclosure that it was a sponsored video where the clip features the sponsorship.
5. Set formats: vertical 9:16 for shorts, square for LinkedIn and X, with subtitles burned in. List the editing steps for someone using standard tools.
6. Add a thumbnail frame choice for each clip and a file naming scheme (creator-topic-length-date).
7. Send the cut list to the creator for approval before publishing, with a short note that credit and link will be shown.

## Output
File `repurposing/clip-cuts-<creator>-<date>.md`: rights confirmation, clip table (id, start, end, idea, caption, format, channel), approval note, naming scheme.

## Done when
- [ ] Rights status and its source are recorded; if unconfirmed, the file is marked HOLD with nothing cut or published.
- [ ] At least five clips have start and end timestamps from the real transcript.
- [ ] Every clip has a standalone idea, a caption and a target channel.
- [ ] Captions keep the creator's words unaltered and show the disclosure wherever the clip features the sponsorship.
- [ ] An approval step with the creator is in the plan.

## Do not
- Do not clip before the rights are confirmed.
- Do not edit meaning out of context.
- Do not remove the creator's credit or sponsor label.
