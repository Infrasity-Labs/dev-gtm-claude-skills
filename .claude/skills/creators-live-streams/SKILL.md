---
name: creators-live-streams
description: "Plans a sponsored live stream or live coding session with a creator: format, run of show, tech rehearsal, moderation and follow-up clip plan. Use when someone says 'do a live stream with a creator', 'live coding sponsor', or 'plan the Twitch or YouTube live'."
---

# Live Streams

Role: The Claude Creator Manager. Folder: Formats.

## When to use
A creator streams programming sessions, and a live demo would show the product handling a real problem. Live content is riskier than edited video, so the plan covers fail-safes.

## Inputs
- Creator, platform and recent stream VODs (open two).
- Product brief, a demo scenario and a technical contact on the team.
- Date, length and the budget. Ask if missing.
- Chat moderation norms of the creator.

## Steps
1. Review two past streams: watch 20 minutes of each, or if you cannot play video, read the VOD page (title, length, description, views, chat replay or transcript) and say so. Record live concurrent viewers if visible (VODs usually show only total views; write "concurrent viewers not visible"), the chat style, how they handle sponsors (read the description and the spoken or chat mentions) and the segments they run. Record the URLs.
2. Pick a format: build-along (migrate a sample app), Q and A with an engineer from the team, or the creator solving a task with the product. Explain the fit with what the creator already does on stream.
3. Write a run of show with times: intro, disclosure, problem, live build, a planned checkpoint, viewer questions, wrap up with CTA. Aim for 60 to 90 minutes, or justify a different length from the creator's usual stream length.
4. Prepare the environment: a clean repo, a seeded database with synthetic data, an offline fallback recording of the demo, and a rehearsal at least 3 days before with a 15 minute dry run. Give the rehearsal a date.
5. Define the fail-safes: what to do if the install fails, the network drops, or chat asks something unknown. Name the team member on standby (a role or a name from the input; if none is given, write "to be named by the team before booking").
6. Plan disclosure: the paid-partnership label if the platform has it, a spoken disclosure at the start and every 30 minutes, and a chat command with the tracked link. Respect the creator's own chat rules.
7. Plan afterwards: VOD chapters, 3 to 5 clip timestamps for clip cuts (as run of show times, since the stream has not happened), and the measurement of peak and average viewers, chat links clicked and signups.

## Output
File `formats/live-stream-plan-<creator>-<date>.md`: stream review with URLs, format choice, run of show, environment and rehearsal checklist, fail-safes, disclosure plan, post-stream plan.

## Done when
- [ ] Two past streams were reviewed with URLs and a note on sponsor handling.
- [ ] The run of show has timings and a disclosure point.
- [ ] A rehearsal date and an offline fallback are in the plan.
- [ ] Fail-safes name a standby team member.
- [ ] Post-stream metrics and clip timestamps are planned.

## Do not
- Do not run an unrehearsed live demo.
- Do not script chat responses or use bots to inflate chat.
- Do not demo with real customer data.
- Do not claim you watched video you only read about.
