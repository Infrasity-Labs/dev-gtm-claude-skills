---
name: gtm-founder-posts
description: "Writes a week of founder-voice posts for LinkedIn, X or similar from real product work: build notes, lessons, customer insights and technical takes. Use when a founder says \"write my posts\", \"what should I post this week\" or \"I have nothing to say on LinkedIn\"."
---

# Founder Posts

Role: The Claude GTM Co-founder. Folder: Content.

## When to use
The founder has to build an audience of buyers and peers but has no time or content team. The posts must come from real events (a commit, a call, a mistake, a number) so that they are credible and do not read like marketing.

## Inputs
- Raw material: recent commits, release notes, call notes, support threads, metrics (or gtm-call-notes output). If missing, ask for 5 things that happened this week. A command you ran or a test you did this week counts as an event; state the run details.
- The founder's voice: 3 samples of writing they like or wrote. If missing, use plain, first person, short sentences.
- Channels and goals. If missing, assume LinkedIn and X, with the goal of booked conversations.
- Facts that are confidential. If unknown, ask which customers can be named.

## Steps
1. Mine the raw material for 10 post seeds in 5 types: a build log (what changed and why), a lesson from a mistake, a customer insight (anonymised unless approved), a technical explanation of a hard problem, and a strong opinion about how the category works that you can defend.
2. Choose 5 seeds for the week, balancing types, and check each one against the ICP: would a head of platform or a backend engineer stop on this.
3. For each post write a hook of the first line (under 15 words, specific, no clickbait), the body at 80 to 200 words with one concrete detail such as a command, a number from the input or a snippet, and a close that invites a reply with one question. Use line breaks, no hashtags beyond two.
4. Write an X or short version for each at under 280 characters, and a thread outline for the one best post.
5. Add a comment plan: 3 relevant accounts or posts to comment on each day (name only pages you opened; where you cannot browse the social feed, describe the type of post to look for and mark it "chosen at posting time, not verified"), with a drafted thoughtful comment for 2 of them, written as a genuine contribution and with affiliation visible from the profile.
6. Add the schedule with the best times as guidance (to be tested) and a one line note on what to measure: replies and conversations started, not likes.
7. Run a quality check on each post: delete anything that cannot be traced to the input, delete adjectives with no proof, and mark any number needing confirmation.

## Output
Write `content/founder-posts-<date>.md` with the 10 seeds, the 5 chosen posts with hooks and short versions, a thread outline, the comment plan with two drafted comments, the schedule and the measurement note.

## Done when
- [ ] Five posts are written, each with a hook, a concrete detail and a question.
- [ ] Each post is traceable to a stated source event.
- [ ] Short versions are under 280 characters.
- [ ] The comment plan has two drafted comments and no hidden promotion.
- [ ] Numbers not in the input are absent or flagged.

## Do not
- Invent metrics, customers or stories.
- Use engagement bait, fake vulnerability or recycled motivation posts.
- Name a customer without approval.
- Post as if independent when promoting your own product.
