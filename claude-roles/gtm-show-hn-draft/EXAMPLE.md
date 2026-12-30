# Example run: Show HN Draft

A recorded run of `/gtm-show-hn-draft` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write our Show HN for Lattice. We want to post when 1.0 ships. I'm the founder and I can be on the thread all day.

## The result

# Show HN draft: Lattice (FICTIONAL product, draft date 2026-12-29)

The repo github.com/lattice-sample/lattice and site lattice-sample.example are fictional. The origin story was not supplied, so the first comment contains marked placeholders the founder must fill. HN says not to post generated text, so this whole file is a scaffold: the founder rewrites titles and comments in their own words before posting.

## 1. Rules summary (pages opened)

Show HN guidelines, https://news.ycombinator.com/showhn.html:
- Show HN is "for something you've made that other people can play with." Off topic: blog posts, sign-up pages, newsletters.
- Make it easy to try "ideally without barriers such as signups or emails."
- "Don't post landing pages or fundraisers." The project must be one you worked on and are around to discuss.
- "Please don't ask friends to upvote or comment. That's not ok on HN."
- "New features and upgrades ('Foo 1.3.1 is out') generally aren't substantive enough to be Show HNs. A major overhaul is probably ok."
- In comments: be respectful, "Ask questions out of curiosity. Don't cross-examine."

Main guidelines, https://news.ycombinator.com/newsguidelines.html:
- "Don't solicit upvotes, comments, or submissions."
- Titles: no uppercase or exclamation points to stand out; no gratuitous numbers.
- "Please don't put generated text in HN posts" and "Don't post generated text or AI-edited text" in comments.
- "Please don't delete and repost." Questions to the moderators go to hn@ycombinator.com.
- Do not use HN "primarily for promotion"; one should also participate for curiosity.

FAQ page opened, https://news.ycombinator.com/newsfaq.html: Show HNs appear on shownew, and need a small points threshold to reach the show page. It had no section on a "second chance" re-up that I could find, so that mechanism is not verified here.

## 2. Learnings from previous Show HN threads (opened)

