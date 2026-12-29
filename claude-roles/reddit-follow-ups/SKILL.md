---
name: reddit-follow-ups
description: "Produces a follow-up plan and drafts for replies that got answers, questions, criticism or silence, including when to update a thread with an outcome. Use when someone says \"they replied to our comment\", \"how do we follow up on Reddit\" or \"handle pushback in a thread\"."
---

# Follow-ups

Role: The Claude Reddit Marketer. Folder: Replies.

## When to use
Replies have been posted and some have responses. The team needs to answer well, handle criticism without arguing and close the loop, because most of the value of Reddit is in the second message.

## Inputs
- Links to posted replies with their current comments (open them), or pasted threads. If missing, ask for the permalinks.
- The original draft and disclosure used.
- Product facts and the support handoff route if one exists.

## Steps
1. Open each permalink and read replies, votes (as shown) and the poster's latest messages. Record URLs and times. Check for mod comments or removals first. If the responses are only pasted text, say so, treat each pasted row as read, and state that mod comments and removals could not be checked.
2. Classify each response: Thanks, Follow-up question, Technical disagreement, Hostile or "you're an ad", Bug report or complaint about the product, Silence after 3 days.
3. For a follow-up question: answer directly and specifically within 24 hours, add one source if you rely on a fact, and avoid repeating the product mention.
4. For disagreement: check whether they are right, opening the other tool's official page for any fact you rely on and citing its URL. If yes, say so, and if the original comment contained the error, correct it with an "Edit:" line. If it is a preference you cannot verify, do not dispute it; agree with the documented part. If they are wrong, give evidence politely once; do not continue an argument beyond two exchanges.
5. For hostility or "this is an ad": acknowledge, point to the disclosure, offer to remove the mention if the mods prefer, and do not argue. If the sub's mods flag it, comply at once.
6. For bug reports: thank them, ask for version and a reproduction, route it to the Support Handoff skill, and do not promise dates you cannot confirm.
7. For silence: do nothing, or if the problem was solved later and relevant, add one short update with the outcome only if it helps future readers.
8. Log each follow-up and the outcome, noting patterns worth content (the same question three times is a docs gap).

## Output
`replies/follow-ups-<date>.md`: per permalink, the classification, the draft response, any edit to apply, the support handoff if relevant, a log table, and a short list of docs or content gaps found.

## Done when
- [ ] Every permalink was opened and classified.
- [ ] Each draft response answers the actual message and avoids repeating the pitch.
- [ ] Hostile cases are handled by disclosure and de-escalation, with a two-exchange limit.
- [ ] Bug reports are routed with a reproduction request.
- [ ] Content or docs gaps are listed from the repeat patterns.

## Do not
- Argue with critics, downvote them, or ask colleagues to upvote or pile on.
- Make unreleased feature promises.
- Delete comments to hide criticism; edit with a correction instead.
- Use a second account to defend the product.
