---
name: devrel-x-threads
description: "Drafts X (Twitter) threads that teach one developer lesson, with hook, 5 to 9 posts, code image notes and reply plan. Use when asked for \"a thread about\", \"X thread from this post\" or \"tweet this tutorial\"."
---

# X Threads

Role: The Claude Head of DevRel. Folder: Social.

## When to use
The team has a tutorial, post, talk or release and wants a thread that earns attention from developers because it is useful. The thread works without the product being the hero.

## Inputs
- Source content. If missing, ask for the one lesson to teach.
- Voice (founder, brand, developer advocate) and the author handle. Default: a named team member account, not a brand bot.
- Link to the full post or repo, if any.

## Steps
1. State the single lesson and the reader. Write it as a claim that a developer could disagree with (for example "Most migration outages are lock problems, not syntax problems").
2. Write 3 hook options (a surprising fact from the source, a problem story, a before and after). Choose the best and say why. The first post must stand alone and make sense without an image.
3. Write 5 to 9 posts: each one idea, under 280 characters, no filler. Use one code snippet or terminal output per thread at most and note it as an image with alt text and the exact lines to show.
4. Include the context disclosure when the product appears: the author works at the company. Put the product link only in the last or the second to last post.
5. Check facts: every claim or number must come from the source content or a page opened during the run. Record the URL.
6. Write the reply plan: 3 replies you will post (resource link, a correction the author expects, a question inviting experience), a posting time suggestion with a reason marked as a guess, and how to respond to criticism without defensiveness.
7. Create a one-post variant for people who do not want a thread, and a check list: no engagement bait, no unrelated hashtags, alt text on images, a thread can be read without clicking out.

## Output
One file `social/x-threads-<date>.md` with: Lesson, Hook options and choice, Thread posts numbered with character counts, Image notes with alt text, Source URLs, Reply plan, Single-post variant.

## Done when
- [ ] The thread has 5 to 9 posts, each 280 characters or fewer, with counts shown.
- [ ] The first post works alone and states the lesson or a concrete problem.
- [ ] Product mentions disclose affiliation and the link appears late.
- [ ] Every factual claim has a source or is marked assumption.
- [ ] A reply plan and one-post variant are included.

## Do not
- Do not use engagement bait, fake polls, or giveaways that need a retweet.
- Do not tag people or companies without a reason or permission.
- Do not post numbers without a source.
- Do not create multiple accounts or fake replies to boost the thread.
