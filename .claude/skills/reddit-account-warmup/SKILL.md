---
name: reddit-account-warmup
description: "Produces a day-by-day honest warmup checklist for a real employee or founder account before it mentions the product, including profile setup and disclosure. Use when someone says \"warm up our Reddit account\", \"new account keeps getting filtered\" or \"get our team ready to post\"."
---

# Account Warmup

Role: The Claude Reddit Marketer. Folder: Account Health.

## When to use
A named person on the team is about to start participating on Reddit, either with a new account or an old one that went quiet. The goal is a normal, transparent presence that survives spam filters because it is genuine.

## Inputs
- Person's real role and Reddit username (the account must be personally theirs and used by them). If missing, ask.
- Target subreddits (for example from the Subreddit Finder).
- Any previous removals, shadow-filters or bans on this account. If unknown, ask once.

## Steps
1. Verify the basics: verified email, a profile with a real description that states the affiliation (for example "I work on <product>, opinions mine"), avatar, and a display name. Put the affiliation in the profile so every reply can be checked against it.
2. Check the account's state with public pages: open `https://www.reddit.com/user/<name>/` in a logged-out browser window and confirm posts and comments are visible; record the URL, time and exact page text. A page saying nobody goes by that name means a wrong username, a suspended account or an account that does not exist: check the spelling first, then stop and route to the Ban Watch skill. A brand new account with no activity may show an empty profile; recheck after the first comment. If you can only test with a stand-in name, say so and also open a known public profile as a control.
3. Days 1 to 7: browse, subscribe to the target and helper subreddits, read rules, vote naturally on what the person genuinely likes. No links, no posts.
4. Days 8 to 21: leave genuinely helpful comments, 1 to 2 a day on weekdays, in helper subreddits first, then in target subreddits. Each comment must contain information not found in the top reply.
5. Days 22 to 35: join discussions in target subreddits on topics the product touches, still without links unless the answer needs an official doc, and then link to official docs or third-party sources, not the product site.
6. From day 36 on, a product mention is allowed only if gates are met, the community permits it, and the reply discloses the affiliation in the first or last line (see the Disclosure Lines skill). Cap at 1 mention for every 9 non-promotional contributions (guidance, the stricter subreddit rule wins).
7. Keep a warmup log: date, subreddit, action, outcome, any removal. Review it weekly.
8. If a comment is removed or filtered, stop that pattern, read the removal message and update the log; do not resubmit.

## Output
`account-health/account-warmup-<username>-<date>.md`: profile checklist, public-visibility check, the dated day-by-day schedule, mention rules, the log template and a weekly review checklist.

## Done when
- [ ] The profile checklist includes an affiliation statement.
- [ ] The schedule covers 5 weeks and has a no-link phase and a gated mention phase.
- [ ] A logged-out visibility check is part of the plan with a stop rule.
- [ ] The mention ratio is stated with the rule "stricter subreddit rule wins".
- [ ] A log template exists with removal handling.

## Do not
- Create new accounts to replace banned ones, or use any account the person does not truly operate.
- Rotate accounts, use VPN tricks, or schedule bots to mimic activity.
- Hide the affiliation, even during warmup.
- Run warmup for several people from one device in a way that looks like a coordinated ring; each person acts independently and honestly.
