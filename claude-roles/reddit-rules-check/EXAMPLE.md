# Example run: Rules Check

A recorded run of `/reddit-rules-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Lattice's founder wants to reply to a thread in r/devops today. Run a pre-flight check on this draft against the rules and tell me if it can go. Account is u/lattice_founder_sample.

## The result

# Rules check: r/devops, reply to an Atlas vs Liquibase thread

Date: 2026-12-29 (checked 02:00 IST, 2026-12-28 20:30 UTC). Account: u/lattice_founder_sample (fictional). Product: Lattice (fictional). The draft, account and thread are sample files; the subreddit rules and Reddit policies below were opened live. Nothing was posted.

## Decision: ASK MODS FIRST (with a corrected draft ready if they agree)

Reason: the draft has five fixable Fails, but even after the fixes a product mention inside a discussion comment sits on a borderline of r/devops rule 5 ("Self promotion goes in the weekly self promotion thread", yet "we won't mind you promoting projects you're part of" with affiliation disclosed at the top). The stricter reading is to ask. The safe route without waiting is to answer the question with no product mention and put Lattice in the Weekly Self Promotion Thread (an AutoModerator thread pinned in Community highlights on the day I opened the page).

## Sources opened (all on 2026-12-29, about 02:00 to 02:30 IST)
- r/devops front page with the sidebar rules, pinned posts and highlights: https://www.reddit.com/r/devops/ (rules 1 to 8 read in full; "Weekly Self Promotion Thread" shown under Community highlights)
- r/devops search for the product domain, scoped to the sub: https://www.reddit.com/r/devops/search/?q=lattice-sample&restrict_sr=1&sort=new (result: "we couldn't find any results")
- Reddit Rules: https://redditinc.com/policies/reddit-rules (Rule 2 spam and community rules, Rule 5 be authentic)
- Spam policy: https://support.reddithelp.com/hc/en-us/articles/360043504051-Spam
- Disrupting Communities (vote manipulation, ban evasion): https://support.reddithelp.com/hc/en-us/articles/360043066412-Disrupting-Communities
- Not opened: an r/devops wiki page (the sidebar rules showed no wiki link I could confirm), so any wiki rules are "not verified". No previous digest existed to compare with, so "changes since the digest" is not applicable.

## Sitewide principles, in my words
Reddit asks people to take part in communities where they have a real interest and not to spam. Content that mainly funnels readers to a business you own deserves care about frequency. Spam includes unsolicited repeated promotion and tools that fake activity. Rule 5 bars deceptive impersonation or misleading others. Vote manipulation covers multi-account and coordinated voting. The pages I read do not explicitly name "asking readers to upvote", so I treat that as a stricter-reading call and not a sitewide Fail.

## Checklist
| Item | Result | Evidence |
|---|---|---|
| Self-promotion rule and ratio | Unknown / borderline | r/devops rule 5: promotion goes in the weekly thread; affiliation must be disclosed at the top; promoting your own projects is tolerated but "if this is your sole purpose in this subreddit we don't want it". No numeric ratio stated. Sample log has 2 replies in the fictional r/sample_devops and none in the real sub. |
| Link policy: domains, shorteners, UTM | Fail | Rule 3 forbids URL shorteners, referral links and "other disingenuous marketing tactics". The draft's URL carries utm_source and utm_medium tracking. Rule 5 also says posts should be self-contained and not link to external blogs; the link is a blog URL. |
| Required flair | Pass | Comments carry no flair. |
| Title format | Pass (n/a) | A comment has no title; no title rule seen in the 8 rules. |
| Account gates (age, karma) | Unknown | No age or karma minimum appears in the 8 rules. The sidebar lists installed apps Scan Slop, Bot Bouncer and Evasion Guard, which may filter accounts. I cannot see their thresholds. Sample account is 14 months old, about 640 karma. |
| Topic fit | Pass | Rule 2: relevant to DevOps, platform engineering, cloud infrastructure. A tool comparison for 60 engineers fits. |
| Duplicate or recent similar posts | Pass | Sub search for "lattice-sample" returned no results. Recent same-link posts cannot be excluded for other phrasings. |
| AI-generated content policy | Fail | Rule 3: "AI usage must be disclosed", and LLM content must name model, harness and prompt; AI content that is spammy or low effort is unwelcome. The poster used Claude for the draft and the draft says nothing about it. |
| Disclosure present and visible | Fail | "I work on Lattice" is the last line. Rule 5 requires affiliation "at the top of a post or comment". |
| No vote or comment solicitation | Fail (stricter reading) | "Upvote this if it helps" asks for votes. Not named on the Reddit pages I opened; r/devops has no explicit rule; rejected on the stricter-reading principle and the risk of vote-manipulation signals. |
| No personal data | Pass | None in the draft. |
| No competitor defamation | Fail | "Liquibase rollbacks are unreliable" and "Atlas is overrated" are unsourced attacks on real tools, which also breaks rule 8 ("be excellent to each other", personal attacks not allowed) in spirit. Rule 8 targets personal attacks, so this is a quality and credibility Fail, not a proven rule breach. |

## Claim check
| Claim in draft | Result | Needed |
|---|---|---|
| "Cuts migration lock time by 90 percent" | Unknown | No source in the product brief. Needs a dated benchmark or remove. |
| "Design partners love it" | Unknown | No source; remove. Brief only says 11 design partners (sample). |
| "Quickstart is 5 minutes" | Fail | Product brief says users report about 25 minutes to a first run (sample). Say 25 minutes or remove. |
| "Liquibase rollbacks are unreliable", "Atlas is overrated" | Unknown | Opinions about real tools, no source. Remove. |

## Account activity
Based on sample data only (sample-reddit-log.csv, 6 rows, 2026-11-03 to 2026-11-24): 5 rows show no removal and 1 row (2026-11-12, r/sample_backend) was removed by a moderator under rule 4 self-promo. That sub is fictional, so there is no real history in r/devops: promotional share in r/devops is 0 of 0 (nothing to measure). One removal in the last 90 days means the founder should not push a borderline mention without asking. Modmail warnings: none reported by the poster (assumed, not verified).

## Required edits (exact)
1. Delete the whole second paragraph's link, including the utm parameters. Do not replace it with a shortener or a plain blog link (rules 3 and 5).
2. Move the disclosure to the first line: "Disclosure: I am the founder of Lattice, a database migration tool, and part of this answer was drafted with Claude (model: your exact model; I edited it)." Rule 3 asks for model, harness and prompt for LLM content; include the harness and a one-line prompt summary if you want to follow it to the letter.
3. Delete both competitor sentences. Replace with a factual question about their rollback needs.
4. Delete "cuts lock time by 90 percent", "design partners love it" and "5 minutes". If you want a number, use only: "in our docs today, users report about 25 minutes to a first run (our own estimate)".
5. Delete "Upvote this if it helps".
6. Ask the mods (or use the weekly thread) before keeping any Lattice mention in a discussion comment.

## Corrected draft (use only if mods approve the mention)
> Disclosure: I am the founder of Lattice, a database migration tool. I used Claude to help draft this and edited it myself.
>
> For 60 engineers, I would compare how each tool handles rollbacks and what CI integration looks like, before anything else. What does your rollback story need to cover: failed deploys only, or also partial schema changes? Happy to share how we handle it with Lattice if that is useful, with no link unless you ask.

Safe alternative: post the above answer without the Lattice sentences, and add Lattice as a short, disclosed entry in the Weekly Self Promotion Thread.

Draft modmail (short): "Hi mods, I am the founder of an open-source migration tool. Rule 5 says self promotion belongs in the weekly thread. Would a disclosed one-line mention in a discussion reply, when it directly answers the question, be acceptable, or should I keep it to the weekly thread? Thank you."

## Post-publish check
After publishing (whatever form), check at publish time plus 30 minutes and again at publish time plus 24 hours, logged out as well as logged in, for "[removed]", a filter notice or a modmail. Example: if posted 2026-12-30 10:00 IST, check at 10:30 IST and 2026-12-31 10:00 IST. Log any removal with the Removal Log skill.
