---
name: reddit-posting-windows
description: "Produces an evidence-based best-time-to-post table per subreddit from the activity of real public threads. Use when someone says \"when should we post on r/x\", \"best time to post on Reddit\" or \"find our posting windows\"."
---

# Posting Windows

Role: The Claude Reddit Marketer. Folder: Subreddit Map.

## When to use
A post or launch thread is being planned and the team wants to land when the target community is awake and the new queue is thin. Use it after rules are known and before the posting calendar is set.

## Inputs
- One to five subreddits. If missing, ask which.
- The target audience time zone, for example US engineers or European platform teams. If missing, infer from the audience notes or state the assumption.
- Optional: previous post timestamps and results from the team's own log.

## Steps
1. For each subreddit open the public top-of-month and top-of-year pages and the current "new" page in a logged-out browser tab (plain HTTP fetches and old.reddit.com often fail), scrolling until about 30 posts load. Pause several seconds between pages. Record every URL and note if the "new" page looks stale (for example its newest post is weeks old).
2. From the top 30 posts of the past month, write down the posting time (the post's timestamp attribute or hover text, converted to UTC and to the audience time zone), weekday, score and comment count. If the timestamp cannot be read, discard the thread and note it. If most scores show as 0 or the order does not look like a top list, say the score signal is unusable and rank windows by activity counts and comment counts instead.
3. Tabulate by weekday and by 3-hour block. State clearly that the sample is small and that this is a hypothesis, not a law.
4. Check the new queue: how many posts arrive per hour at different times. A window with high audience but a flooded queue can be worse than a quieter one.
5. Combine with the team's own history if it exists: compare results of its own posts by time, but flag when fewer than 5 data points exist.
6. Propose for each subreddit two primary windows and one test window, with a rationale in one line each, and a plan to test: post at different windows over 4 weeks (respecting cadence limits so it does not look like spam) and log results.
7. Note special dates in the next 6 weeks that disturb patterns, such as public holidays or big conferences, using sources you opened.

## Output
`subreddit-map/posting-windows-<date>.md` with: method and sample size per subreddit, a heat table of weekday by time block (counts and median score), recommended windows with confidence (low, medium, high), a test plan, and sources.

## Done when
- [ ] Every window is backed by a table built from threads that were opened, with at least 20 per subreddit or an explicit "small sample" flag.
- [ ] Times are given in UTC and in the audience time zone.
- [ ] Each subreddit has two primary windows and one test window.
- [ ] A 4 week test plan is included with what to log.
- [ ] Confidence is stated and no claim is made from fewer than 5 data points without a warning.

## Do not
- Repeat generic "post at 9am Tuesday" advice without evidence.
- Recommend reposting the same content to chase a better time.
- Cite posting-time statistics from third-party blogs unless the page was opened and linked.
- Propose a cadence that breaches a subreddit's posting limits.
