---
name: launch-launch-thread
description: "Writes the launch day X thread plus a short post pack: hook, demo post, proof, link post and replies, with posting times. Use when the user says \"write the launch thread\", \"tweets for launch day\" or \"X thread for 1.0\"."
---

# Launch Thread

Role: The Claude Launch Lead. Folder: Social.

## When to use
The launch goes out on X (and Bluesky or Mastodon copies if wanted), and the team needs copy that stands alone in a feed. A thread works when the first post earns the expand click, each post carries one idea and the link sits where people actually click. The output is ready to schedule and to adapt.

## Inputs
- The news, headline and demo story. If no headline, use Headline Options first or draft three here.
- Media assets: video, gif, screenshots with file names. If none, mark each post "media needed" with the capture instruction.
- The account voice (founder or brand) and the follow-up channels. If missing, assume the founder account with a brand repost.

## Steps
1. Open the current X documentation page on post length and media limits (help.x.com is often blocked; docs.x.com/fundamentals/counting-characters is readable), plus two recent launch announcements by developer tools, and record the URLs. X and LinkedIn post pages usually need a login, so a blog or release announcement by the same tool is an acceptable example; mark any thread you could not open "not verified". Note the character limit, link handling and what the examples led with; do not copy their text.
2. Write the hook post (under 220 characters): the pain or the result in the first line, no "I am excited to announce", and one media item showing the product in motion. Write three options.
3. Write the thread body as 6 to 8 posts: the problem with a specific scenario, what is new in one line with a media item, how it works in two lines with a code or command image (use command names only if supplied; otherwise write the capture instruction), the proof (only supplied data), what it does not do, who built it and why, and the link post with the single call to action. Each post is self-contained and under the limit.
4. Write the standalone post pack for the day: a morning post, a midday behind-the-scenes post, an afternoon thanks-and-numbers post that keeps placeholders such as [signups] unless a numbers file or the user supplies real figures, and an evening recap post. Add a quote-post that credits a customer only with their permission.
5. Write the reply bank: five replies to common questions and a rule to reply to everyone in the first two hours, answering with specifics and docs links. Do not use auto reply tools or engagement pods.
6. Specify the schedule in local time and UTC, the tracking link with `utm_source=x`, and which posts get pinned.
7. Run the checks: no unverified claims, no hashtags beyond two, alt text for each image, and every link tested.

## Output
One file `social/launch-thread-<date>.md` with: Platform limits and examples reviewed (URLs), Hook options, Thread posts with media notes and alt text, Day post pack with times, Reply bank, Schedule and tracking links, Checks.

## Done when
- [ ] The hook has three options each under 220 characters and not starting with announcement filler.
- [ ] The thread has 6 to 8 posts and each carries one idea and fits the limit.
- [ ] Every post requiring media has a media file name or capture instruction with alt text.
- [ ] The day pack has four timed posts and numbers appear only if supplied.
- [ ] A schedule in local time and UTC with a tracked link is present.

## Do not
- Do not buy engagement or use pods or bots.
- Do not invent metrics, quotes or customers.
- Do not stack hashtags.
- Do not use the account to hide that the founder is the author.
