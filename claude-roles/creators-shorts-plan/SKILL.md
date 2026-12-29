---
name: creators-shorts-plan
description: "Plans a series of YouTube Shorts, TikToks or Reels with a creator: angles, scripts, cadence, captions and measures. Use when someone says 'short video plan', 'sponsored shorts', or 'how do we use a short-form creator for a dev tool'."
---

# Shorts Plan

Role: The Claude Creator Manager. Folder: Formats.

## When to use
The shortlist includes short-form creators or the long video needs short companions. Short views are volatile, so the plan uses several short pieces and sets measurement around the median rather than one viral hit.

## Inputs
- Creator and their recent shorts with views, at least 15.
- Product brief and the one key demo.
- Budget and the number of shorts. Ask if missing.
- Platform: YouTube Shorts, TikTok, Reels or several.

## Steps
1. Get the view counts of the last 20 shorts (use at least 15; say exactly how many you saw). For YouTube, the channel's shorts tab often does not load without JavaScript; the public RSS feed of its shorts playlist (`youtube.com/feeds/videos.xml?playlist_id=UUSH<channel id without the UC prefix>`) returns up to 15 shorts with views and dates. Compute the median and note the share above 3 times the median. Use the median, not the best, to estimate each piece. If fewer than 15 can be read, say so and mark the median low confidence.
2. Check the creator's own sponsored shorts if any: open two shorts and read the description for sponsor labels. Report views against median and clarity of disclosure. If none are identifiable, write "no sponsored shorts identified in the two opened".
3. Write five angle ideas under 45 seconds each, mapped to one pain and one visible result: error screenshot, before and after, one command, myth vs fact, and a mini story.
4. For each of three chosen angles, write a script of 80 to 110 spoken words with on-screen text, a first-three-seconds hook and the CTA that points to the link in the bio or pinned comment. Count the words and show the count.
5. Set a cadence with calendar dates: for example three shorts over three weeks, so that learnings from the first improve the others. Choose posting days from the creator's own habits (weekday of past uploads from the feed).
6. Set platform rules per platform: use the paid-partnership label of the platform, product name in captions and the tracked link or code.
7. Define measures: views against median, completion rate (ask the creator), clicks, signups, and a stop rule if the first short is under half the median.

## Output
File `formats/shorts-plan-<creator>-<date>.md`: sources opened, median analysis, five angles, three scripts with word counts, cadence calendar, platform rules, measures and the stop rule.

## Done when
- [ ] The median is computed from at least 15 shorts and shown.
- [ ] Five angles are listed and three scripts are written within word limits.
- [ ] Disclosure and tracked link are specified per platform.
- [ ] A cadence calendar with dates is included.
- [ ] A stop rule and metrics are defined.

## Do not
- Do not forecast from a viral outlier.
- Do not stuff multiple messages into one short.
- Do not hide the sponsor label to look native.
- Do not claim views for shorts you did not read.