1. https://news.ycombinator.com/item?id=42524493 (Houseplant, ClickHouse migrations, 47 points, 16 comments). Top feedback: users said the real pain is data migrations that need chunking and async running, not managing migration files. Lesson: expect "what about big data migrations".
2. https://news.ycombinator.com/item?id=30408336 (zero-downtime Postgres migrations for Rails, 36 points, 9 comments). Commenters listed alternatives (pg-osc, strong_migrations, nandi) and asked for comparisons. The maker answered with a comparison. Lesson: have a written comparison ready.
3. https://news.ycombinator.com/item?id=11775304 (Migrate for Go, 7 points, 2 comments). Top question: "what's better ... that I should look at?" versus Goose. Lesson: the differentiator must be in the first comment.
4. https://news.ycombinator.com/item?id=46477561 (Jetbase, Alembic alternative, 4 points, 2 comments). The maker's post explained the problem and limits plainly (Postgres and SQLite only). A commenter asked a specific technical question about merge ordering; the maker answered at length. Lesson: concrete technical replies work; small posts can also get little traction.
Algolia search (https://hn.algolia.com/api/v1/search?query=database%20migration&tags=show_hn) also showed many migration tools with 0 to 7 points, so a Show HN in this category often gets little attention. Do not plan on it as a guaranteed channel.

## 3. Title options (all under 80 characters, no hype words)

1. Show HN: Lattice - run a DB migration in a shadow copy before applying it (73)
2. Show HN: Lattice - open source Go CLI for PostgreSQL and MySQL migrations (73)
3. Show HN: Lattice - see lock risk and duration of a migration before you run it (78)
4. Show HN: Lattice - schema migrations with a shadow run and automatic rollback (77)
5. Show HN: Lattice - a migration tool that tests the change on a copy first (73)

Recommended: option 1. The link goes to the repo, not a landing page.

## 4. First comment (scaffold, 240 words including placeholders)

Hi HN, I'm the founder of Lattice. [FOUNDER TO REWRITE IN OWN WORDS: HN asks for human-written text.]

Lattice is an open source (Apache-2.0) command line tool, a single Go binary, that runs database migrations more safely. It supports PostgreSQL and MySQL; SQLite is in beta.

[FOUNDER: one or two sentences on the real moment that made you build this. Not provided to the drafter, so left blank on purpose.]

How it works: you write a migration, and Lattice plans it first. The new part in 1.0 is shadow run. Lattice runs the migration against a shadow copy of the database, reports lock risk and an estimated duration, and only then applies it for real. If post-apply checks fail, it rolls back automatically.

What is rough: SQLite support is beta. Oracle is not supported. The estimated duration is an estimate from the shadow copy, and a shadow copy is not production, so it can be wrong when production load differs. The quickstart still takes people about 25 minutes to a first successful run, and we are working on that. There is a paid hosted product (Lattice Cloud) for dashboards and approvals, but the CLI and shadow run need no account and no signup.

Feedback I want most: which migrations do you still avoid running in production, and does the lock risk report show what you would want to see before you run them?

Repo: https://github.com/lattice-sample/lattice (FICTIONAL link for this sample run)

## 5. Q and A prep sheet (12 questions)

1. **Why not just use Flyway?**
   Flyway's own site describes Flyway Community as 'Database migrations made easy' with version-controlled migration scripts, industry-proven since 2010, and lists policy-as-code and drift detection under Flyway Enterprise (https://flywaydb.org/). It has a far longer track record than Lattice. Our difference is narrow: shadow run plus lock-risk reporting in the open source core. If you do not have lock or duration worries, Flyway is a fine choice.

2. **Why not Liquibase?**
   Liquibase now presents itself as a database change governance platform covering 70+ databases (https://www.liquibase.com/). That is much broader than us and fits organisations that need governance across many database types. Lattice supports PostgreSQL and MySQL only (SQLite beta). Pricing and licence terms for Liquibase: not verified, we did not open that page.

3. **Atlas already plans and tests schema changes. What is different?**
   Fair challenge. Atlas describes itself as 'Terraform for databases' that 'plans and tests every change and flags data loss, locks, and breaking changes' (https://atlasgo.io/). That overlaps with our pitch. Honest answer: the overlap is real; our angle is running the actual migration in a shadow copy and reporting duration, not only static analysis. Whether that finds more problems than Atlas does is something we have NOT benchmarked. Do not claim it is better until we have data.

4. **Why not Alembic?**
   Alembic's docs describe it as a lightweight migration tool for use with SQLAlchemy (https://alembic.sqlalchemy.org/en/latest/). If you are a Python and SQLAlchemy shop it is the natural fit. Lattice is language-agnostic because it is a Go binary. A similar question came up in the Jetbase thread, where merge ordering and multiple heads were the Alembic pain (https://news.ycombinator.com/item?id=46477561). We do not claim to fix that.

5. **What is the licence and how do you make money?**
   Core is Apache-2.0. Lattice Cloud (hosted dashboards, approvals, audit log) is 40 USD per seat per month, with a 3-month pilot at a flat 600 USD (sample data). The CLI works without an account. We will say plainly if a feature moves from core to paid; we have no plan to.

6. **Is a shadow copy safe? Does it touch production data?**
   [Founder must confirm, not in the brief] The brief says the migration runs in a shadow copy. What data the copy contains, where it lives, and whether production data is copied are NOT stated in the source material. Answer with the real design before posting; do not guess. A reader will ask about PII in the copy.

7. **What about security and credentials?**
   Not stated in the brief. Founder must document: which credentials the CLI needs, whether anything leaves the machine, and whether the CLI phones home. Until confirmed: not verified.

8. **How accurate is the duration estimate?**
   It is an estimate from the shadow copy. It will differ from production when load, hardware or table size differ. We have no published accuracy numbers, so we publish none. Related HN feedback: in the ClickHouse migration thread, commenters said the hard part is data migrations that take long and need chunking, not the migration files (https://news.ycombinator.com/item?id=42524493). Our shadow run does not solve chunked backfills.

9. **Performance: how long does a shadow run take?**
   No benchmark exists in the brief, so no numbers. Founder should run one on a realistic table size and publish the method and result. Until then say: it depends on database size.

10. **Why Go?**
   Single static binary, easy install in CI. [Founder to add the real reason in their own words; the brief only says Go, single binary.]

11. **What happens when the automatic rollback itself fails, or the DDL is not transactional?**
   Needs a real answer from the engineers: MySQL DDL is generally not transactional, so rollback behaviour must be described per database. Not stated in the brief; not verified. This is the question most likely to sink trust, so answer it with specifics before posting.

12. **Is this just a version bump? Why a Show HN?**
   The Show HN page says routine upgrades are not substantive but a major overhaul is probably ok (https://news.ycombinator.com/showhn.html). We post because shadow run is a new way to run migrations, and the thread is about the tool, not the version number. If mods disagree we will post it as a regular submission.

Competitor facts above come only from pages opened on 2026-12-29 (Flyway, Liquibase, Atlas, Alembic home pages). Anything else about them is not verified.

## 6. Try-it checklist (no signup)

- [ ] One command installs the binary (sample: exact command not given; founder supplies it, shown here as `<install command>`)
- [ ] One command runs shadow run on a sample database: `<command: confirm with the team>`
- [ ] Tested from a clean container with no config and no account
- [ ] Sample PostgreSQL and MySQL databases provided via a compose file or one command
- [ ] README top shows the shadow run output in a copy-pasteable block
- [ ] Lattice Cloud is not needed or mentioned as a requirement anywhere in the path
- [ ] Quickstart timed by someone new; today it is 25 minutes (sample) and that must drop before posting

## 7. Post-day plan

- **When:** the guidelines do not give a time. Reasoning: the audience is working engineers, mostly in the US and Europe, so a weekday morning US Pacific time is a reasonable guess. This is not verified by data.
- **Fit check:** Lattice 1.0 with shadow run is arguably a major step, not a routine upgrade, but the title and comment lead with the tool, not the version.
- **No vote solicitation.** Nobody is asked to upvote or comment, no friends, no second accounts, and no links shared in a way that asks for votes. If we share the link on our own channels, we say "here is the thread" and do not ask for votes.
- **Response routine (founder, 6 hours):** check every 15 minutes; reply to every useful comment; thank critics; answer technical points with facts and links; admit gaps ("we do not support Oracle"); never argue; no copy-paste replies; disclose affiliation every time we recommend our own tool.
- **If the post sinks:** do not delete or repost. Email hn@ycombinator.com only to ask a real question, not to demand promotion. Keep improving docs and write a normal blog post later.
- **Afterwards:** within 48 hours, turn the top questions into docs and FAQ edits, and log each bug as a public issue.
