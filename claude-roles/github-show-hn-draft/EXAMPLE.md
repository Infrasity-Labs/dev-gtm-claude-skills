# Example run: Show HN Draft

A recorded run of `/github-show-hn-draft` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are about to ship Lattice 1.0. Draft our Show HN for it: titles, first comment, are we ready, and how to handle the day. I am the maintainer.

## The result

# Show HN draft: Lattice (2026-12-29)

Nothing here was posted. Account "ana_m" is a PLACEHOLDER. The repo github.com/lattice-sample/lattice is FICTIONAL and cannot be opened, so every readiness check on the repo was "not executed" and is based on sample data (README and brief).

## Rules cited (pages opened 2026-12-29)
- Show HN guidelines, https://news.ycombinator.com/showhn.html. Binding points: Show HN is for something people "can run on their computers"; not blog posts, sign-up pages or landing pages; "make it easy for users to try your thing out, ideally without barriers such as signups"; "New features and upgrades ('Foo 1.3.1 is out') generally aren't substantive enough ... A major overhaul is probably ok"; "Please don't ask friends to upvote or comment."
- HN guidelines, https://news.ycombinator.com/newsguidelines.html. Binding points: "Please don't put generated text in HN posts. Write your text yourself"; "Don't solicit upvotes, comments, or submissions"; "Please don't delete and repost"; don't use HN primarily for promotion; throwaway/alias accounts are discouraged ("users should have an identity that others can relate to").
- Show HN tips by the moderator, https://news.ycombinator.com/item?id=22336638. Binding points (seen 2026-12-29, includes a 2026-03-28 edit): write the text by hand, do not use an LLM "even a tiny bit"; include backstory and what is different; state clearly what the project is; drop marketing language; do not use a username that is the company or project name; do not let friends add booster comments; a new release is a Show HN only if "significantly different", and a repost should link the earlier Show HN.
- Consequence for this skill: Claude supplies facts, titles and a scaffold. The maintainer writes the final submission text and replies by hand.

## Readiness checklist (sample based; repo not executed)
| Item | Result | Evidence |
|---|---|---|
| Usable without signup | PASS (sample) | Brief: OSS single binary; Cloud is a separate paid product. Not executed. |
| README quickstart works | FAIL, blocker | README says "A tool for database stuff" and gives 3 lines of usage. Brief says users need about 25 minutes to a first successful run. Not executed. |
| Licence visible | PASS (sample) | README ends with "License: Apache-2.0". |
| Demo or terminal GIF | FAIL, blocker | None in README. Needed to show `lattice plan --shadow` output. |
| Limitation list | FAIL | README lists features only. SQLite is beta; no list of what shadow run cannot detect. |
| Counts as a major change, not an increment | PASS with caution | Shadow run is a new capability, but the changelog also holds renames and fixes. Title and text must lead with shadow run and frame the tool, not "1.0 is out". |
| Project exists and can be tried today | BLOCKER | Release diff is v1.0.0-rc1. Post when 1.0 is installable, or state it is an rc. |
| Poster identity | NEEDS ACTION | Use a personal account with some history. "ana_m" is a placeholder; if it is brand new, participate first. |

Blockers: quickstart/README rewrite, demo GIF, limitations list, installable release.

## Five recent Show HN posts for similar tools (all opened via https://hn.algolia.com/api/v1/items/<id>)
1. https://news.ycombinator.com/item?id=47123631 - "Show HN: PgDog - Scale Postgres without changing the app", 326 points, 2026-02-23. Author text opens with who they are ("Lev and Justin here, authors of PgDog"), says what it is in one sentence, links the previous HN thread, and leads with the most important update ("we are in production").
2. https://news.ycombinator.com/item?id=44194082 - "Show HN: ClickStack - Open-source Datadog alternative by ClickHouse and HyperDX", 241 points, 2025-06-05. Author text: "Mike & Warren here", plain description, licence per component (Apache2, MIT), quick start link in the repo.
3. https://news.ycombinator.com/item?id=45176401 - "Show HN: Attempt - A CLI for retrying fallible commands", 73 points, 2025-09-09. Humble tone: "Nothing groundbreaking here ... made many times", then two honest reasons it was written. Good model of acknowledging prior art.
4. https://news.ycombinator.com/item?id=42524493 - "Show HN: Houseplant - Database Migrations for ClickHouse", 47 points, 2024-12-27. Same category as Lattice. No author text; the thread opened with "why is this necessary?" style questions (e.g. commenter asking whether ClickHouse has a native way, another weighing golang-migrate and Atlas). Lesson: say why existing tools were not enough, up front.
5. https://news.ycombinator.com/item?id=43771816 - "Show HN: Advanced-Alchemy - A framework agnostic library for SQLAlchemy", 38 points, 2025-04-23. Author text lists repo, docs, and a feature list. Lesson: a bare feature list got modest traction; no backstory.
Pattern: titles are "Show HN: Name - what it does", plain, 55 to 79 characters in these five (counted); author text starts with "Hey HN" plus who they are; points are as seen on the day of fetch.

