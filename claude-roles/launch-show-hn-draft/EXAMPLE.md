# Example run: Show HN Draft

A recorded run of `/launch-show-hn-draft` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are three people at Lattice and want to post a Show HN around the 1.0 launch in about six weeks. Write our Show HN: title options, the first comment, and check it against the current HN rules. Nobody on the team has posted on HN before.

## The result

# Show HN draft for Lattice (hacker-news/show-hn-draft-2026-12-29.md)

Status: DRAFT, illustrative, not run. Lattice is a fictional sample product (`product-brief.md`); its repo does not exist and no install was tested. Everything about Hacker News below was read live on 2026-12-28 (about 19:50 to 20:10 UTC; 2026-12-29 01:36 IST local). Founder and engineer gaps are marked in square brackets and must be filled by a person.

## 1. Rules read (URLs opened)
- Show HN guidelines: https://news.ycombinator.com/showhn.html
- Hacker News guidelines: https://news.ycombinator.com/newsguidelines.html
- FAQ: https://news.ycombinator.com/newsfaq.html
- Show HN tips (a moderator comment linked from the rules page): https://news.ycombinator.com/item?id=22336638
- Pages used for examples: https://news.ycombinator.com/show and https://news.ycombinator.com/shownew

Rules that apply (R1 to R10, referenced in the checklist):
- R1 (showhn.html): Show HN is for something you made that people can run or hold. Blog posts, sign-up pages, newsletters, landing pages and fundraisers are off topic.
- R2 (showhn.html): the project must be non-trivial; quickly generated one-offs are discouraged. You must have worked on it personally and be around to discuss.
- R3 (showhn.html, tips): make it easy to try, ideally without signups or emails. If it is not ready to try, do not post yet.
- R4 (showhn.html): new features and upgrades ("Foo 1.3.1 is out") are generally not substantive enough; "a major overhaul is probably ok".
- R5 (showhn.html, FAQ, guidelines): do not ask friends to upvote or comment. The FAQ says submissions, accounts and sites that do this are penalized or banned.
- R6 (guidelines): no uppercase or exclamation points to stand out; no "how great this is" in titles; do not editorialize; do not use HN primarily for promotion.
- R7 (guidelines, tips): do not put generated text in posts. The tips comment (edited 2026-03-28) says to write your text by hand and not use an LLM to generate or edit any of it.
- R8 (tips): include a clear statement of what it is, backstory, and what is different; drop marketing language; do not use a company or project name as your username; put an email in your profile.
- R9 (FAQ): do not delete and repost; reposts are only ok if the story did not get significant attention in about a year.
- R10 (FAQ): a text-only submission cannot contain a link, so the post links to the repo and the story goes in the first comment (or the text field, which appears at the top).
- Not stated on any page I read: the 80-character title limit. Treat 80 as a safe cap; "limit not verified on the pages read".

## 2. Examples reviewed (11 opened; all points and comment counts as seen on 2026-12-28, so recent posts are still moving)
| # | URL | Seen | Title style | Maker text | What I learned |
|---|---|---|---|---|---|
| 1 | https://news.ycombinator.com/item?id=51022963 | 338 pts, 109 comments | names the tool and a concrete result | long first comment (about 3,700 characters) with motivation, benchmark numbers, reproduction pointers and a "limits and caveats" list that asks for reports on hardware the maker had not tested | the strongest pattern: numbers, honest limits, a specific ask |
| 2 | https://news.ycombinator.com/item?id=51051890 | 98 pts, 16 comments | states what it does and what it avoids | no top-level comment from the poster in the thread data | traction without a maker comment is possible when the idea is novel |
| 3 | https://news.ycombinator.com/item?id=51059526 | 258 pts, 67 comments | plain project description | none from the poster found | hardware-adjacent project people can build; a plain title worked |
| 4 | https://news.ycombinator.com/item?id=51020168 | 100 pts, 77 comments | name plus a question | short comment (about 260 characters): inspiration, the hardest part, a feedback ask | short is fine if it names the hard part |
| 5 | https://news.ycombinator.com/item?id=51090456 | 4 to 5 pts, 1 comment | title is a comparative claim ("faster and more extensible than" a named tool) | none | comparative claims in titles invite proof demands; this is a thing to avoid |
| 6 | https://news.ycombinator.com/item?id=51080730 | 6 pts, 2 comments | "self-hosted ... single binary" | none; the first reply asks when the source will be opened | if the code is not visible, the first question is about openness |
| 7 | https://news.ycombinator.com/item?id=51088681 | 4 pts, 0 comments | plain, one claim | none | one strong claim and no explanation draws no discussion |
| 8 | https://news.ycombinator.com/item?id=51083774 | 6 pts, 0 comments | contains "Ultrafast" | none | superlatives and no numbers in the title or text |
| 9 | https://news.ycombinator.com/item?id=51079157 | 6 pts, 0 comments | slogan style tail ("Four words away") | none | slogan titles read as marketing |
| 10 | https://news.ycombinator.com/item?id=51085264 | 9 pts, 0 comments | license stated in the title | none | licence up front is useful, but without a comment nothing seeds discussion |
| 11 | https://news.ycombinator.com/item?id=12804466 | 69 pts, 35 comments (2016) | "A simple and language-independent SQL schema migration tool" | the maker answered each comparison question in-thread | a closest-category Show HN: the thread was mostly "how is this different from Flyway and others" |

Caveats: posts 5 to 10 are under two days old, so "no traction" may just mean "not yet". The sample is small and hand-picked from /show, not a trend. Poster identities are deliberately not recorded.

