# Example run: Show HN Draft

A recorded run of `/cmo-show-hn-draft` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We want to post Lattice 1.0 as a Show HN on launch day (2027-02-09). Write the Show HN: title, first comment, and prepare us for the comments. We are three people and have never posted on HN.

## The result

# Show HN draft: Lattice 1.0 (shadow run)

Prepared 2026-12-29 for a post on or after 2027-02-09. Lattice facts are FICTIONAL sample data. The repo and site do not exist, so nothing here was verified by running or opening Lattice. Status: PRE-STAGED, DO NOT POST YET (see Readiness check).

## Rules read (URLs)

Opened 2026-12-29:
- https://news.ycombinator.com/showhn.html (Show HN guidelines)
- https://news.ycombinator.com/newsguidelines.html (general guidelines)
- https://news.ycombinator.com/item?id=22336638 (HN tips for Show HN, linked from the Show HN page; carries an edit dated 2026-03-28)
- https://news.ycombinator.com/newsfaq.html (FAQ)

Rules that shape this draft:
- Show HN is for something others can try. Off topic: blog posts, sign-up pages, newsletters, lists. "Don't post landing pages or fundraisers." (showhn.html)
- "Please make it easy for users to try your thing out, ideally without barriers such as signups or emails." (showhn.html)
- "New features and upgrades ('Foo 1.3.1 is out') generally aren't substantive enough to be Show HNs. A major overhaul is probably ok." (showhn.html). The tips add that a new release is allowed only if significantly different, with a comment linking the previous Show HN.
- "Please don't ask friends to upvote or comment. That's not ok on HN." (showhn.html). Guidelines: "Don't solicit upvotes, comments, or submissions." Tips: make sure friends do not add booster comments.
- Titles: no uppercase or exclamation points to stand out, nothing about how great it is; the title must begin with "Show HN" (guidelines, showhn.html).
- Generated text: "Please don't put generated text in HN posts. Write your text yourself" (guidelines). The tips say to write by hand and not use an LLM for any of it, "not even a tiny bit, including to edit or spruce it up". This is why the first comment below is a scaffold the maker rewrites by hand.
- Tips: explain the backstory and what is different; state plainly what it is; drop marketing language; do not use the company or project name as the username; put an email in your profile; the text goes at the top of the submission or as a first comment. FAQ: a link submission with comments is done by submitting the link, then adding a regular comment.
- Guidelines: "Please don't delete and repost." Using HN primarily for promotion is discouraged.

## Peer posts (URLs)

