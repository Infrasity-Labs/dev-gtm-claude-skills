---
name: creators-dedicated-video
description: "Plans a dedicated sponsored video with a creator: concept, structure, runtime, demo, release timing and success measures. Use when someone says 'plan a full sponsored video', 'we want the whole video about our tool', or 'dedicated vs integration'."
---

# Dedicated Video

Role: The Claude Creator Manager. Folder: Formats.

## When to use
A creator has a strong fit and the budget supports a full video. Dedicated videos cost the most, so the plan must prove the concept is worth it and tells the creator what the whole piece has to achieve.

## Inputs
- Creator, their median views and two reference videos (for practice).
- Product brief and launch date.
- Budget for this slot. If missing, ask once.
- Goal: trials, awareness of a new feature, or design-partner leads.

## Steps
1. Open the creator's three best tutorial or review videos and note length, chapter structure, demo style, sponsor handling in the description, and how comments responded. Record the URLs. Channel pages often do not load without JavaScript, so a channel's public RSS feed (`youtube.com/feeds/videos.xml?channel_id=<id>`) lists the latest 15 uploads with view counts; compute the median long-form views from it. If comments do not load, write "comments not observed" and do not guess.
2. Choose a concept that serves the creator's audience, not just the product: for example 'migrating a live Postgres table without downtime' with the product as the method. Write three concepts, compare them in a table (viewer problem, fit with the creator's past videos, demo risk) and pick one with a reason.
3. Draft the structure with timestamps: hook, problem story, setup, demo of the key feature, honest trade-offs, result, CTA. Keep the sponsor disclosure in the first minute.
4. Define the demo: starting state, the commands, and the visible result, tested by the team before filming. Label the demo "not run" if you could not run the product yourself.
5. Plan the search value: a title and description that target a query someone really types. Search for the query and open the results. If no results page loads in your tools, open the top three pages that a search tool returns for it, record their URLs and write "no results page opened". Note what the ranking pages cover and what gap the video fills.
6. Pick the release window: ahead of the launch date by at least 7 days, avoiding the creator's slow weeks and competing events. Set review checkpoints for script, rough cut and final cut, with dates.
7. List success measures against the creator's median: 30 day views, click rate, signups and activation, plus a review date at day 14 and day 45 because tutorials grow slowly.

## Output
File `formats/dedicated-video-<creator>-<date>.md`: sources opened, three concepts and the pick, structure with timestamps, demo spec, search target, schedule, review checkpoints, success measures.

## Done when
- [ ] Three concepts are compared and one is chosen with a reason.
- [ ] The structure has timestamps and disclosure in the first minute.
- [ ] The demo has a start state, commands and a visible result.
- [ ] A search query target is evidenced by opened results (a results page, or the named top ranking pages).
- [ ] The schedule has review checkpoints and sits before the launch date.

## Do not
- Do not plan a feature tour; centre the viewer's problem.
- Do not force the creator's chapters or tone.
- Do not book dedicated slots for creators with no tutorial track record.
- Do not state view counts, comments or sponsors you did not open.
