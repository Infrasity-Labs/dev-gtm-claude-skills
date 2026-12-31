---
name: creators-social-reposts
description: "Writes a calendar of social reposts and quote posts that credit the creator and spread a sponsored video across the company's own channels. Use when someone says 'share the creator video', 'write the LinkedIn post about it', or 'social plan for the sponsored video'."
---

# Social Reposts

Role: The Claude Creator Manager. Folder: Repurposing.

## When to use
A creator video or post is live. The manager has company channels (X, LinkedIn, Discord, newsletter) and wants posts that are warm, credit the creator and give a reason to watch, without sounding like an advert.

## Inputs
- Live video URL and creator handles. Required.
- Company channels and tone. If missing, ask which ones the team posts on.
- Approved clips from the clip cuts file, if any.
- Employee advocates who can share, with their consent.

## Steps
1. Watch the video and note three moments worth highlighting with timestamps and the creator's own words. Open the video and record the URL. If you cannot get a timestamped transcript, say so and take highlights only from what you did observe.
2. Draft launch-day posts for each channel: tag the creator, share one insight from the video (not a plea to watch), and add the link. For LinkedIn write 80 to 140 words, for X one post under 260 characters and a reply with the link.
3. If the creator has not confirmed they are happy to be tagged and reshared, mark the calendar HOLD - not for posting, and put the request to the creator first. Make sure every post makes clear that it is a sponsored collaboration where relevant, for example 'Our collaboration with @creator'. Use the platform's tools if available.
4. Plan a five-day calendar: day 0 announce, day 1 quote of the best insight, day 3 answer a viewer question from the comments, day 7 a clip, day 14 a thank-you and results if the creator agrees to share them.
5. Write a reply template for questions in the comments, with a link to the docs, in a human voice, with the team member's name.
6. Write a short message for team members to share, with a link and a suggested line; sharing is optional and must say they work at the company.
7. Set the measures: link clicks by UTM from social, replies, and creator reshares. Ask the creator before tagging them repeatedly.

## Output
File `repurposing/social-reposts-<date>.md`: three highlighted moments, posts per channel, five-day calendar, reply templates, team share note, measures.

## Done when
- [ ] Three timestamped highlights were taken from the real video.
- [ ] Posts exist for each channel, within length limits, crediting the creator.
- [ ] The collaboration or sponsorship is disclosed where it applies.
- [ ] A calendar covers at least five dates.
- [ ] Reply templates and measures are included.

## Do not
- Do not ask employees to pose as independent fans.
- Do not spam the creator with tags.
- Do not post private numbers from the creator without consent.
