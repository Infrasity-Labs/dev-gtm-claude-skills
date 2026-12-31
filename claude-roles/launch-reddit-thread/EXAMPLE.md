# Example run: Reddit Thread

A recorded run of `/launch-reddit-thread` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Post our launch on Reddit. Which subreddits allow this? Draft the threads. Lattice 1.0 ships 2027-03-10. I am Sam, the founder.

## The result

# Lattice 1.0 Reddit launch plan (community/reddit-thread-2026-12-29.md)

Product facts are from sample data (FICTIONAL). Subreddit rules were read on 2026-12-29 from the real subreddit pages (logged out). Reddit's rules.json and old.reddit.com were blocked, so rules come from the rendered sidebar of each page. Where the sidebar showed only a rule title and not its body, that is stated; those entries are not treated as confirmed. Member counts: the logged-out pages do not show a subreddit's own member count, so counts are given only where another opened page listed them.

## Subreddit table
| Subreddit | URL | Members as shown | Rules summary (what was read) | Status | Evidence |
|---|---|---|---|---|---|
| r/golang | https://www.reddit.com/r/golang/ | not shown | Rule 9: open source Go libraries or applications are on topic; no closed-source or paid software not aimed at Go developers. Rule 12: no GPT or AI-generated content in posts, targets or comments, removed "based on their appearance". "Posts of projects have different rules" (project wiki not opened). Rule 4: no "engagement hooks". Pinned "Small Projects" thread. | Allowed with conditions: post only the Apache-2.0 CLI; human-written text; read the project wiki; consider the Small Projects thread | Full rule text read |
| r/devops | https://www.reddit.com/r/devops/ | not shown | Rule 5: self promotion goes in the weekly self promotion thread; affiliation fully disclosed at the top of the post; sole purpose of promoting is unwelcome; posts self-contained, no funneling to blogs. Rule 3: no referral links or URL shorteners; AI usage must be disclosed. | Allowed with conditions: weekly self promotion thread only | Full rule text read |
| r/opensource | https://www.reddit.com/r/opensource/ | not shown | Rule titles only: "No Spam or Excessive Self-Promotion", "No Drive-By Posting / Karma Farming", "Use Correct Flairs", "No Sensationalized Titles". Bodies not expanded. | Allowed with conditions (titles imply moderate self-promotion is accepted; confirm body text before posting; needs real participation first) | Titles only |
| r/coolgithubprojects | https://www.reddit.com/r/coolgithubprojects/ | not shown | Rule titles: "Disclose Commercial Interests", "Self-Promotion is Okay, Selling Is Not". Bodies not expanded. | Allowed with conditions: link the repo, disclose Lattice Cloud, do not sell | Titles only |
| r/PostgreSQL | https://www.reddit.com/r/PostgreSQL/ | 91,781 (listed on r/SQL page) | Only rules 1 "Be nice" and 2 "Be helpful" visible. No self-promotion rule found. | Unclear: ask the moderators first | Titles only |
| r/Database | https://www.reddit.com/r/Database/ | 93,156 (listed on r/SQL page) | Titles: "No Excessive Self Promotion", "No blatant advertising". Bodies not expanded. | Unclear: ask the moderators first | Titles only |
| r/webdev | https://www.reddit.com/r/webdev/ | not shown | Rule 3 "No self-promotion", rule 4 "No commercial promotions"; project sharing only on Showoff Saturday, "Think project, not product". Lattice has a paid product. | Not allowed | Titles plus Showoff Saturday text read |
| r/mysql | https://www.reddit.com/r/mysql/ | 50,553 (listed on r/SQL page) | Rule 2 "No Self Promotion". | Not allowed | Title read |
| r/selfhosted | https://www.reddit.com/r/selfhosted/ | not shown | Rule 2 spam and self-promotion, rule 6 new projects only in the "New Project Megathread". Lattice is a CLI, not a self-hosted service, so it is off topic. | Not allowed | Titles read |
| r/ExperiencedDevs | https://www.reddit.com/r/ExperiencedDevs/ | not shown | Rule 8 "No Surveys/Advertisements"; rule 1 only 7+ years of experience may post. | Not allowed | Full text of rules 1 and 8 read |
| r/SQL | https://www.reddit.com/r/SQL/ | not shown | Rules are about questions and homework; no place for project announcements. | Not allowed (off topic) | Titles read |

