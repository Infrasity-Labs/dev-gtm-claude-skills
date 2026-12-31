---
name: reddit-ban-watch
description: "Produces a ban and filter watch routine plus a status report that checks whether team accounts, posts and comments are visible and in good standing. Use when someone says \"are we shadowbanned\", \"our comments disappear\" or \"set up ban monitoring\"."
---

# Ban Watch

Role: The Claude Reddit Marketer. Folder: Account Health.

## When to use
Replies get no engagement, a team member suspects a spam filter or ban, or the team wants early warning before it scales activity. The output tells the team whether the problem is the account, a subreddit, or the content.

## Inputs
- Usernames of real team accounts and recent URLs of posts or comments that look invisible. If none, ask for the username and the last 3 items posted.
- Subreddits involved.
- Any modmail or inbox notices the person has received (pasted text). If none, ask whether there were any.

## Steps
1. For each account open `https://www.reddit.com/user/<name>/` in a logged-out window and record whether it loads, shows a suspension banner, or says nobody goes by that name. That last page is ambiguous (typo, nonexistent account or suspension), so confirm the username with the owner before concluding anything. Record URLs, the time and the exact page text.
2. For each recent item, open its permalink logged out. Check whether the text is visible, shows "[removed]", or "[deleted]". A comment with an empty body and a very low score may only be collapsed, not removed; look for a removed label. Differentiate: removed by mods, removed by spam filter, deleted by author. The thread's removal label and any mod comment tell you which. If an item cannot be opened (a pasted or placeholder permalink), write "not checked" with the reason, classify it only as provisional from the pasted notice, and say the logged-out check is still owed.
3. Classify the situation: (a) sitewide suspension (profile shows suspension), (b) subreddit ban (item invisible only in one sub and a ban message exists in modmail), (c) spam filtering of one account (several subs affected), (d) content issue (one item removed with a rule cited), (e) no problem found. Evidence is a page you opened or a pasted notice, labelled as such.
4. For each classification give the correct next action: suspension means follow the official appeal route at Reddit help and stop, subreddit ban means go to the Ban Recovery skill, spam filtering means pause posting, review for undisclosed or repetitive links and ask mods or support, content issue means log in the Removal Log skill.
5. Build the standing watch routine: weekly logged-out check of each account profile and of the last 5 items, with a log of date, result and action.
6. Define thresholds that pause promotion: two removals in a week, any unexplained invisible item, or any modmail warning.
7. Document escalation: who owns the account, who writes to mods, and a rule that the person never tries to evade by creating another account.

## Output
`account-health/ban-watch-<date>.md`: a table per account and item (URL, check result, class), the verdict, next actions, the weekly checklist and pause thresholds.

## Done when
- [ ] Every account and item was checked logged out with URL, time and result recorded, or is marked "not checked" with the reason and a provisional class.
- [ ] Each problem has one of the five classifications with evidence.
- [ ] Next actions point to official appeal or modmail routes, never evasion.
- [ ] A weekly routine and pause thresholds are included.

## Do not
- Suggest a new account, VPN or "fresh start" to get around a ban.
- Declare a shadowban from a single invisible item without logged-out checks.
- Contact mods with unverified accusations.
- Delete content that may be evidence before it is logged.
