# Example run: Rules Digest

A recorded run of `/reddit-rules-digest` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are about to answer questions in r/PostgreSQL, r/devops, r/golang, r/Backend and r/mysql as founders of Lattice. Can we mention our tool there? Summarize the rules before anyone posts.

## The result

# Rules digest, 2026-12-29

Poster is a founder/employee of a vendor (Lattice, FICTIONAL product, assumption stated). All rule facts were read from the pages listed per block, opened 2026-12-29, logged out. Rules change; re-check before each campaign.

How the rules were read: `https://www.reddit.com/r/<sub>/about/rules.json` returned HTTP 429/"blocked by network security", and `/r/<sub>/about/rules` redirected to a login-only mod page (`/mod/<sub>/rules`), so rule text was read from the sidebar block "R/<SUB> RULES" on each subreddit's main page and from each wiki page. Rules shown only by title (no body text) are marked.

## r/PostgreSQL - verdict: AMBER (stricter reading, because most fields are not verified)
Source: https://www.reddit.com/r/PostgreSQL/ (checked 2026-12-29); wiki: https://www.reddit.com/r/PostgreSQL/wiki/index/ (checked 2026-12-29): "This wiki has been disabled".
- Written rules (2 listed): 1 "Be nice", 2 "Be helpful". No body text and no self-promotion rule shown.
- Self-promotion allowed, ratio or day: not verified (no written rule).
- Own-project link in posts, replies or megathread: not verified. Observed: posts exist under flairs "Projects", "Tools", "Commercial" (see observed behaviour).
- Disclosure required: not verified.
- Flair required: not verified; flair is used on every post seen (Help Me!, How-To, Projects, Tools, Commercial, Community).
- Account age or karma gates: not verified.
- Title, AI or survey rules: not verified. A comment beginning "AI Policy:" (it quotes Linus Torvalds) appears on several threads (e.g. https://www.reddit.com/r/PostgreSQL/comments/1xm8fnv/); whether it is a mod bot and what policy it enforces is not verified.
- Modmail: see "Modmail route" at the end (Amber).
- Observed vendor behaviour (separate from written rules), listing pages https://www.reddit.com/r/PostgreSQL/new/ and https://www.reddit.com/r/PostgreSQL/top/?t=year (opened 2026-12-29): 11 vendor or author posts seen and all still visible: "Xata is joining ClickHouse" (Commercial, score 28, 12 comments) https://www.reddit.com/r/PostgreSQL/comments/1xrxnff/xata_is_joining_clickhouse/ ; "A month with WalShadow" (Commercial, 11) https://www.reddit.com/r/PostgreSQL/comments/1xpea7z/a_month_with_walshadow/ ; "Fencing a Postgres primary that might still be alive" (Commercial, 10) https://www.reddit.com/r/PostgreSQL/comments/1xnra7g/fencing_a_postgres_primary_that_might_still_be/ ; "pg_fts: Open source BM25 extension" (Projects, 24) https://www.reddit.com/r/PostgreSQL/comments/1xscgv2/pg_fts_open_source_bm25_extension_for_fulltext/ ; "I built a free Postgres GUI with an EXPLAIN ANALYZE tree view" (Tools, 10) https://www.reddit.com/r/PostgreSQL/comments/1xmufn0/i_built_a_free_postgres_gui_with_an_explain/ ; plus 6 more in the listings. Removed posts are invisible logged out, so removal rate is not verified.

## r/devops - verdict: AMBER (promotion only in the weekly thread, disclosure mandatory)
Sources: https://www.reddit.com/r/devops/ (checked 2026-12-29), wiki https://www.reddit.com/r/devops/wiki/index/ (checked 2026-12-29, marked "OUTDATED", no rules content read).
- Written rules (8): 1 comply with site-wide rules; 2 stay relevant; 3 be genuine (AI disclosure, no URL shorteners or referral links); 4 jobs/careers go elsewhere; 5 self promotion, vendors, personal affiliation; 6 submissions must include discussion information; 7 surveys and polls need mod approval; 8 be excellent.
- Self-promotion: rule 5 quote: "Self promotion goes in the weekly self promotion thread." Summary: promotion belongs in the weekly thread; project work is tolerated, but "if this is your sole purpose in this subreddit we don't want it".
- Own link: posts "should be as self-contained as possible and not link to external blogs"; replies with a link not addressed by the written rule: not verified, take the strict reading (no links to your own site outside the weekly thread).
- Disclosure: required, "at the top of a post or comment".
- Flair: not stated in rules; flairs are used (Discussion, Troubleshooting).
- Gates: none stated.
- Title, AI, survey rules: AI usage must be disclosed with a mark in the title or content (rule 3); surveys and market research need prior mod approval (rule 7).
- Observed: a pinned "Weekly Self Promotion Thread" with 23 comments exists on the front page. Tool posts outside it were visible, e.g. "I made a small CLI that catches config/env drift..." (Discussion flair, score 0, 2 comments) https://www.reddit.com/r/devops/comments/1yg00u6/i_made_a_small_cli_that_catches_configenv_drift/ ; low scores, no removal visible. other tool posts in the listings were visible too (removals are not observable logged out).

## r/golang - verdict: AMBER (open-source Go tools welcome, paid or non-Go software not)
Sources: https://www.reddit.com/r/golang/ (2026-12-29), https://www.reddit.com/r/golang/wiki/index/ , https://www.reddit.com/r/golang/wiki/project_requirements (both 2026-12-29).
- Written rules (12): friendliness rules 1 to 8, 9 must be Go related, 10 no pirated material, 11 job listings in the monthly thread, 12 AI policy.
- Self-promotion: rule 9 quote: "We ask that you not post about closed-source / paid software that is not specifically aimed at Go developers". Summary: open-source Go libraries and apps are allowed; Lattice Cloud (paid, 40 USD per seat in the sample brief) must not be promoted here, only the open-source CLI.
- Own link: the wiki page says project posts are "one of the primary purposes of this subreddit" but must say what the project is, the problem, and an example, and warns against pretending to "stumble upon" your own project. It lists categories that "will see increased scrutiny", including "Databases".
- Disclosure: not stated as a flat rule; the project requirements require honesty about authorship, so disclose.
- Flair: "show & tell" and "help" flairs are in use; required: not verified.
- Gates: not stated. Title, survey: not stated; rule 4 bans "engagement hooks".
- AI: rule 12: "No GPT or other AI-generated content" for posts and comments; project posts have separate rules.
- Observed: 10 project posts in https://www.reddit.com/r/golang/new/ all visible, scores 0 to 31, e.g. https://www.reddit.com/r/golang/comments/1ycghov/ (31 score, 15 comments); removals not observable.

## r/Backend - verdict: AMBER (rules not verified, so strictest assumption)
Sources: https://www.reddit.com/r/Backend/ and https://www.reddit.com/r/Backend/wiki/index/ (2026-12-29): the wiki says '"index" does not exist'; the sidebar showed no rules block.
- Written rules: not verified (none rendered logged out). Every fixed question: not verified.
- Observed: the page displays 78K members (wiki page) and the front page shows posts of tools ("Making a Postman alternative in Rust", 39 comments) as visible. Treat as no promotion until the mods are asked.

## r/mysql - verdict: RED (no promotion, helper only)
Sources: https://www.reddit.com/r/mysql/ and https://www.reddit.com/r/mysql/wiki/index/ (2026-12-29; wiki: '"index" does not exist').
- Written rules (6, titles only, no body text rendered): 1 "Don't be a dick", 2 "No Self Promotion", 3 "Provide relevant information", 4 "No URL Shorteners", 5 "No Homework", 6 "Posts must be MySQL Related".
- Self-promotion: rule 2 "No Self Promotion". Strict reading: no mention of Lattice at all, not even disclosed; answer as a helper.
- Others: not verified (no body text). Observed: "VirtualDB: Looking for alpha testers" is visible (19 comments), which does not override the written rule.
- Modmail: yes, see below.

## Modmail route (Amber and Red subs)
Reddit's own help page https://support.reddithelp.com/hc/en-us/articles/360043043792-How-do-I-contact-the-moderators-of-a-community (opened 2026-12-29) says to use mod mail rather than a direct chat to a moderator, with a clear and concise description. No per-sub modmail link is exposed on the logged-out pages (checked on https://www.reddit.com/r/devops/: no compose or modmail link in the page), so per sub the route is: log in as the team member, open the community, use its message-the-moderators option as the help article describes.
- r/PostgreSQL (Amber): modmail via the help-article route above, ask before any link post.
- r/devops (Amber): modmail via the same route; first read the weekly self promotion thread.
- r/golang (Amber): modmail via the same route; read https://www.reddit.com/r/golang/wiki/project_requirements first.
- r/Backend (Amber): modmail via the same route; ask what the rules are, since none were shown.
- r/mysql (Red): modmail via the same route, only if the team wants an exception; otherwise no mention.

Permission rule for a launch or AMA: no sub above states one in the pages read, so it is not verified; ask via modmail before any launch post (Lattice 1.0).

## Combined cheat sheet (strictest rule that applies everywhere)
- No product mention until each sub's rules are confirmed; r/mysql: never.
- Disclose affiliation at the top of every comment and post (r/devops rule 5 sets the pattern).
- No own-site links in replies; no blog links (r/devops); only open-source Lattice in r/golang, never the paid Cloud.
- Promotion only in designated places: r/devops weekly thread.
- No AI-written text (r/golang rule 12; r/devops rule 3 requires disclosure).
- Surveys need mod approval (r/devops rule 7).

## Sources
Reddit pages above, plus https://support.reddithelp.com/hc/en-us/articles/360043504051-Spam (opened 2026-12-29) which says community moderators adjudicate what is spam in their communities.
