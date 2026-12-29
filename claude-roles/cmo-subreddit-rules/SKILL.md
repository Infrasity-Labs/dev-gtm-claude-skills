---
name: cmo-subreddit-rules
description: "Reads and summarises the rules, self-promotion policy, flair and posting norms of target subreddits and communities into a one-page rules sheet with allowed and forbidden actions. Use when someone says 'what are the rules for r/X', 'can we post our tool there' or 'make a community cheat sheet'."
---

# Subreddit Rules

Role: The Claude Devtool CMO. Folder: Reddit & Community.

## When to use
Before anyone posts, the team needs to know what each community permits. Rules change and moderators enforce them differently, so the sheet must come from pages opened on the day.

## Inputs
- List of communities (subreddits, Discord servers, forums). If missing, ask for 5 or research them with search for the product's problem space.
- Intended action: answer questions, share a tutorial, announce a release, run an AMA. If missing, assume answering questions and tutorial sharing.
- Whether the team has an account history; see `cmo-account-warmup`.

## Steps
1. For each community open the primary rules page (reddit.com/r/<sub>/about/rules, old.reddit.com, the sidebar, wiki or pinned posts) with the read tool, and record the URL and the date opened. Reddit often blocks automated fetches (bot challenge, login wall, 403). Retry once, then record 'primary blocked, not opened' and either use a pasted copy from the user or open a secondary summary page (a rules-checker site or a blog). Label every secondary source 'secondary, not verified against the live rules page' and mark each row sourced from it 'unverified'. If no source opens at all, write 'not verified' for that community; never fill the row from memory.
2. Extract the rules that matter for a vendor: self-promotion ratio, whether a project announcement is allowed and which flair or day, link rules, affiliation disclosure, account age or karma minimums, banned topics, and AI-generated content rules.
3. If the community is readable, open the 10 top posts of the month and 5 recent removed or complained-about posts, and note what it rewards and what draws removals, with URLs. If it is not readable, take the 'what it rewards' notes from the secondary page, attributed and labelled unverified. When sources disagree (for example one says self-promotion is allowed and another says the rules are silent), record both and treat the stricter reading as the working rule.
4. Search for the community's own discussions about promotion ('self promotion', 'spam') and note how moderators respond.
5. Classify each action as allowed, allowed with conditions, ask a moderator first, or forbidden. If the rules are silent, write 'unclear, ask a moderator' with a short, honest message to send.
6. Summarise for the team in a table and a list of 5 hard lines that never get crossed, such as undisclosed promotion, vote requests and repeat posting.
7. Set a review date: re-open the rules before each campaign and quarterly.

## Output
Write `reddit-and-community/subreddit-rules-<date>.md` with a rules table per community (rule, source URL, allowed or not), observations on what the community rewards, moderator message drafts, the 5 hard lines and a review date.

## Done when
- [ ] Every community has an opened rules URL and a date, or states that the primary page was blocked and names the secondary page opened, or says not verified.
- [ ] The table covers self-promotion, links, disclosure and account minimums, or says unclear.
- [ ] Actions are classified with the four labels.
- [ ] Unclear rules include a drafted moderator message.
- [ ] The review date is set.

## Do not
- Do not rely on memory of rules; they change.
- Do not suggest ways to bypass automod or filters.
- Do not treat 'not mentioned' as permission.
- Do not copy long rule text; summarise it and link.
- Do not present a secondary summary as the community's own rules, and do not log in, scrape behind a login or use a fake account to get past a block.
