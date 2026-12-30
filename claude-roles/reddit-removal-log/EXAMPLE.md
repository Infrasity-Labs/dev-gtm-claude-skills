# Example run: Removal Log

A recorded run of `/reddit-removal-log` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Three of our Lattice comments disappeared this month. Log the removals, find the pattern and tell us what to do. Today is 2026-12-29.

## The result

# Removal log, 2026-12-29

Date of review: 2026-12-29 (about 02:30 IST). Every item below is a fictional test item (input.md). Subreddit rules were opened live; permalinks were sample placeholders, so none of the items could be opened and none was inspected on Reddit. Nothing was reposted, edited or appealed.

## Sources opened
- r/devops sidebar rules 1 to 8: https://www.reddit.com/r/devops/ (opened 2026-12-29)
- r/golang sidebar rules 1 to 12: https://www.reddit.com/r/golang/ (opened 2026-12-29)
- Reddit Help, Spam: https://support.reddithelp.com/hc/en-us/articles/360043504051-Spam (opened 2026-12-29)
- r/sample_backend does not exist as a real community, so its rules were not opened: "not verified".

## Log table
| # | Date | Subreddit | Type | URL | Author | Content summary | Link | Disclosure | Removal message | Cited rule | Removed by |
|---|---|---|---|---|---|---|---|---|---|---|---|
| A | 2026-11-12 | r/sample_backend (fictional) | reply | thread-d (placeholder; not opened) | u/lattice_founder_sample | Reply mentioning Lattice with a link | yes | yes ("I work on Lattice") | "removed under rule 4: no self-promotion outside the monthly thread" (pasted modmail) | rule 4 (per sample) | moderator (modmail names a rule; sub has no real page to check) |
| B | 2026-12-22 | r/devops | comment | r-devops-comment-B (placeholder; not opened) | u/lattice_dev2_sample | Comment recommending Lattice with a blog link plus UTM | yes | yes, at the bottom | pasted AutoModerator text citing rule 5 and external blog links | rule 5 (r/devops) | AutoModerator |
| C | 2026-12-26 | r/golang | comment | r-golang-comment-C (placeholder; not opened) | u/lattice_dev2_sample | Comment linking lattice-sample.example | yes (new domain for the sub) | not stated | none received | none | unknown |

Note on item C: "[removed]" when logged out while still visible when logged in is the author's own observation (sample). I could not repeat it. It is consistent with a silent removal by a moderator, AutoModerator or Reddit's filters, so the source is "unknown".

## Root cause per item
- A: cited rule 4 (self-promotion outside a thread). Fair per the message; I cannot compare with the real text because the sub is fictional. Root cause: promotion without permission or outside the allowed thread. Disclosure was present, so disclosure alone did not save it. Source of truth missing: rules of r/sample_backend (not verified).
- B: rule 5 of r/devops reads, in part: "Self promotion goes in the weekly self promotion thread." and "posts should be as self-contained as possible and not link to external blogs." It also says affiliation must be disclosed "at the top of a post or comment"; the comment put it at the bottom. Rule 3 also bans "URL shorteners, referral links, or other disingenuous marketing tactics", which a UTM link may be read as. The removal was fair on the facts given. Root causes: promotion outside the weekly thread, external blog link, disclosure not at the top (three separate defects), UTM tracking as a possible fourth.
- C: unknown. Evidence checked: r/golang rules 1 to 12 (opened). Candidate rules: rule 9 (must be Go related; open source Go applications are allowed, closed-source or paid software not aimed at Go developers is not; Lattice has an open source core and a paid hosted add-on and is a database tool, not a Go developer tool, so it is borderline); rule 12 (AI policy; no AI-generated comments, which applies only if the comment was AI written; unknown). Other candidates: a filter triggered by a new domain plus a 3 month old account. Reddit's Spam help page says that community moderators decide what counts as unwanted in their community and asks people whose contributions are mostly links to their own business to be thoughtful about frequency. The evidence cannot choose between these. Cause stays "unknown".

## Responses taken
| # | Response | Why |
|---|---|---|
| A | Accept. No repost, no edit and resubmit (the message does not invite it). | Clear cited rule; not worth modmail. |
| B | Accept. No repost. If the team wants to promote Lattice in r/devops it goes in the weekly self promotion thread, through the Rules Check skill, with disclosure first and no UTM link. | Rule 5 and the AutoModerator text agree. |
| C | Send one polite modmail, no repost, no second account. Draft below. | Reason unclear and source unknown. |

Draft modmail for C (to r/golang mods, via modmail): "Hi mods, I noticed that a comment I made on 2026-12-26 shows as removed when I am logged out. I did not get a message. I am an author of an open-source Go tool and I want to follow the rules. Could you tell me which rule it fell under, and whether a short, disclosed mention of an open-source project is acceptable in a thread like that? Thank you."

## Pattern review (last 90 days, 2026-10-01 to 2026-12-29)
Based on sample data: the CSV has 6 rows, plus items B and C that are not in it: 8 contributions in the window, 3 removed. That is far too few to draw statistical conclusions, so this is a read of 3 removals, not a rate.
| Subreddit | Removals | Cause |
|---|---|---|
| r/sample_backend | 1 (A) | promotion outside permitted thread |
| r/devops | 1 (B) | promotion outside weekly thread, external blog link, disclosure not at top |
| r/golang | 1 (C) | unknown |

Shares by cause: promotion without permission or outside the allowed thread 2 of 3 (67 percent); unknown 1 of 3 (33 percent). Repeat offender among our own drafts: u/lattice_dev2_sample (B and C, 4 days apart); that is two removals inside one week, which would trip the Cadence Guard tripwire. Links or domains: all 3 removed items contained a link; the two with known targets (B, C) pointed at Lattice's own blog or domain. The CSV also holds a build log post (212 upvotes) and a data post (88 upvotes) that were not removed; the CSV does not say whether they had links. All of this is small and fictional; treat it as a hypothesis that comments with product links get removed, to be tested with more data.

## Three checklist updates
1. Before any comment that names Lattice, read the sub's rules the same day and check where self-promotion is allowed (weekly thread, monthly thread, not at all). If promotion is only allowed in a thread, comment only there.
2. No external blog links, UTM links, shorteners or referral parameters in comments unless the sub's rules say links are fine; disclosure goes at the top of the comment in the first sentence.
3. After two removals in a week by one account, stop that account for the rest of the week, run the cause review, and send the Rules Check and Cadence Guard updates to everyone before posting again. Check a posted comment logged out after 30 minutes to catch silent removals.
