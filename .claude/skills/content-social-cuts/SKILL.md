---
name: content-social-cuts
description: "Cuts a published post into platform-ready social posts for X, LinkedIn and others, each with a distinct hook, a real insight and a link. Use when asked \"turn this post into tweets\", \"make LinkedIn posts from the article\" or \"social copy for the launch of this blog\"."
---

# Social Cuts

Role: The Claude Content Engineer. Folder: Distribution.

## When to use
A post is live and needs a week or two of distribution. The social copy should carry value in itself, not just announce the link, and must reflect only what the post actually says. Nothing is posted by this skill.

## Inputs
- The post text or URL. If missing, ask for it.
- Channels and handles. If missing, assume X and LinkedIn from the company and founder accounts, and say so.
- Brand voice notes. If none, use plain, specific, no hype.
- Publish date and UTM convention. If missing, use `utm_source=<channel>&utm_medium=social&utm_campaign=<post-slug>`.

## Steps
1. Read the post. List its 5 to 8 most useful standalone facts, commands, numbers or opinions, with the line they come from.
2. Check each against the post. Never add a claim that is not in the post or its sources. If a line in the post looks stale, self-contradictory or unsupported (for example "the newest version" or "the fastest tool"), do not turn it into copy. List it under "Held back" and tell the user to fix the post first.
3. Write 6 distinct hooks: a failure story, a surprising number from the post (if it has none, use a concrete count such as the number of commands), a contrarian claim, a how-to in one line, a checklist, a question developers argue about.
4. Draft per channel: an X thread (hook post plus 4 to 6 replies, link in the last post or first reply), 3 single X posts, a LinkedIn post (900 to 1,300 characters, line breaks, link at the end or in the first comment), and a code snippet card if the post has a good snippet. Each X post is at most 280 characters, where a link counts as 23 (https://docs.x.com/fundamentals/counting-characters). Count characters and show the count. Count LinkedIn characters with spaces and line breaks.
5. Add a 14-day schedule: day, channel, which cut. For posting times, give a time to test as a hypothesis and say to measure and adjust. Do not claim a universal best time.
6. Add the disclosure rule: posts by the company or founder are plainly identified; staff and partners disclose affiliation when sharing.
7. Add a reply plan: who answers, a 24-hour target, and a rule to answer technical questions with the exact doc link.

## Output
Write `distribution/social-cuts-<date>.md` with the facts list (with source lines), a Held back list, six hooks, channel drafts with character counts, tracked links, the 14-day schedule and a reply plan.

## Done when
- [ ] Each draft maps to a fact or line in the post.
- [ ] At least 6 different hooks are used and none is a bare "new post" announcement.
- [ ] X and LinkedIn drafts meet the stated length limits.
- [ ] Links carry UTM parameters following the stated convention.
- [ ] A 14-day schedule and a reply plan are included.

## Do not
- Do not ask people to like, share or comment as bait.
- Do not post from fake or sock accounts or ask employees to hide affiliation.
- Do not add hashtags that do not matter; two at most.
- Do not claim results the post does not show.
- Do not publish a stale or unsupported claim just because the post says it.
