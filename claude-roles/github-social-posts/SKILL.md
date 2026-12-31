---
name: github-social-posts
description: "Writes release announcement posts for X, LinkedIn, Bluesky and Mastodon with channel-specific formats and a posting schedule. Use for \"social posts for the release\", \"tweet the launch\" or \"announce v1.0 on social\"."
---

# Social Posts

Role: The Claude GitHub Marketer. Folder: Releases.

## When to use
After a release the team needs honest, specific posts that send developers to the repo or changelog. Each network has different norms; the skill writes per-channel versions, not one pasted text.

## Inputs
- Release notes or changelog post.
- Release or changelog URL to link. If it cannot be opened, use the URL the user gave and label it "not opened".
- Social handles of the project and of contributors to thank. GitHub handles are not social handles: tag a person only if the user supplied their handle for that network and they contributed to this release; otherwise name them in plain text by GitHub handle.
- Visual: GIF or image available? If not, write a capture instruction and alt text.
- Audience time zone, if known. If not, state the assumption.

## Steps
1. Open the official limit pages and record each limit with its URL: X https://docs.x.com/fundamentals/counting-characters (280 weighted characters, every URL counts 23, emoji count 2), Mastodon https://docs.joinmastodon.org/user/posting/ (default 500, links count 23, the instance may differ), Bluesky https://github.com/bluesky-social/atproto/blob/main/packages/pds/lexicons/app/bsky/feed/post.json (text maxGraphemes 300), LinkedIn https://www.linkedin.com/help/linkedin/answer/a528176 (3,000). If a page cannot be opened, write "limit not verified" and stay well under the commonly used figure.
2. Read the release page and changelog post and extract the single most concrete change and one command or visible result. Record the URL. Note if the release is a pre-release and say "release candidate" in every post.
3. Write 3 X variants of at most 280 weighted characters (feature demo, problem first, contributor thanks) with a link to the release and no more than one hashtag.
4. Write a LinkedIn post of 600 to 1,000 characters: a short hook line, the problem, what shipped, how to try it, then the link at the end (or in the first comment if house style says so).
5. Write Bluesky (300 graphemes) and Mastodon (500, hashtags at the end) versions, each with image alt text if an image is used.
6. Write a thread of 4 to 6 posts for X or Bluesky with a media slot per post, each post under both 280 (X) and 300 (Bluesky), and the link plus a closing ask for feedback in the final post.
7. Count every post with a command (for example a short Python script using `len()`), counting each URL as 23 on X and Mastodon instead of its real length and counting the full text on Bluesky. Prefer ASCII text with no emoji so counts are exact. Trim and recount until every post fits. Put the measured counts in the file.
8. State disclosure: posts come from the project account and say who makes it; no fake engagement, no asking friends to inflate numbers. Build a schedule table: channel, day, time with rationale from the audience time zone only (do not quote "best time to post" statistics unless you opened the source), asset needed, and a reply plan for the first 2 hours.

## Output
Write `releases/social-posts-<version>-<date>.md`: Limits checked (with URLs), Posts by channel with measured counts, Thread, Image or GIF instructions with alt text, Schedule table, Reply plan, Disclosure note.

## Done when
- [ ] Each channel has its own tuned post within character limits, with the limit source URL and a measured count.
- [ ] Every standalone post names a concrete change and a link to try it; in a thread, every post names a concrete change and the final post carries the link.
- [ ] A schedule and an asset list are included.
- [ ] No hype claims without sources and no engagement manipulation.

## Do not
- Do not use more than one hashtag on X.
- Do not tag people who were not involved or whose social handle you do not have.
- Do not claim "game-changing" or similar vague words.
- Do not post benchmark numbers that have no method in the input.
