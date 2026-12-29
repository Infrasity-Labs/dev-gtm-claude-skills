---
name: gtm-launch-plan
description: "Produces a six-week launch plan for a developer product release with positioning, channel sequence, assets, owners, a day-by-day launch week and a post-launch review. Use when a founder says \"plan our 1.0 launch\", \"we ship in six weeks\" or \"how do we make noise when we ship\"."
---

# Launch Plan

Role: The Claude GTM Co-founder. Folder: Launch.

## When to use
A release is scheduled and the team of one to three people must make it visible without a marketing department. The plan sequences work backward from the launch date and tests the story before spending the best channels.

## Inputs
- Release details: date, headline feature, who it is for (a 1.0 with a shadow run feature in six weeks). If missing, ask for the date and the single most important change.
- Existing audience: newsletter, stars, community, customers. If missing, assume the numbers in the brief or say unknown.
- Team hours available per week. If missing, assume 15 hours total.
- Launch goals. If missing, propose three: stars or installs, signups, and booked calls.

## Steps
1. Write the launch story in one paragraph: who has what problem, what changed, why it matters now, the proof. Pick the one headline; everything else is secondary.
2. Set goals with numbers tied to the stage (for example installs, signups, demos booked), baseline from the data given and a realistic stretch; state if the baseline is unknown.
3. Build the asset list: demo video or terminal recording under 90 seconds, docs and quickstart check, changelog, blog post, README update, comparison page, FAQ, social posts, email, community posts. Name an owner and a due date for each, working back from launch day.
4. Plan the channel sequence: seed with design partners and customers first, then email, then Show HN or Product Hunt where the audience matches (open each platform's current rules page and record the URL), then communities where the founder is already a participant following each community rules and disclosing affiliation, then follow-ups.
5. Write the six week calendar: weeks 6 to 4 build proof and assets and recruit supporters, week 3 private beta feedback, week 2 dry run of the quickstart with someone new, week 1 schedule and final checks, launch week hour by hour for the first day, post-launch days 2 to 14.
6. Plan for readiness: fix the quickstart (time to first success), load check on the site, a plan for inbound issues and a support rota for the first 48 hours.
7. Define the measurement sheet: metrics to log daily for 14 days, sources (analytics, GitHub, signups) and the review meeting at day 14 with the questions to answer.
8. List risks and fallbacks: a post that gets no traction, a bug found live, a negative thread, and the response for each.

## Output
Write `launch/launch-plan-<date>.md` with story, goals, asset table with owners and dates, channel sequence, six-week calendar, launch day schedule, readiness checklist, measurement sheet and risks.

## Done when
- [ ] The launch story states one headline and the proof behind it.
- [ ] Goals have numbers or are explicitly marked as lacking a baseline.
- [ ] The asset table has an owner and a due date for every item.
- [ ] The calendar covers six weeks, launch day by hour and two weeks after.
- [ ] Platform rules pages that were opened are cited with URLs.

## Do not
- Ask people to upvote or coordinate votes, or use fake accounts.
- Plan more channels than the hours allow.
- Invent baseline numbers or promised outcomes.
- Launch before the quickstart is tested by a new user.