Found with the Algolia API (https://hn.algolia.com/api/v1/search?tags=show_hn&query=migration and related queries) and read with https://hn.algolia.com/api/v1/items/<id>. Opened 2026-12-29. Times are minutes from submission to the author's first comment.

More attention (30 or more points):
| Post | Title | Points | Comments | Intro text by maker | Author first comment | Author replies |
|---|---|---|---|---|---|---|
| https://news.ycombinator.com/item?id=47123631 | Show HN: PgDog - Scale Postgres without changing the app | 326 | 63 | yes, about 870 words | 134 min | 22 |
| https://news.ycombinator.com/item?id=34999774 | Show HN: Mathesar - open-source collaborative UI for Postgres databases | 281 | 74 | yes, about 235 words | 141 min | 12 |
| https://news.ycombinator.com/item?id=12804466 | Show HN: Rambler - A simple and language-independent SQL schema migration tool | 69 | 35 | no | 1221 min | 9 |
| https://news.ycombinator.com/item?id=42524493 | Show HN: Houseplant - Database Migrations for ClickHouse | 47 | 16 | no | 424 min | 7 |
| https://news.ycombinator.com/item?id=30408336 | Show HN: Zero-downtime PostgreSQL migrations for Ruby on Rails | 36 | 9 | no | 883 min | 2 |

Little attention (under 10 points):
| Post | Title | Points | Comments | Intro text by maker | Author first comment |
|---|---|---|---|---|---|
| https://news.ycombinator.com/item?id=46477561 | Show HN: Jetbase - A Python database migration tool (Alembic alternative) | 4 | 2 | yes, about 230 words | 203 min |
| https://news.ycombinator.com/item?id=48527301 | Show HN: Pistachio - A declarative schema migration tool for PostgreSQL | 3 | 0 | yes, about 50 words | none |
| https://news.ycombinator.com/item?id=44143663 | Show HN: pglockanalyze - See the locks your Postgres migrations will acquire | 8 | 0 | yes, about 140 words | none |

What differed (facts, small sample, no causal claim): the two posts with the most points were broader problems (scaling Postgres, a UI for Postgres), had long intro text and the makers answered 12 to 22 comments. The low-attention posts also had intro text, so a missing intro is not the explanation; they simply drew 0 to 2 comments, so there was little to answer. The posts with no intro text drew replies from the maker 7 to 20 hours after submission. The titles are all plain and name the job. Takeaway used below: a plain title, an intro text, and answers within hours.

## Readiness check

Result: NOT READY TO POST today. Reasons:
- Repo and try-it link: https://github.com/lattice-sample/lattice does not exist (sample). Marked "fail: not reachable". The draft is pre-staged.
- Try it without signup: unclear. The signup-flow sample says the CLI works without an account, but the docs do not say so. Fix: state "no account needed" at the top of the README and quickstart.
- Barrier to a first run: the quickstart needs Go 1.21 and a self-built binary, a 48-option config reference and a shadow database the user creates. About 25 minutes to a first run per user reports. Fix: prebuilt release binaries, shadow database set up by the tool or a single copy-paste command.
- README: opens with "next-generation, cloud-native, enterprise-ready platform" and a long table of contents; planned features sit in the feature list next to shipped ones. HN tips say to drop marketing language. Fix: one plain sentence, shipped features only, a short quickstart.
- Licence: clear (Apache-2.0 in README and badge, per sample).
- Release status: README badge says version 0.9.4, so 1.0 is not out. Post only when 1.0 is downloadable.
- Does the release qualify: "A major overhaul is probably ok", "new features and upgrades generally aren't". Shadow run is a substantial feature; HN decides. Frame the post as the tool, not as a version bump. Fallback: if it is judged an upgrade, submit the blog post as a regular link (the Show HN page says blog posts should be regular submissions).
- Recommendation: postpone until the repo is public, the install is a binary download and the README is rewritten; do the Show HN on launch day only if all pass.

## Title options

All start with "Show HN:" and are under 80 characters, plain, no hype words, no exclamation marks.
1. Show HN: Lattice - run SQL migrations in a shadow copy first (60)
2. Show HN: Lattice - database migrations with lock risk reports (61)
3. Show HN: Lattice - a Go CLI that tries Postgres and MySQL migrations on a copy (78)
4. Show HN: Lattice - plan, shadow run and roll back database migrations (69)
5. Show HN: Lattice - shadow runs for Postgres and MySQL migrations (64)

Pick: option 1. It names the product, the job and the order of operations in plain words, and it avoids a version number, which HN reads as an upgrade announcement.

## First comment

SCAFFOLD: maker rewrites by hand before posting. HN asks that posted text is human-written, so use this only as a list of facts and a structure. Post it as a regular comment right after submitting the link. Every `[Maker: ...]` gap is a fact the inputs did not contain.

I'm one of the three people who build Lattice, so I am the maker and not a neutral party. It started in 2023 as a weekend project. [Maker: one or two sentences, in your own words, on the migration problem that made you start it.]

Lattice is a single Go binary for PostgreSQL and MySQL migrations. You write SQL migration files, then `lattice plan` produces a risk report with lock risk and estimated duration. The 1.0 addition is shadow run: the migration is tried in a shadow database before it touches the real one. [Maker: explain in two or three sentences how the shadow database is populated and how lock risk is computed; I do not know this from the inputs.]

`lattice apply` runs the migration and rolls back automatically if checks fail. [Maker: say which checks, and what cannot be rolled back.]

What it does not do: SQLite is beta and not every check exists there. You create the shadow database yourself today, so getting to a first run takes about 25 minutes in our users' reports. Plugins, a Kubernetes operator and Slack notifications are planned, not shipped. Atlas already reports table locks on PostgreSQL and MySQL, so lock detection alone is not new.

Feedback I want: which migrations have bitten you, and where would a shadow copy give you a false sense of safety? Bug reports and design criticism are welcome.

(233 words including the gaps.)

## Q and A prep

Competitor pages opened 2026-12-29. Facts only; where a page did not say, the answer says so. Lattice facts are from the FICTIONAL brief, README and quickstart sample files.

1. How is this different from Atlas? Atlas lints migrations for table locks and table rewrites on PostgreSQL and MySQL and uses a dev database to simulate changes (https://atlasgo.io/versioned/lint, https://atlasgo.io/). It is Apache-2.0 (https://github.com/ariga/atlas). Lattice overlaps on lock detection. What Lattice does is run the migration in a shadow copy, report lock risk and estimated duration, and apply with automatic rollback in one binary. If Atlas fits your workflow, use it.
2. Why not just use Flyway? Flyway is by Redgate, Apache-2.0 on GitHub, with a command line, a desktop app and an API you can embed so migrations run at application start (https://github.com/flyway/flyway, https://documentation.red-gate.com/fd/flyway-documentation-138346877.html). Whether it reports lock risk before applying was not on the pages I opened: not verified. If you want only versioned migrations and are happy, keep Flyway.
3. Why not Liquibase? Liquibase Community moved to the Functional Source License from version 5.0; each version reverts to Apache 2.0 two years after release, and production use stays free (https://www.liquibase.com/blog/liquibase-community-for-the-future-fsl, dated 2025-09-30). Lattice core is Apache-2.0 (brief). That is a licence difference, not a quality claim.
4. Why not Alembic? Alembic is a migration tool for the SQLAlchemy toolkit in Python (https://alembic.sqlalchemy.org/en/latest/, MIT licence per https://github.com/sqlalchemy/alembic). Its docs say autogenerate cannot detect table or column renames (https://alembic.sqlalchemy.org/en/latest/autogenerate.html). Lattice uses plain SQL files (quickstart: "write SQL in the new file") and is not tied to a Python ORM.
5. Is it open source? The core CLI is Apache-2.0. Lattice Cloud (hosted dashboards, approvals, audit log) is paid. The open core has no web UI (README sample).
6. How do you make money? Lattice Cloud: 40 USD per seat per month, and a 3 month pilot at a flat 600 USD (brief). The CLI is free.
7. Security? Not verified: the inputs contain no security review or audit, so I will not claim one. The config needs database connection strings (`dsn`, `shadow_dsn`, quickstart sample). [Maker: state how credentials are handled and who to contact for reports.]
8. Which databases? PostgreSQL and MySQL. SQLite is beta and not all checks are implemented (README sample).
9. How long does it take to try? About 25 minutes to a first successful run per user reports; it needs Go 1.21 and a shadow database you create. We know that is too long and are cutting it (quickstart sample; only say this if the fix ships).
10. Do I need an account? The CLI works without one (signup-flow sample); Lattice Cloud needs signup. The docs do not yet say this; fix before posting.
11. How accurate is the duration estimate on big tables? Not verified: no benchmark exists in the inputs. [Maker: run measurements on real data and publish the numbers and their limits, or say there are none.]
12. What if apply fails halfway? The brief says automatic rollback if checks fail. [Maker: describe which failures roll back and which do not, for example statements that cannot run in a transaction.]

## Team rules

- Post from a personal account with a human username, not the company or project name; put an email in the profile (tips).
- One submission. Do not delete and repost (guidelines). A second Show HN only for a significantly different release, with a comment linking the first.
- Nobody asks friends, users or design partners to upvote or comment; no booster comments. Anyone who volunteers a comment must make it substantive and disclose their relationship.
- No second accounts.
- The maker writes the title, text and replies in their own words; do not paste generated or LLM-edited text.
- Stay in the thread for the first hours. Peers' makers took 2 to 20 hours to first reply; aim for under 30 minutes for the first reply and under 2 hours for every substantive question.
- Answer criticism with facts and links. Agree where the critic is right. Never argue, never say a critic did not read the page.
- Do not post until the readiness check passes.
