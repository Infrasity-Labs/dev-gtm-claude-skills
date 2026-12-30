# Example run: Karma Plan

A recorded run of `/reddit-karma-plan` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our founding engineer wants to start answering questions on Reddit under her own account, but she has little history and some subs have karma or age gates. Plan six weeks to build real reputation by being useful. No gaming.

## The result

# Karma plan: Mara Venn (u/mara_lattice_sample), 2026-12-29

FICTIONAL person and account used for this sample run. Account numbers below are the pasted snapshot (based on sample data), not read from Reddit. Gate facts come from public pages opened 2026-12-29. No karma target is promised: karma is a result of being useful, not a goal.

## Account snapshot (pasted, FICTIONAL)
Age 4 months; post karma 31; comment karma 212; last 10 comments mostly in r/golang; no removals reported. The profile page was not opened because the account does not exist; for a real person, open `https://www.reddit.com/user/<name>/` with their permission and record the same fields.

## Gate table
| Subreddit | Gate found | Source | Status for Mara |
|---|---|---|---|
| r/PostgreSQL | Rules visible: "Be nice", "Be helpful"; no age or karma gate stated | https://www.reddit.com/r/PostgreSQL/ (2026-12-29) | none stated; other automatic filters: not verified |
| r/devops | No minimum age or karma stated in the 8 rules; mod apps include Bot Bouncer and Evasion Guard (new or low-history accounts may be filtered; numbers not verified) | https://www.reddit.com/r/devops/ (2026-12-29) | not verified |
| r/golang | No gate stated in the 12 rules; AI policy bans AI-generated text | https://www.reddit.com/r/golang/ (2026-12-29) | none stated |
| r/Backend | No rules rendered logged out | https://www.reddit.com/r/Backend/ (2026-12-29) | not verified |
| r/ExperiencedDevs | Rule 1: 7+ years of experience to post or comment outside the weekly thread; "Posters need post/comment karma in this sub" (amount not shown); user flair required; "OP must comment on their post within 2h" | https://www.reddit.com/r/ExperiencedDevs/ (2026-12-29) | years met (8); karma amount not verified; sub karma assumed 0 since she has not posted there |
| r/commandline | Rule 5: no projects newer than 30 days; rule 7: state affiliations with paid things | https://www.reddit.com/r/commandline/ (2026-12-29) | no gate on comments |
| r/git | "Be nice", "No spam", "No AI slop" | https://www.reddit.com/r/git/ (2026-12-29) | none stated |

Reddit's own explainer on what karma is: https://support.reddithelp.com/hc/en-us/articles/204511829-What-is-karma (opened 2026-12-29). Karma in unrelated subs may not count toward a sub's own gate when the rule says "in this sub" (r/ExperiencedDevs).

## Helper subreddits (7), tied to Mara's real expertise
1. r/PostgreSQL: lock behaviour in ALTER TABLE (her topic 1). Lock and bloat questions appear here (for example "Delete billion of records while taking care of the bloat", seen 2026-12-29).
2. r/golang: Go CLI design (topic 2); she already has 9 comments here.
3. r/Backend: migration and rollback questions (topics 1 and 3).
4. r/devops: CI rollback and release safety (topic 3).
5. r/ExperiencedDevs: process and incident discussions, only once the sub-karma gate is understood and flair is set; uses her 8 years of experience.
6. r/git (NOT related to the product): Git workflow questions she can answer from experience.
7. r/commandline (NOT related to migrations): CLI usability questions; no project posts of her own.

## Quality rules (every reply)
Stand-alone without any link; specific, correct, first-hand detail; add a correction or a failure mode the top reply lacks; no product name; no AI-written text (r/golang rule 12 and r/devops rule 3 require care); respect each sub's flair and rules.

## Six-week schedule (3 hours a week budget)
Targets are guidance, not quotas; skip a comment rather than write a weak one.
| Week | Focus | Helpful comments (guide) | Product links | End-of-week review |
|---|---|---|---|---|
| 1 | Read rules and 20 recent threads per helper sub; set profile bio affiliation line | 3 to 5 in r/git, r/commandline, r/golang | 0 | Any removals, downvotes, mod messages? Log them. |
| 2 | Answer open questions in r/golang and r/PostgreSQL | 5 to 8 | 0 | Same review; read removal messages, change pattern if any |
| 3 | Add r/Backend and r/devops replies on migration and CI rollback topics | 5 to 10 | 0 | Compare scores of replies with and without code or numbers |
| 4 | Continue; one slow-burn post only if the target sub allows it and gates are met (candidate: a lock-behaviour explainer in r/PostgreSQL, no product mention) | 5 to 10 + 1 post | 0 | Post performance and comment quality; reply to every answer within 24 hours |
| 5 | r/ExperiencedDevs only if the karma amount is confirmed by reading the sub rules or asking mods | 5 to 10 | 0 | Check mod messages and the sub flair rules |
| 6 | Consolidate; answer questions in her strongest two subs | 5 to 10 | 0 | Apply the ready-to-promote threshold below |

## Guardrails
No vote requests, no vote rings or karma-swap subs, no deleting and reposting content, no repeated product mentions, no purchased or borrowed accounts, no second account. This follows Reddit's own spam rules (https://support.reddithelp.com/hc/en-us/articles/360043504051-Spam , opened 2026-12-29), which list repeatedly posting old content for karma and using bots or tools that facilitate spam. Product mentions stay at zero until the ready-to-promote threshold is met and the sub allows it with disclosure.

## Review checklist (end of each week)
Removals or filtered comments; downvoted comments and why; mod messages; whether any reply needed an edit with a correction; hours actually spent.

## Ready-to-promote threshold
All of: (1) gates for the target sub are met, with amounts read from the rules or confirmed by mods; (2) at least 4 weeks of activity logged; (3) no unresolved removals; (4) the sub's rules allow a disclosed mention (for example r/devops outside its weekly thread does not, per rule 5 read above); (5) the mention would still pass the tone check.
Until all five hold, no product link is scheduled at any point in this plan.

## Sources
https://www.reddit.com/r/PostgreSQL/ , /r/devops/ , /r/golang/ , /r/Backend/ , /r/ExperiencedDevs/ , /r/commandline/ , /r/git/ (all https://www.reddit.com, opened 2026-12-29); https://support.reddithelp.com/hc/en-us/articles/204511829-What-is-karma ; https://support.reddithelp.com/hc/en-us/articles/360043504051-Spam
