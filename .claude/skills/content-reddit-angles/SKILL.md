---
name: content-reddit-angles
description: "Finds the subreddits and discussion angles where a post could be genuinely useful, with rule checks and non-promotional contribution plans. Use when asked \"how should we share this on Reddit\", \"which subreddits fit\" or \"reddit angles for our article\"."
---

# Reddit Angles

Role: The Claude Content Engineer. Folder: Distribution.

## When to use
A post may help people already asking related questions on Reddit. The plan must follow each community's rules and the platform self-promotion norms, and disclose affiliation. It produces angles and drafts, not posts made from fake accounts. Nothing is posted by this skill.

## Inputs
- The post and its main insight.
- The account that will post. It must be a real, disclosed account with its own history. If none exists, recommend building participation first and say so.
- Product brief for context.

## Steps
1. List 8 to 10 candidate subreddits from topic keywords. Record each URL and member count with the page it came from.
2. Read each subreddit's rules, sidebar and pinned posts on reddit.com (use a browser tool if one is available). Reddit often blocks automated readers. If it does, say so, then read a rules mirror page you actually open and label it "secondary source, verify on reddit.com before posting". If no page shows the rule, write "not verified" and exclude that subreddit.
3. Quote the self-promotion rule verbatim with the URL it was read on. Mark each community allowed, restricted (needs history, a ratio or a flair), or forbidden. If you could not open recent top posts or threads, write "threads not opened" and tell the human to review them before posting.
4. For allowed or restricted communities write an angle: a reply to an existing question that gives a summary of the insight with the link as supporting reference, or a discussion post that asks a real question and shares findings.
5. Draft each contribution value-first: the answer stands without the link, and the affiliation is disclosed in the first lines ("I work on X").
6. Define the account rule: use only a real account, no vote manipulation, no coordinated upvoting, no throwaway accounts to evade rules.
7. Add a response plan: reply to criticism with facts, accept corrections, and never post the same link in several subreddits at once. Add a cadence and a Do-not-post list.

## Output
Write `distribution/reddit-angles-<date>.md` with a subreddit table (name, URL, size, quoted self-promo rule with source URL, verdict), 3 to 5 angle drafts with disclosure, a posting cadence, and a Do-not-post list.

## Done when
- [ ] At least 6 subreddits are checked and each has its self-promotion rule quoted with a URL.
- [ ] Each drafted angle includes a visible affiliation disclosure.
- [ ] Communities that forbid promotion are marked and excluded.
- [ ] Drafts work without the link and add value.
- [ ] The plan prohibits fake accounts, vote manipulation and cross-posting spam.

## Do not
- Do not draft replies that hide that the author works on the product.
- Do not suggest alt accounts, upvote rings or deleting and reposting after removal.
- Do not invent subreddit rules or sizes, and do not present a mirror page as the official rule.
- Do not post to subreddits whose rules you did not read.
- Do not work around Reddit's bot blocks with fake logins or evasion tools.
