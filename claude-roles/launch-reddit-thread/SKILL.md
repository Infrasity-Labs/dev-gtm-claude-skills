---
name: launch-reddit-thread
description: "Plans and drafts a compliant, disclosed launch post for the right subreddits after reading each community rules and past self-promotion outcomes. Use when the user says \"post our launch on Reddit\", \"which subreddits allow this\" or \"draft a Reddit thread\"."
---

# Reddit Thread

Role: The Claude Launch Lead. Folder: Community.

## When to use
The user wants developer communities on Reddit to know about the release. Reddit punishes promotion that ignores local rules and the 90 percent norm of contributing. The skill chooses where a post is permitted, drafts a post that gives value and states the author affiliation, and avoids spam signals.

## Inputs
- Product, news and links. If the product has no free way to try, note that many subreddits will not allow the post.
- The Reddit account that will post, its age and history. If the account is new or has no history, say so and recommend building real participation first; never suggest fake or purchased accounts.
- Launch date and who can answer comments for six hours.

## Steps
1. List 8 to 12 candidate subreddits from the product category (for example r/golang, r/PostgreSQL, r/devops, r/webdev, r/selfhosted, r/opensource). Open each community page and its rules, and for each record the URL, member count as shown, and the exact rules on self-promotion, project showcases, links, flair and AI-written content. If fetching the page fails (Reddit often blocks plain fetches and rules.json), open it in a browser tool and read the rules in the sidebar. If only rule titles show, say "titles only". Logged-out pages may not show the member count: write "not shown", never guess.
2. Mark each candidate as allowed, allowed with conditions (for example only on a specific day or thread), or not allowed. Where a rule is unclear or only its title was readable and the title does not settle it, write "ask the moderators first" and draft the modmail rather than posting. Also check whether the community bans AI-written posts; if so, tell the user the draft is an outline they must rewrite in their own words.
3. Read the top and recent posts of the last month in each allowed subreddit that show a project (search the sub for "I built" or "show"), noting what was upvoted, with URLs and vote counts as shown. Removals are not visible when logged out: say "not verified". If the search fails or you ran out of time, say which subs were not searched.
4. Draft one post per allowed subreddit, tailored: a title that says what it is in plain words, a body that states "I am the author" at the start, the problem, what it does, the honest limits, a link, and a question for the community. No marketing tone and no identical text across subs; stagger the postings across days.
5. Write the comment plan: replies within the first two hours, answer questions, accept criticism, never ask for votes, never use other accounts, and report removals politely rather than reposting.
6. Write the account readiness check: age, history of real participation in the target subs, and the 9 to 1 style balance of participation to self-promotion that the user can honestly meet.
7. Write the modmail template for unclear rules and the plan if a post is removed.

## Output
One file `community/reddit-thread-<date>.md` with: Subreddit table (name, URL, rules summary, allowed status, evidence), Past project posts reviewed (URLs), Drafts per allowed sub, Comment plan, Account readiness check, Modmail template, Removal plan.

## Done when
- [ ] At least eight subreddits were checked via their rules pages with URLs and an allowed status each.
- [ ] Each draft states the author affiliation in its first line and differs from the others.
- [ ] Drafts are only written for subreddits marked allowed or allowed with conditions.
- [ ] The account readiness check is honest about account history.
- [ ] A modmail template and a removal plan are included.

## Do not
- Do not recommend fake accounts, vote manipulation, or posting from several accounts.
- Do not post where rules forbid it.
- Do not hide that you are the author.
- Do not post identical text in several subreddits on one day.
