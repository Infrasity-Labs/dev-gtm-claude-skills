# Example run: Ban Recovery

A recorded run of `/reddit-ban-recovery` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our teammate u/lattice_dev2_sample got banned from r/devops. How do we appeal and recover? We do not want to make it worse.

## The result

# Ban recovery plan: u/lattice_dev2_sample, banned from r/devops, 2026-12-29

Based on sample data: the ban message, the account and the two items are invented for this sample run. The subreddit rules and Reddit Help pages cited were opened on 2026-12-29 (IST). Nothing was sent.

## First rule of this plan
Do not evade the ban. No second account, no new account, no posting in r/devops from any other account, no VPN or proxy tricks, and no asking a friend or teammate to post for u/lattice_dev2_sample. Ban evasion is itself a Reddit Rules violation and can lead to a sitewide suspension.

## 1. Classification
- Action type: subreddit ban (a moderator action in one community), permanent, citing rule 5, issued 2026-12-28 (sample message). Not a sitewide suspension and not a rate limit.
- Official routes found:
  - Sitewide route (not the one needed here): Reddit says a sitewide ban notice arrives in the inbox with instructions, and an appeal can be filed within six months of receiving the ban: https://support.reddithelp.com/hc/en-us/articles/360045734511-My-account-was-banned-for-violating-Reddit-Rules . For spam, inauthentic activity or ban evasion the page says to follow the appeal link given there: https://support.reddithelp.com/hc/en-us/articles/360045734911-My-account-was-banned-for-spam-inauthentic-activity-or-ban-evasion . The appeal form itself needs a login and was not opened (https://www.reddit.com/appeal redirected to a login page).
  - Subreddit route: the same help page says a community ban is issued by that community's moderators, who message the banned user; the moderators decide, so the appeal goes to them. Modmail is the shared inbox moderators use for requests from community members: https://support.reddithelp.com/hc/en-us/articles/15484162851860-What-is-mod-mail-and-how-do-I-access-it . Reply to the ban message, or message the mods through the subreddit's modmail. A third-party guide that I opened says the same and says never message individual moderators and never appeal twice: https://www.unfamiliar.io/reddit-ban-appeal (third party, not Reddit policy). Reddit's own text on this point: community moderators decide who participates, per https://support.reddithelp.com/hc/en-us/articles/360043504811-What-is-ban-evasion .
- Rules read: r/devops sidebar rules 3, 5 and 8 on 2026-12-29: https://www.reddit.com/r/devops/ . Sitewide spam and disruption pages: https://support.reddithelp.com/hc/en-us/articles/360043504051-Spam and https://support.reddithelp.com/hc/en-us/articles/360043066412-Disrupting-Communities . Reddit's rules page: https://redditinc.com/policies/reddit-rules .

## 2. Reconstruction (Removal Log format)
| Date | Sub | Type | Item | Removed by | Rule | Fair? |
|---|---|---|---|---|---|---|
| 2026-12-22 | r/devops | comment | blog link with UTM, disclosure at bottom (placeholder, not opened) | AutoModerator | rule 5 | Yes. Rule 5: "Self promotion goes in the weekly self promotion thread"; affiliation "at the top"; posts "not link to external blogs". |
| 2026-12-27 | r/devops | comment | same link again in another thread (placeholder, not opened) | not applicable; led to ban | rule 5 | Yes, and worse: it repeated the removed content. |

Honest read: the team broke rule 5 three ways (promotion outside the weekly thread, external blog link, disclosure at the bottom) and then reposted the same link after a removal, which looks like ignoring the moderators. The ban is explainable. Related: the r/golang comment of 2026-12-26 was removed for an unknown reason; keep it out of this appeal, but treat it as a warning sign.

## 3. Appeal draft (modmail to r/devops, 122 words)
> Hi r/devops mods, I am u/lattice_dev2_sample and I work on Lattice, a database migration tool. I understand I was banned under rule 5 for promoting Lattice with an external blog link outside the weekly thread, and for posting the same link again after my first comment was removed. That was my mistake. I should have stopped and asked. Since then I have not posted in the sub, I have read rules 3 and 5, and my team has agreed that any future mention goes only in the weekly thread, with the disclosure first and no tracking links. I would appreciate a review of the ban when you have time. If the answer is no, I understand and will respect it. Thank you.

Send it once, as a reply to the ban message, from this account only, in modmail. No chat messages to individual moderators.

## 4. Waiting and follow-up rules
- Send one appeal only. Do not resend, do not message moderators individually, do not post about the ban elsewhere or on other platforms.
- Wait 7 days (to 2027-01-05 if sent 2026-12-29), or longer if the mods state a response time.
- After the wait, one polite follow-up in the same modmail thread if modmail is still open: "Just checking whether you had a chance to look at my appeal. No problem if the answer is no." Then stop.
- If the answer is no, or no reply after the follow-up, accept it as final. The permanent ban stands; do not return to r/devops on any account. A teammate may take part in r/devops only with their own account, in compliance with the rules, and never to post for this person.

## 5. 30 day pause and re-entry checks
- 2026-12-29 to 2027-01-28: no promotional activity (no Lattice mentions or links) from u/lattice_dev2_sample in any subreddit. Allowed: helpful, non-promotional answers in communities where the person has a real interest, within each sub's rules. The founder account follows the same pause for borderline mentions (the same rules were broken once by the team).
- 2027-01-28: before any mention, rerun Rules Check on the specific draft, Activity Mix on both accounts (the dev2 account has a promo-heavy history), and Ban Watch on r/golang and the other subs where this account is active. Resolve the unknown r/golang removal first (see the Removal Log modmail draft).
- Subreddit-specific: no return to r/devops while banned; the ban is not time-limited.

## 6. Prevention list
1. Self-promotion only where the sub explicitly allows it, in the thread the rules name; disclosure in the first line.
2. No external blog links, no UTM parameters, no shorteners in comments.
3. After any removal, stop and ask the mods; never repost the same link or content elsewhere.
4. Two removals in a week by one account means the account stops for the week (Cadence Guard tripwire).
5. Share this plan with the three-person team, including the founder, and log it in the Removal Log.
