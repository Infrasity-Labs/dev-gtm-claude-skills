---
name: reddit-activity-mix
description: "Produces an audit of an account's recent Reddit activity against a healthy mix of helpful comments, posts and product mentions, with corrections. Use when someone says \"is our account too promotional\", \"check our 9 to 1 ratio\" or \"audit our Reddit activity\"."
---

# Activity Mix

Role: The Claude Reddit Marketer. Folder: Account Health.

## When to use
The team has been active for a few weeks and needs to know whether the account's footprint looks like a community member or like an advertiser. Run it every two weeks, and before any launch.

## Inputs
- Reddit username(s) of real team members and permission to review them. If missing, ask.
- Or an activity export the person pastes. A pasted log counts as the data source.
- The strictest self-promotion ratio among target subreddits (from the Rules Digest). If unknown, use 9 non-promotional contributions to 1 promotional as a working guess and label it "assumption".

## Steps
1. Open each public profile page (overview, comments, submitted) and list the last 50 items, or read the pasted log. Record URLs or the log source.
2. Classify every item: helpful non-product, product mention with disclosure, product mention without disclosure, own content post, off-topic or social, removed or deleted. If a pasted log does not say whether a reply names the product, mark it "unclassified" and never guess; ask the owner to open the item, or carry it as an unknown.
3. Count by category overall and by subreddit. Compute the promotional share per subreddit (own content plus product mentions divided by all items). With unclassified items, give a range: minimum counts them as non-promotional, maximum counts them as promotional.
4. Check the distribution: is more than half of the activity in one subreddit, are all comments in the first hour after a post (a sign of reactive spamming), are many comments short one-liners, do links go to one domain.
5. Compare with the subreddit-specific rules: flag any subreddit where the share exceeds its limit, or any promotional item without disclosure.
6. Check quality signals: average score of helpful comments versus promotional ones, replies received, removals, and mod messages.
7. Write corrections: the next 14 days' target mix, which subreddits to rest, what to stop, and any past comments to edit to add a disclosure line (editing a disclosure in is fine and honest).
8. Record a headline verdict: Healthy, Watch, or Pause promotional activity.

## Output
`account-health/activity-mix-<date>.md`: data source, category counts table, per-subreddit promotional share, flags with item URLs, a verdict, and the 14 day correction plan.

## Done when
- [ ] Every counted item is traceable to a profile URL or log row.
- [ ] Promotional share is computed per subreddit and compared with a stated limit.
- [ ] Any undisclosed product mention is flagged individually.
- [ ] The verdict and a 14 day target mix are stated.
- [ ] The ratio assumption is labelled if rules were not checked.

## Do not
- Delete history or old comments to clean the ratio; fix with honest additions, not erasure.
- Advise padding the ratio with throwaway filler comments.
- Review accounts the owner has not agreed to share.
- Calculate on fewer than 20 items without saying the sample is too small.
