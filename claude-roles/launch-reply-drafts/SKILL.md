---
name: launch-reply-drafts
description: "Drafts replies to real Hacker News comments in the maker voice from a pasted thread, with tone, facts and a hold-back list. Use when the user pastes comments and says \"draft replies to these\", \"respond to this HN thread\" or \"help me answer this critic\"."
---

# Reply Drafts

Role: The Claude Launch Lead. Folder: Hacker News.

## When to use
The Show HN is live or the thread is exported, and the maker needs good replies quickly. Replies must answer first, admit what is true in the criticism and never read like marketing. The skill outputs drafts for the maker to edit and post personally.

## Inputs
- The pasted comments or the URL of the thread. If only a URL, open it and work from the public text. If comments are missing, ask for them.
- The comment prep briefing and product facts. If no briefing exists, use the product facts only and mark unknowns.
- Maker voice sample. If none, plain first person, short sentences.

## Steps
1. Read the whole thread, not only the comment to answer. Classify every comment, top-level and nested: question, praise, criticism, bug, feature ask, off-topic, hostile, or "maker reply" for replies the maker already posted. Record the count per class and say which classes had none. If the thread is not the maker's own (a practice run), label every draft "illustrative, not for posting".
2. Prioritize the replies: unanswered questions first, then bugs and fair criticism, then praise. Choose the 10 or fewer that most affect how a reader judges the product.
3. For each, draft a reply of 120 words or fewer that answers in the first sentence, concedes what is correct, adds one fact or link, and ends without a call to action. Match the maker voice.
4. Verify every factual claim in the draft against the product facts or the prep briefing; if it cannot be verified, rewrite it as "I do not know yet" and flag it for the engineer.
5. For criticism of the competitors or comparison, use only facts from pages you opened and cite the URL in the notes, not in the reply body unless useful.
6. Mark comments to leave alone: trolling, bait, personal attacks, and give a one-line reason. Suggest at most one calm reply to a hostile comment, then stop.
7. Add the disclosure line for the reply if the account is a team member, and a reminder that no one should be asked to upvote the post or replies. Remind the maker that the guidelines ask for comments written by humans, so each draft is a starting point to rewrite by hand before posting.

## Output
One file `hacker-news/reply-drafts-<date>.md` with: Thread summary and class counts, Priority list, Drafts (comment excerpt or ID, class, draft reply, facts used, flag), Leave-alone list with reasons, Items for the engineer.

## Done when
- [ ] Every comment in the thread is classified and counts are given.
- [ ] Each draft is 120 words or fewer and answers in its first sentence.
- [ ] Every factual claim is traceable to a product fact, a briefing item or an opened URL.
- [ ] A leave-alone list exists with reasons.
- [ ] Unknown facts are flagged rather than guessed.

## Do not
- Do not post replies for the user or suggest posting from another account.
- Do not argue with trolls or reply in anger.
- Do not guess an answer to a technical question.
- Do not use marketing phrases in replies.
- Do not include commenter usernames; refer to comments by ID and short excerpt.
