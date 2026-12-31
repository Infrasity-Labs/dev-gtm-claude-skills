---
name: reddit-answer-updates
description: "Produces a refresh plan and update drafts for older Reddit threads where the accepted answers are outdated, so accurate information is available to readers and AI tools. Use when someone says \"update old Reddit answers\", \"that thread is outdated and still cited\" or \"refresh our old comments\"."
---

# Answer Updates

Role: The Claude Reddit Marketer. Folder: AI Answers.

## When to use
A cited or highly ranked thread contains advice that is stale (a tool changed, a bug was fixed, a version was deprecated) or contains a comment written by the team that needs correcting. The aim is accuracy for future readers.

## Inputs
- Thread URLs from the Cited Threads output or the team's own old comments. If missing, ask for at least three URLs.
- Facts that changed, with source links (release notes, docs, changelog). If missing, find them in the official docs and open them.
- The text of any team-written comment to update, if one is in scope.
- The replier's account and the rules verdict for the subreddit. If the rules were not read, write "rules not verified" and hold the draft.

## Steps
1. Open each thread and record its date, whether comments are open (an archived notice or an `archived` flag on the post means Reddit blocks new comments; if neither is seen, write "no archive notice seen"), and its current top answers.
2. Mark every statement that is outdated or wrong, quoting the short phrase and the author's username only if public, and write the correct fact with a source URL that you opened. Distinguish "wrong" from "different opinion" and from "incomplete". If a thread has nothing outdated, record "no correction needed" and stop for that thread; never manufacture an error.
3. Decide the action per thread: Reply with correction or addition (if open), Edit own comment (if it is the team's), Post a new up to date thread (only if the sub allows and the topic is substantial, otherwise skip), Nothing possible (archived and not ours).
4. Draft the correction: start with what changed and since which version or date, give the new approach, link the official source, and be kind to the original answerer. Disclose affiliation if the new approach involves the team's product.
5. For the team's own old comments, write the edit as an appended "Update (date):" line; never erase the original so that replies still make sense.
6. Draft an honest, neutral note for any thread where the product used to have a limitation that no longer exists, with a link to the release notes, and only where a mention is permitted.
7. Schedule: spread updates across days within cadence limits and add a log template with columns for date, thread, permalink and result. Never post from this skill; the drafts are for human review.
8. Set a recheck date, 30 days out, to open the threads again and see whether the corrections remain and are upvoted.

## Output
`ai-answers/answer-updates-<date>.md`: a table (thread URL, state, outdated statements, correct fact with source, action, draft text), the update log template and the recheck date.

## Done when
- [ ] Each outdated statement is paired with a correct fact backed by an opened source.
- [ ] Archived or locked threads are marked and not given a reply plan.
- [ ] Edits to the team's own comments are appended updates, not rewrites.
- [ ] Drafts disclose affiliation wherever the product is involved.
- [ ] A recheck date is set.

## Do not
- Rewrite history by deleting or silently changing old comments.
- Call other people's answers wrong when it is a matter of opinion.
- Update many threads in one burst to push citations.
- Claim fixes that the release notes do not support.
