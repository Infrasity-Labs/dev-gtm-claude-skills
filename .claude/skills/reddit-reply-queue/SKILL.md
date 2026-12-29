---
name: reddit-reply-queue
description: "Produces a working reply queue with owners, deadlines, status and daily limits so threads get answered by real people without bursts. Use when someone says \"organise our Reddit replies\", \"who answers what\" or \"build a reply queue\"."
---

# Reply Queue

Role: The Claude Reddit Marketer. Folder: Thread Watch.

## When to use
Scored threads exist and more than one person will reply. The team needs a shared queue that keeps answers timely, each reply owned by a person with the right expertise, and total activity within safe limits.

## Inputs
- Ranked threads (from the Intent Score skill, for example `thread-watch/intent-score-<date>.md`). If missing, ask for the thread list.
- Team members: names, expertise, Reddit usernames, time available per day. If missing, assume one person with 45 minutes a day and state it.
- Cadence limits (from the Cadence Guard skill or the Rules Digest). If missing, use at most 5 replies per person per day and no more than 2 in the same subreddit per day as a conservative guess, labelled "assumption".

## Steps
1. Create the queue from the ranked threads. Keep only actions marked Answer or Watch.
2. Assign each item to the person whose real experience fits (the replier must truly know the topic, must be the account holder, and must be past warmup in that subreddit). If nobody fits, mark the item Skipped with that reason instead of assigning it.
3. Set a due time by freshness, stating the clock you use (UTC and the queue creation time; for pasted rows count the pasted age from that moment): P1 threads within 4 working hours, P2 within 24 hours, P3 in the weekly batch. Compute each expiry from the thread's creation time (48 hours old) and write the expiry time on rows that expire soon.
4. Apply daily limits per person and per subreddit; items beyond the limit move to tomorrow, never to another person's account just to beat the limit.
5. Define statuses: New, Drafting, Needs review (tone and disclosure), Posted, Skipped, Expired. Every Posted item records the permalink and the time.
6. Add a pre-post checklist that applies to each item (one template referenced by every row is fine): read the thread again, confirm no new answer made it redundant, check the rules verdict, include disclosure if the product is mentioned.
7. Define the weekly review: counts by status, median time to reply, replies that got removed, and queue items skipped with reasons.
8. Include an escalation lane: threads about bugs or complaints go to the Support Handoff skill, threads naming the product wrongly go to Brand Mentions.

## Output
`thread-watch/reply-queue-<date>.md` containing the queue table (thread URL, subreddit, owner, due, priority, status, notes), the daily limits, the per-item checklist, and the weekly review template.

## Done when
- [ ] Every queue item has an owner whose expertise is stated and a due time.
- [ ] Daily limits per person and per subreddit are written with their source or the assumption label.
- [ ] Statuses and the permalink-logging rule are defined.
- [ ] The pre-post checklist includes rules and disclosure checks.
- [ ] An escalation lane exists for bugs and complaints.

## Do not
- Reassign replies to other accounts to bypass limits.
- Queue replies in bursts across many threads within minutes.
- Assign a reply to someone who does not know the topic.
- Auto-post from the queue; every reply is written and sent by the person.
