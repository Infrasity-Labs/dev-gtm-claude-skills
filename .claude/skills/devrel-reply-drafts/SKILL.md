---
name: devrel-reply-drafts
description: "Drafts honest replies to developer questions, criticism and comparison threads on X, LinkedIn, Hacker News, Reddit and forums, with disclosure and community-rule checks. Use when asked to \"reply to this thread\", \"answer this complaint\" or \"respond to mentions\"."
---

# Reply Drafts

Role: The Claude Head of DevRel. Folder: Social.

## When to use
People mention or ask about the product or the problem space in public and the team wants fast, helpful, non-defensive replies. Applies to threads the user provides; no scraping, no sock accounts.

## Inputs
- Thread text or links with the author handle and date. If missing, ask the user to paste the thread; do not log in anywhere.
- The user identity and role to disclose.
- Link to the venue rules (subreddit rules, HN guidelines, Discord rules). If missing, open the venue rules page and record the URL.

## Steps
1. Read each thread fully and its venue rules. Record the URLs. For your own community server, use its rules channel; if you cannot open it, say so and use the platform guidelines page. If the venue bans generated or AI-edited text (Hacker News does), do not write paste-ready text for it: give an outline of points the person writes in their own words. If self-promotion is not allowed or needs a ratio, say that this reply must not mention the product unless the question asks for it.
2. Classify each message: question, bug, criticism, comparison request, praise, bait. Decide whether a reply is warranted; list the ones to skip, with reasons.
3. Draft the reply: lead with the answer, give the exact command or link, own mistakes plainly, and state the affiliation in the first or second sentence. Keep to 60 to 120 words for chat, up to 150 for forums.
4. For comparison threads, open the competitor docs, record URLs, and state only documented differences, naming what the competitor does well. Never claim superiority without evidence.
5. For criticism, acknowledge the valid part, give what you will check or fix, and take long debates to a better venue only if the person agrees. Never argue about tone.
6. Add the follow-up action for each reply: file the item in the feedback log, create a docs ticket, or notify the engineer, with the item id.
7. Provide a pre-post checklist: affiliation disclosed, rules followed, no private data, no promise of dates, the account is the real person own account, and wait for a second review on sensitive threads.

## Output
One file `social/reply-drafts-<date>.md` with: Thread index with venue rule notes, Reply drafts per thread (type, draft, disclosure, follow-up), Skip list with reasons, Pre-post checklist.

## Done when
- [ ] Every drafted reply discloses the affiliation and fits the venue rules noted with a URL.
- [ ] Replies lead with a direct answer or link.
- [ ] Comparison claims are supported by opened pages or avoided.
- [ ] Each reply has a follow-up action or a reason to skip.
- [ ] A pre-post checklist is included.

## Do not
- Do not use fake or secondary accounts, or ask others to reply for you.
- Do not reply with undisclosed promotion.
- Do not argue with trolls or reveal private information.
- Do not promise features, dates or discounts.