## 3 title options (lengths counted)
1. `Show HN: Lattice - Rehearse a DB migration in a shadow copy before applying it` (78 chars)
2. `Show HN: Lattice - Open-source Postgres/MySQL migrations with lock-risk checks` (78 chars)
3. `Show HN: Lattice - A Go CLI that plans migrations and rolls back on failure` (75 chars)
All are at or under 80 characters, with no superlatives. Recommended: 1 (says the new behaviour).

## First comment: fact sheet and scaffold
Fact sheet (confirm every item with the maintainer; sample facts are marked):
- Who: ana_m (PLACEHOLDER), maintainer of Lattice, 3-person seed-stage team (sample).
- Why built: backend teams get surprised by locks and duration when a migration hits a big table (the changelog fixes a hang on tables over 50M rows, sample). Maintainer should add the real story.
- How it works, 5 lines: (1) `lattice plan` shows the migration; (2) `--shadow` runs it on a copy; (3) reports lock risk and estimated duration; (4) `apply` runs it for real; (5) checks fail, it rolls back automatically.
- What it does not do (confirm): SQLite is beta; no support beyond Postgres/MySQL; estimates are estimates; the 3x plan speed-up is a sample benchmark number, not a general claim and should not be quoted unless reproduced.
- Feedback wanted: "Which lock cases does shadow run miss on your schema? Does the quickstart reach a first run in under 10 minutes for you?"
- How to try: `go install github.com/lattice-sample/lattice@latest` (from README; not executed). Mention Apache-2.0. Mention Lattice Cloud only if asked.
- Links to earlier HN threads: none known; ask the maintainer.

Scaffold (the maintainer rewrites this by hand in their own words; do not paste, per HN's rule on generated text):
> Hi HN, I'm [name]. I maintain Lattice, a Go CLI for running Postgres and MySQL migrations. [One honest sentence on why you built it.] `lattice plan --shadow` runs your migration against a copy and reports lock risk and estimated duration before anything touches the real database; `apply` rolls back if checks fail. Limits: SQLite is beta, estimates are rough, [add the cases shadow run cannot see]. I would like to hear where the lock-risk report is wrong for your schema and where the quickstart loses you. Install: [command]. Apache-2.0.

## Prepared answers (notes for the human; mark ? = maintainer must confirm)
1. Why not Flyway? Flyway is Apache-2.0 and supports 50+ databases (https://github.com/flyway/flyway README). Lattice is narrower: two databases, focus on pre-flight rehearsal. Say that honestly; do not claim Flyway lacks checks, because its repo documents `check` commands (Check Risk, Check DryRun, in the file tree) - read them before comparing.
2. Why not Liquibase? Its Community edition is under the Functional Source License per https://github.com/liquibase/liquibase README; Lattice core is Apache-2.0 (sample). Facts only, no jabs.
3. Why not Atlas? Atlas describes itself as planning, linting, testing and applying schema changes and uses a disposable "dev-url" database to compute diffs (https://atlasgo.io/getting-started); it is the closest overlap. Be ready to say what shadow run on a data copy adds. ? Maintainer: do you run against real data volume?
4. Why not Alembic? It is a migration tool for SQLAlchemy in Python (https://alembic.sqlalchemy.org/en/latest/), so a different ecosystem.
5. How does shadow run copy a large table? ? Maintainer must answer.
6. Data handling: does data leave the machine? ? Sample does not say; do not guess.
7. Is the paid Cloud product required? No per brief; OSS core is Apache-2.0, Cloud is 40 USD per seat per month (sample).
8. Roadmap and SQLite beta status. ? Maintainer.
Also expect: "why the `run` to `apply` rename" and "breaking config key change"; both are in the changelog sample.

## Day plan
- Timing: pick a weekday morning in US time (reasoning: the HN audience is largest then; this is a judgement, not a measured fact). Not verified with data.
- Before: fix the 4 blockers; log into the personal account; add email to profile so mods can send a repost invite (tip page); read the tips page again.
- During: stay available about 6 hours; answer every comment by hand, thank criticism, concede real gaps, no defensiveness, no marketing words.
- Never: ask friends, users, or the team to upvote or comment, or add booster comments; do not delete and repost; do not email mods to ask for placement.
- After: file issues for good feedback and link them in the thread. If the post fails, wait; HN allows a repost only if significantly different.

## Sources
https://news.ycombinator.com/showhn.html ; https://news.ycombinator.com/newsguidelines.html ; https://news.ycombinator.com/item?id=22336638 ; https://hn.algolia.com/api/v1/search (queries on show_hn) ; the five item URLs above ; https://github.com/flyway/flyway ; https://github.com/liquibase/liquibase ; https://atlasgo.io/getting-started ; https://alembic.sqlalchemy.org/en/latest/
