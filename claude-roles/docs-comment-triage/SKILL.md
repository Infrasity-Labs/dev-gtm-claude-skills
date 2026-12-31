---
name: docs-comment-triage
description: "Triages free-text docs comments and feedback into fix, reply, route or ignore with draft replies and owners. Use when asked 'triage docs comments', 'go through the feedback inbox' or 'respond to docs feedback'."
---

# Comment Triage

Role: The Claude Docs Lead. Folder: Feedback.

## When to use
Readers leave comments (widget, GitHub discussions, Disqus, email) and nobody acts consistently. The owner wants a weekly triage that closes the loop.

## Inputs
- Comments with page and date. If missing, ask for the inbox export. Ratings with no text are counted but not triaged; list them under ignored items.
- The page text to check against. If a page cannot be opened, say which source you used instead.
- A way to reply, if any, and whether replies are public. If unknown, draft replies only.
- Ownership map: who handles docs, product bugs and support. If missing, use role names.

## Steps
1. Strip personal data and number each comment. Keep the page URL.
2. Classify each: error in docs, missing content, confusing content, product bug, feature request, support question, spam or noise.
3. Verify each claim before acting: open the page and check whether the comment is right. If the live page is not available, check against the best source you have (page text file, release notes, tickets) and name it. Record the evidence with file and line, and mark comments that cannot be reproduced or whose page text is unavailable.
4. Decide the action: fix now (under 15 minutes), queue, route to product or support, reply only, ignore. Give a reason.
5. Draft a short reply where a reply is useful: thank, state what you will change or the answer, link the page. Never promise dates.
6. Group duplicate comments and count them; one fix may close several.
7. Produce the triage table sorted by action and urgency and a list of fix tickets ready for the queue.

## Output
Write `feedback/comment-triage-<date>.md` with: counts by class; triage table (id, page, class, verified, action, owner); reply drafts; fix-ticket list; ignored items with reasons.

## Done when
- [ ] Every comment has a class, verification note and action.
- [ ] Replies exist for each reply-worthy comment and avoid dates or promises.
- [ ] Duplicates are grouped with counts.
- [ ] Fix tickets list the page, line and expected change.

## Do not
- Do not accept a comment as true without checking the page.
- Do not expose commenter identity.
- Do not reply defensively.