## 3. Title options (all begin "Show HN:", all 80 characters or fewer, limit not verified on the pages read)
1. Show HN: Lattice - Rehearse a Postgres or MySQL migration on a shadow copy (74)
2. Show HN: Lattice - Open-source migration tool that previews lock risk (69)
3. Show HN: Lattice - Plan, rehearse and roll back Postgres and MySQL migrations (77)
4. Show HN: Lattice - A Go CLI that rehearses schema migrations on a shadow copy (77)
5. Show HN: Lattice - Estimate lock risk and duration before a migration runs (74)
6. Show HN: Lattice - Single-binary schema migrations with automatic rollback (74)
7. Show HN: Lattice - Check lock risk before you apply a database migration (72)
8. Show HN: Lattice - Open-source schema migrations with a lock-risk preview (73)

Pick: option 1 (74 characters). Why: it states the one thing that differs from Flyway-style tools (rehearsal on a shadow copy), names the two supported engines, has no superlative or comparative claim (see example 5), and a stranger knows what it is without the product name (R8). The shadow-copy claim must be confirmed by the engineer before posting, because the brief also calls "shadow run" the new 1.0 feature (see flags).

## 4. First comment (208 words; plain text, first person; submit the repo URL as the link)
Hi HN, I am one of the three people building Lattice, a command line tool for running schema migrations on PostgreSQL and MySQL. It is a single Go binary under Apache-2.0. SQLite support is in beta.

[Founder to write: the incident or frustration that made you build it. Two sentences, no adjectives.]

How it works: Lattice plans a migration, runs it in a shadow copy of the database, and reports lock risk and estimated duration. It then applies the migration and rolls back automatically if the checks fail. [Engineer to confirm: how the shadow copy is created and what it costs on a large table. This is the tradeoff people will ask about.]

What is unfinished: SQLite is beta, and users report about 25 minutes from install to a first successful run, which is too long. I am working on that.

There is a paid hosted product, Lattice Cloud (dashboards, approvals, audit log). The CLI does not need it and there is no signup.

Try it: `go install github.com/lattice-sample/lattice@latest` (illustrative, engineer to confirm, not run), then run the init step from the quickstart. Source: github.com/lattice-sample/lattice (fictional sample URL).

What I would like to know: which checks would you want to see before a migration touches your production database?

Note for the maker (R7): HN asks that posted text be written by hand with no LLM generation or editing. Treat this block as an outline of facts and rewrite it in your own words, filling the two bracketed gaps yourself.

## 5. Rules compliance checklist
| Rule | Check | Status |
|---|---|---|
| R1 something people can run | open-source CLI, binary install | met on paper; install not run |
| R2 non-trivial, maker present | 3-person team; maker must stay in the thread | met if the plan in section 8 is followed |
| R3 no signup barrier | CLI has no signup; Cloud is optional | met (no signup in the first comment) |
| R4 not a minor upgrade | posting around 1.0 with the shadow run feature | RISK: if the shadow copy run ships only in 1.0, post after 1.0 is downloadable, not before; if 1.0 is a minor bump, wait for a bigger story |
| R5 no vote or comment requests | none in title or comment; section 8 forbids it | met |
| R6 title style | no caps, no exclamation, no claim of greatness, no editorializing | met |
| R7 handwritten text | draft is an outline; maker rewrites | open: maker action |
| R8 clear statement, backstory, no marketing, personal username | statement present, backstory placeholder, no marketing words; account must be a person not "lattice" | open: founder backstory and username |
| R9 no repost abuse | single post; no delete and repost | met |
| R10 link goes to something usable | link to the repo, not a landing page or Cloud signup | met if the repo README has a working quickstart |

Affiliation: the first comment states the author is on the team and discloses the paid Cloud product.

## 6. Alternative angles
- Technical: "How we estimate lock risk before running ALTER TABLE", leading with the mechanism of the shadow copy and what the estimate gets wrong. [Engineer to supply the mechanism; nothing here is invented.]
- Story: "Our quickstart took 25 minutes to a first run, so we are cutting it" with the before and after, if the team actually shortens it before posting. Only usable if the after number exists.

Three things not to say: (1) "the safest way to migrate" or any superlative; (2) "better than Flyway/Liquibase/Atlas" or any comparative claim without a reproducible test; (3) any call to upvote, "support us", or "we are launching today, please check it out".

## 7. Do-not-say list
"disrupting", "revolutionary", "game-changing", "blazing fast", "zero risk", "enterprise-grade", "10x", "please upvote", "support us on Product Hunt too".

## 8. Opening-hour plan
- A named maker answers every comment for the first 6 hours; a second engineer watches for technical questions on the shadow copy and licensing; a third covers installs and bug reports.
- Nobody on the team asks friends, customers or the 11 design partners to upvote or comment (R5). Design partners may comment only if they have something genuine to say and disclose the relationship.
- Post from a personal account, with an email in the profile (R8). Do not post from several accounts.
- Prepare the briefing from `launch-comment-prep` and run `launch-timing-check` the day before.

## 9. Flags for the founder and engineer
1. Is "run in a shadow copy" shipping today, or is it the 1.0 "shadow run" feature? The sample says both. This decides whether a Show HN is possible now (R3, R4).
2. Exact install command and a tested clean-machine install.
3. Founder backstory (two sentences).
4. How the shadow copy is made, and its cost on large tables.
5. The 25-minute quickstart: a fix before launch would improve both the post and the first-try experience.
