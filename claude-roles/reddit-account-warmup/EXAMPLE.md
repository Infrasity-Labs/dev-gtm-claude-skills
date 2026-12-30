# Example run: Account Warmup

A recorded run of `/reddit-account-warmup` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Mara, our founding engineer, is starting on Reddit next week with her own account. It is fairly new and she is worried about spam filters. Give her an honest warm-up checklist and schedule before she mentions Lattice anywhere.

## The result

# Account warmup: Mara Venn (u/mara_lattice_sample), start Mon 2027-01-04

FICTIONAL person and username for this sample run. Mara operates this account herself, and every action below is hers; nothing is automated or shared.

## 1. Profile checklist (do before day 1)
- [ ] Verified email on the account.
- [ ] Display name and avatar set.
- [ ] Profile description states the affiliation, for example: "I work on Lattice (database migration tool), opinions mine." This line is in the profile so any reply can be checked against it.
- [ ] Two-factor login on (her own device only).
- [ ] Posts and comments visible on the public profile (see section 2).
- [ ] Read Reddit's spam page: https://support.reddithelp.com/hc/en-us/articles/360043504051-Spam (opened 2026-12-29). It says spam is "repeated or unsolicited actions" and names bots, mass-posting and repeatedly sharing old content for karma.

## 2. Public-visibility check (logged out) with stop rule
Open `https://www.reddit.com/user/<name>/` in a logged-out window. Results from the sample run, per the browser clock:
- https://www.reddit.com/user/mara_lattice_sample/ at 2026-12-28 21:37 UTC: the page said "Sorry, nobody on Reddit goes by that name. This account may have been banned or the username is incorrect." This is the expected result here because the username is fictional. For a real account this result means STOP: do not post, route to the Ban Watch skill. If the account is brand new and has zero activity, the profile may simply be empty (not verified in this sample run, no new account was available); a "nobody goes by that name" page needs the username spelling checked first.
- Control: https://www.reddit.com/user/AutoModerator/ at 2026-12-28 21:38 UTC loaded with overview, posts and comments tabs, so the check does distinguish a visible profile.
Repeat the check on day 3, day 8 and then every Monday. Stop rule: if any comment made in the last 7 days is missing when viewed logged out, pause all commenting and use the Ban Watch skill.

## 3. Day-by-day schedule (Mon 2027-01-04 to Sun 2027-02-07, then the gated phase)
Phase A, no links, no posts: Mon 2027-01-04 to Sun 2027-01-10 (days 1 to 7).
- Browse and subscribe to r/PostgreSQL, r/devops, r/golang, r/Backend, r/git, r/commandline.
- Read each sub's rules (see the pages: https://www.reddit.com/r/PostgreSQL/ , /r/devops/ , /r/golang/ , /r/Backend/ , /r/git/ , /r/commandline/ , opened 2026-12-29). Rules seen: r/devops rule 5 requires affiliation disclosure at the top of any post or comment and keeps self-promotion to the weekly thread; r/golang rule 9 limits paid software; r/Backend showed no rules logged out (ask mods).
- Vote only on things she genuinely finds good. No links, no posts, no comments required.

Phase B, helpful comments: Mon 2027-01-11 to Sun 2027-01-24 (days 8 to 21). 1 to 2 comments per weekday, helper subs first (r/git, r/commandline, r/golang), then r/PostgreSQL and r/Backend from day 15. Each comment adds information not in the top reply. Affiliation stays in the profile line; no product mention.

Phase C, topic discussions: Mon 2027-01-25 to Sun 2027-02-07 (days 22 to 35). Join threads on migrations, locks and rollbacks in target subs, without links unless the answer needs an official doc; then link the official doc or a third-party source, never the Lattice site.

## 4. Mention rules (from day 36, Mon 2027-02-08)
A product mention is allowed only if all gates are met: the sub's rules permit it; the product directly solves the stated problem; the reply starts or ends with a disclosure line (see the Disclosure Lines skill). Ratio: at most 1 mention for every 9 non-promotional contributions. This is guidance: the stricter subreddit rule wins, for example r/devops keeps promotion in its weekly thread and r/mysql says "No Self Promotion". Note: Lattice 1.0 is planned in about six weeks from 2026-12-29, which is before day 36; the warmup does not move for the launch, so Mara does not mention the launch until day 36.

## 5. Warmup log template
| Date | Subreddit | Action (comment, vote, read) | Link used? | Score after 24h | Removal or filter? | Notes |
|---|---|---|---|---|---|---|

Removal handling: if a comment is removed or filtered, stop that pattern, read the removal message or the mod comment, copy the text into the log, do not resubmit the same text, and message the mods only with a polite question (Reddit help route: https://support.reddithelp.com/hc/en-us/articles/360043043792-How-do-I-contact-the-moderators-of-a-community , opened 2026-12-29). If the profile check in section 2 fails, run the Ban Watch skill. Never create another account (Reddit lists using multiple accounts to get around a community ban as ban evasion: https://support.reddithelp.com/hc/en-us/articles/360043504811-What-is-ban-evasion , opened 2026-12-29).

## 6. Weekly review checklist (Mondays)
Counts of comments per sub and per week; removals and filtered items; mod messages; visibility check result; whether any comment lacked new information; ratio check (mentions to other contributions); decide the next week's subs.

## Sources
https://support.reddithelp.com/hc/en-us/articles/360043504051-Spam ; https://support.reddithelp.com/hc/en-us/articles/360043504811-What-is-ban-evasion ; https://support.reddithelp.com/hc/en-us/articles/360043043792-How-do-I-contact-the-moderators-of-a-community ; https://www.reddit.com/user/mara_lattice_sample/ ; https://www.reddit.com/user/AutoModerator/ ; sub pages listed in section 3.