## Past project posts reviewed
Only r/golang was searched ("migration tool", sorted new, last year; search page https://www.reddit.com/r/golang/search/?q=migration+tool&restrict_sr=1&sort=new&t=year). Showing, as titles and vote counts at the time:
- "errortype v0.0.12: auto-fixing Go error names, and how it fits with ptrtoerror in gopls" 25 votes, 2 comments: https://www.reddit.com/r/golang/comments/1y5d923/errortype_v0012_autofixing_go_error_names_and_how/
- "How a read buffer changes the result of a 100-migration SQLite benchmark in Go" 9 votes, 7 comments: https://www.reddit.com/r/golang/comments/1y04ihv/how_a_read_buffer_changes_the_result_of_a/
- "Luxo: a backend language that compiles to Go and carries field selection down to SQL" 7 votes, 6 comments: https://www.reddit.com/r/golang/comments/1yil5hx/luxo_a_backend_language_that_compiles_to_go_and/
- "A framework for LLM's" 0 votes, 2 comments: https://www.reddit.com/r/golang/comments/1xon8ae/a_framework_for_llms/
Takeaway (observed from titles only, post bodies were not opened): specific, technical titles with a concrete result got more votes than a vague one; the lowest scoring post had a generic title. Removals are invisible logged out, so removal patterns are not verified. Other subreddits were not searched for past posts: not verified.

## Drafts per allowed sub
Staggered: r/golang Thu 2027-03-11, r/opensource Fri 2027-03-12, r/coolgithubprojects Mon 2027-03-15, r/devops weekly self promotion thread in the week of 2027-03-15 (thread day not verified). Nothing on launch day itself. Each draft is an outline: Sam must rewrite it in his own words, mandatory for r/golang because of its AI policy.

### r/golang (flair as the wiki directs; check Small Projects first)
Title: Lattice 1.0: a Go CLI that runs your Postgres/MySQL migration in a shadow copy before applying it
Body:
I am the author (founder, Lattice). Lattice is an Apache-2.0 migration tool, a single Go binary. Before applying a migration it runs it in a shadow copy and reports lock risk and an estimated duration, then rolls back automatically if checks fail. 1.0 adds the "shadow run" feature. Limits: PostgreSQL and MySQL only, SQLite is in beta, and I know the quickstart takes users about 25 minutes (sample figure), which we are fixing. Repo: <repo link>. There is also a paid hosted product, but this post is about the open-source CLI. What do you check before running an ALTER TABLE on a large table?

### r/opensource
Title: We just released 1.0 of an Apache-2.0 tool for safer database migrations. What would you want from a "dry run"?
Body:
Disclosure: I am a maintainer and the founder of the company behind it. Lattice is open source (Apache-2.0) and aims to make schema changes less scary: plan, shadow-run, then apply with rollback. Not everything works: SQLite support is beta. Code and docs: <repo link>. If you maintain a project with a database, which failure from a migration cost you the most? Moderators: I have read the rules and will remove this if it breaks them.

### r/coolgithubprojects
Title: Lattice: open-source migration runner with shadow runs (Go)
Body:
I wrote this (I am the founder; there is a paid hosted option called Lattice Cloud, the repo itself is free under Apache-2.0). It tests a schema migration in a shadow copy, shows lock risk, then applies it with automatic rollback. Repo: <repo link>. Looking for honest criticism of the CLI output and docs.

### r/devops (weekly self promotion thread, comment)
Affiliation: I am the founder of Lattice (open-source core, paid hosted dashboards). Lattice 1.0 adds shadow runs: the migration is executed in a copy of the database, you see lock risk and timing, and then it applies with rollback on failed checks. It covers PostgreSQL and MySQL. Details are in the repo <repo link>, no signup needed for the CLI. Curious how platform teams approve risky migrations today, and where a tool like this would not fit.

## Comment plan
- Sam and Jo watch the thread for the first six hours after posting; reply within 2 hours with specifics, no marketing language.
- Answer questions, accept criticism, say what is not supported, link docs only when it answers the question.
- Never ask for votes, never use other accounts, never ask colleagues to comment. Customers who comment disclose the relationship, unprompted by script.
- If a comment is critical and correct, say so and open an issue.

## Account readiness check
- Account history (given by the founder): recently created, no posting history. Not ready for any post above.
- Time available: about 10 weeks to 2027-03-10. Plan: 15 minutes a day answering real questions in r/golang, r/PostgreSQL and r/devops from now; aim for roughly 9 helpful contributions per 1 mention of Lattice, and no mention at all in the first weeks.
- Go/no-go: post only if the account has real, non-promotional participation in each target sub and the comments are visible and not removed. If not, skip Reddit for this launch and use the Discord and Show HN plan. Not verified: any sub's minimum karma or age filter, which the rules pages did not show.
- Single account, real name on the profile, no purchased accounts or votes.

## Modmail template
Subject: Question about posting an open-source project (Lattice)
Hello mods, I am the author of Lattice, an Apache-2.0 database migration tool (a paid hosted version exists, the post would be about the open-source CLI only). Before posting I want to follow your rules. Is a launch post for a 1.0 release welcome here, and if so, should it go in a particular thread or on a particular day? I will disclose that I am the author at the top. Thank you, Sam (founder).
Send to: r/PostgreSQL, r/Database, and r/golang if the project wiki is unclear.

## Removal plan
- If a post is removed, do not repost or delete and retry. Read the removal reason, reply to modmail politely and ask what would make it acceptable.
- Do not post the same text elsewhere that day to make up for it.
- If the answer is no, move that sub's content to a comment in a relevant ongoing thread only if rules permit, else drop it.
- Log the removal reason and rule number in the tracker.
