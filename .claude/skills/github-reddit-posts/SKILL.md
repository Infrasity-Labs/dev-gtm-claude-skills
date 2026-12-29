---
name: github-reddit-posts
description: "Finds suitable subreddits for a repo, reads their rules and drafts honest, disclosed posts and reply plans. Use for \"post our repo on Reddit\", \"which subreddits fit\" or \"draft a Reddit post about our tool\"."
---

# Reddit Posts

Role: The Claude GitHub Marketer. Folder: Distribution.

## When to use
Reddit communities are strict about self-promotion. Most promotion fails. The skill finds where a repo is welcome, follows each subreddit's rules and offers value first, with clear affiliation disclosure.

## Inputs
- Repo URL, brief and what is new (which says there is no Reddit presence).
- The poster's real Reddit account, age, karma and participation history. Ask; if the account is new or unknown, the plan starts with honest participation and no posting. Tests use a clearly labelled placeholder account.
- Target topics (for example databases, Golang, devops).

## Steps
1. Search the web for subreddits matching the topics. Try to open each rules page (`reddit.com/r/<name>/about/rules`). Reddit often blocks bots. Fallbacks in order: the old.reddit.com page, an archive.org copy of `.../about/rules.json` (record the snapshot date from the redirect URL), then a third party summary. Say exactly which route worked. Rules read only from a third party or a snapshot older than a year are "not verified".
2. Record each rule that matters: self-promotion limits (such as a 9 to 1 guideline if stated), flair, megathreads, minimum account age, link rules, AI-text rules. Also open Reddit's platform rules at https://redditinc.com/policies/reddit-rules.
3. Mark each subreddit Allowed, Needs mod approval, Not suitable, or Not verified. Never draft a post for Not verified; list the check the human must do in a browser. For Needs mod approval, draft a modmail asking permission and disclosing affiliation.
4. For Allowed subreddits, study 5 recent popular posts if you can open them. If Reddit blocks that, say "not verified" and do not describe formats from memory.
5. Draft one post per Allowed subreddit that teaches or shares something (a technical lesson, a postmortem, a result) with the repo as a related link. Different text and title per subreddit. Include "I am a maintainer of X" in the body. If a subreddit bans AI-generated text, label the draft a scaffold the human rewrites by hand.
6. Write a 4-week honest participation plan for one real account: answer questions without links, comment helpfully, post only when rules allow; never use several accounts or ask for upvotes.
7. Plan replies: respond to every comment within hours, accept criticism, and update the repo from good feedback. State that nothing was posted.

## Output
Write `distribution/reddit-posts-<date>.md`: Subreddit table with rules and status, Modmail drafts, Post drafts, Participation plan, Reply plan, Sources.

## Done when
- [ ] Each subreddit has its rules summarised from a page you opened (with URL and snapshot date) or is marked Not verified, plus a status.
- [ ] Every draft discloses affiliation in the body.
- [ ] The participation plan relies on one real account.
- [ ] Subreddits that ban promotion are excluded with reasons.

## Do not
- Do not use alts, fake accounts, vote requests or comment seeding.
- Do not post the same text in several subreddits.
- Do not break any listed rule or draft for a subreddit whose rules you could not read.
- Do not state rules, member counts or top-post formats from memory.
