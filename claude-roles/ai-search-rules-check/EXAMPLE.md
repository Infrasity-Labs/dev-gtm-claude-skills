# Example run: Rules Check

A recorded run of `/ai-search-rules-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Can we post our Lattice 1.0 launch in r/golang? Check the rules and fix the draft. I'm Priya, a Lattice maintainer, posting from my own personal Reddit account.

## The result

# Rules check: r/golang, Lattice 1.0 launch post (FICTIONAL product), 2026-12-29

## Decision: ASK MODERATORS FIRST
Biggest risk: the r/golang rules page itself could not be read (Reddit served a bot challenge; old.reddit.com a login wall), so every community rule below is from third-party pages and two of them disagree on whether projects need a special thread. Also, a draft written with AI help would break the reported "no AI-generated content" rule. Do not post until a human reads the live rules in a normal browser and the moderators reply.

## Pages tried
| URL | Date | Result |
|---|---|---|
| https://www.reddit.com/r/golang/about/rules/ | 2026-12-29 | blocked: bot challenge ("Prove your humanity") |
| https://old.reddit.com/r/golang/about/rules/ | 2026-12-29 | redirected to a login page; not used |
| https://www.reddit.com/r/golang/about/rules.json | 2026-12-29 | HTTP 429 |
| https://api.reddit.com/r/golang/about/rules | 2026-12-29 | HTTP 403 |
| https://www.reddit.com/r/golang/wiki/index/ | 2026-12-29 | blocked, bot challenge |
| https://www.subredditmarketing.com/use-cases/reddit-marketing-for-developer-tools | 2026-12-29 | opened (secondary; says it read subreddit rules on 2026-11-03) |
| https://www.threadotter.com/subreddit-rules/golang | 2026-12-29 | opened (secondary; says "last checked October 2026") |
| https://redditinc.com/policies/reddit-rules | 2026-12-29 | opened (primary platform policy) |
| https://support.reddithelp.com/hc/articles/360043504051 (Reddit spam help article) | 2026-12-29 | HTTP 403, not read |

## Rules table
| Rule (short quote) | Source and status | Applies to the draft | How |
|---|---|---|---|
| "No GPT or other AI-generated content is allowed as posts, post targets, or comments" | subredditmarketing page, secondary, unconfirmed | yes | The final text must be Priya's own writing. The edit below is notes only. |
| "Open-source libraries and Go-targeted dev tools are on topic" (page's summary of r/golang) | same, secondary | yes | The Apache-2.0 Go CLI is on topic. Lattice Cloud (paid) is not the subject. |
| "Projects have their own rules" (page's summary) | same, secondary | maybe | Unclear whether a 1.0 release post needs a project thread or flair. |
| "Rules do not clearly say" on promotion; links permitted | threadotter page, secondary, unconfirmed | maybe | Conflicts with the page above on project posts, so ambiguous. |
| Account age or karma minimum | not found in any source read | unchecked | Priya's account history is unknown. |
| Disclosure of affiliation | not stated for r/golang in the sources read; stated for r/devops on the same secondary page, not here | yes (our own standard) | Add "Disclosure: I work on Lattice" in the first line anyway. |
| Reddit Rule 2: "do not spam or engage in disruptive behaviors (including content manipulation)" | https://redditinc.com/policies/reddit-rules, opened, primary | yes | Remove the upvote request (vote manipulation) and the sales push. |
| Reddit Rule 5: "do not intentionally mislead others" | same, opened, primary | yes | The draft hides the maker relationship; add disclosure. |
| Reddit Rule 2: "Abide by community rules" | same, opened | yes | Also covers the community rules we could not read. |

Platform policy checked: the Reddit Rules page above (opened, primary). The linked spam help article was blocked (HTTP 403) and not read.

## Redlined draft
Original:
> Title: Lattice 1.0 is here - the safest way to run Postgres migrations
> Body: We just shipped Lattice 1.0 with shadow run. It plans your migration, tests it on a copy, shows lock risk and rolls back automatically. Try it at https://lattice-sample.example and join the Lattice Cloud pilot, 600 USD flat for 3 months. Please upvote if you find it useful!

Violations found: "safest" is an unsupported superlative; a paid pilot pitch and a landing-page link in a technical community; an upvote request (Reddit Rule 2, content manipulation); no disclosure (Reddit Rule 5); likely product-pitch tone against the on-topic guidance; AI-written text risk.

Edited (notes for Priya to rewrite in her own words, not to paste):
> Title: Lattice 1.0 (Apache-2.0, Go): how "shadow run" checks a Postgres migration before applying it
> Body: Disclosure: I'm a maintainer of Lattice. Lattice is an open-source Go CLI for PostgreSQL and MySQL (SQLite is beta). 1.0 adds a shadow run: it applies the planned migration to a copy first, reports the locks it would take and an estimated duration, then applies for real and rolls back if checks fail. Here is how it works and where it falls short: [what a shadow copy cannot predict, data volume differences, limits]. If you already use Flyway, Liquibase, Atlas or goose, here is when I would not switch: [honest comparison]. Repo: github.com/lattice-sample/lattice (link only if mods confirm links and project posts are allowed). Happy to answer questions here.
> No mention of Lattice Cloud pricing, no upvote request, no landing page.

## Modmail text (send from Priya's own account)
> Hi mods, I maintain Lattice, an open-source (Apache-2.0) Go CLI for safe PostgreSQL and MySQL migrations. We are releasing 1.0 and I would like to share a technical write-up of how its shadow-run check works, with a disclosure that I work on it. Does r/golang prefer this as a standalone post, in a weekly or small-projects thread, or with a particular flair? Are there account age or karma requirements, and is a repo link fine? I will write the post myself, with no AI-generated text. Thanks for your time.

## Pre-post checklist
- Read the live r/golang rules, wiki and pinned posts in a normal browser before anything else; update this sheet if they differ.
- Priya's own account, not a brand or second account; confirm age and history meet any minimum.
- Wait for the moderators' answer; follow it (thread or flair) exactly.
- Post manually, in Priya's own words, disclosure in the first line.
- No cross-posting the same text to other subreddits; no upvote or comment requests by anyone.
- Be present for comments for the first day; answer criticism, including where Flyway or Atlas fit better.
