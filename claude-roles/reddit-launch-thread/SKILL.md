---
name: reddit-launch-thread
description: "Produces a launch post draft and a launch-week schedule for sharing a release on Reddit in the communities that allow it, with disclosure and mod permission. Use when someone says \"post our launch on Reddit\", \"Reddit launch plan for 1.0\" or \"write the launch thread\"."
---

# Launch Thread

Role: The Claude Reddit Marketer. Folder: AMAs + Launches.

## When to use
A release is coming (for example a 1.0 in six weeks) and the team wants a Reddit launch that earns discussion instead of removals. Use it two to four weeks before release, after the rules and audience notes exist.

## Inputs
- The release facts: what is new, who it is for, limits, a link to the docs or repo. If missing, ask for the three most important changes and a link.
- The target subreddits with their rules verdicts and mod contact (from the Rules Digest and Mod Outreach). If missing, run those first or open the rules.
- The posting account and its history.

## Steps
1. Choose launch venues: open each candidate subreddit's rules (try old.reddit.com, then the Wayback Machine, and record the snapshot date) and pick only subreddits where the rules allow project or release posts. Drop the ones that ban it. If the rules cannot be opened, put the sub on a "hold, not verified" list with no draft until someone reads them live. If the rules only allow a weekly or showcase thread, the venue is that thread, not a standalone post. Write one different post per venue because each audience cares about a different part of the release; never crosspost the same text to many subs.
2. For each venue write the angle in one sentence in the audience's vocabulary (for example the problem solved first, release second) and select the one demo, snippet or result that proves it.
3. Draft each post: truthful title, a first line with disclosure (name, role, affiliation, open source or not), what it is in two sentences, the problem it solves, what is new, an honest limitations paragraph (supported databases, beta features, what is not done), a single link, and a clear request for feedback with a question the authors want answered.
4. Ensure the post contains something usable without clicking: a snippet, a table or a short walkthrough.
5. Build the schedule: day minus 21 mod outreach, day minus 7 final drafts and tone check, day zero post at the chosen window, days 0 to 2 answer every comment within a few hours, day 3 and 7 summary of feedback and a changelog of fixes if you made any. Space venue posts at least several days apart and respect each rule.
6. Prepare a response plan for bugs and criticism (see Follow-ups and Support Handoff), and a UTM-tagged link per venue for tracking (see Lead Tracker).
7. Define a stop rule: if a post is removed or the mods object, stop in that venue, learn why and do not repost.

## Output
`amas-launches/launch-thread-<release>-<date>.md`: venue table (subreddit, verdict, angle, window, mod status), the full post drafts, the schedule, the tracking link plan, the response plan and the stop rule.

## Done when
- [ ] Each venue has a distinct draft, not a copy.
- [ ] Every post opens with a disclosure line and has an honest limitations paragraph.
- [ ] Only subreddits whose rules allow it are included, with evidence.
- [ ] A dated schedule includes mod outreach and a reply window.
- [ ] The stop rule is written.

## Do not
- Post the launch in a subreddit that banned promotion, or without required permission.
- Ask friends or staff to upvote, or to comment as users.
- Claim benefits the release does not have.
- Repost after a removal.
