# Example run: Spotlight Posts

A recorded run of `/devrel-spotlight-posts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write a spotlight on Dana from our interviews, with a LinkedIn and an X version.

## The result

# Spotlight post: Dana (sample run, FICTIONAL, NOT APPROVED)

## Consent record
Status: **NOT APPROVED.** No written consent was supplied. Dana is a FICTIONAL person from interview-notes.md (Interview 3), whose notes include "would speak at a local meetup if someone helped with slides" but say nothing about being featured, quoted, named with company, or about logo use. Needed before publishing: name, role and company mention, quote approval, logo use, and the right to review the final text. Company approval: not asked. This draft is for internal review only; nothing is sent or published, and no one is tagged.

## Angle
"Does a migration safety tool replace your ORM's migration tool, or sit next to it?" Reusable lesson (editor's framing, to confirm with Dana): decide which layer writes migrations and which layer checks they are safe to run, before you compare tools. This is drawn from the interview notes (Alembic hand edits, confusion about replace vs beside) and is not a claim Dana made verbatim.

## Full draft
**Headline:** What a 25-person team learned before its first Lattice run: write with one tool, check with another

**Intro (116 words):**
Dana is a staff engineer at a 25-person SaaS startup. The app is Python, so migrations live in Alembic, and Dana hand edits most revisions because autogenerate misses things. When Dana looked at Lattice, a single Go binary that plans a migration and checks lock risk before it runs, the first question was not about features. It was about layers: does a tool like this replace the ORM migration tool, or sit beside it? The docs did not say. This post follows that first run, including the config error that cost fifteen minutes on step 3, and ends with a rule of thumb you can reuse when you evaluate any migration tool, whatever your ORM is.

**The story (paraphrase of the notes, no verbatim quotes available):**
Dana's team uses Alembic because the app is Python. Autogenerate misses things, so most revisions are edited by hand. [quote to be supplied by Dana: what autogenerate misses]
Dana liked that Lattice ships as a single binary. [quote to be supplied by Dana: why that matters]
The confusion came from the docs: it was unclear whether Lattice replaces the ORM migration tool or sits beside it. [quote to be supplied by Dana]

**One workflow detail (source: community export, ruth_ops, Mon 10:05, not from Dana):** `lattice init` looks for the config at ./config/lattice.yaml. If your file is ./lattice.yaml, pass it with `--config ./lattice.yaml`. In Dana's run, a config path error on step 3 of the quickstart cost about 15 minutes (interview notes). Both facts need a maintainer check before publishing.

**What could be better (Dana's points):** the docs should say whether Lattice replaces or works beside an ORM migration tool, and the quickstart config step needs the right path.

**Takeaway:** Pick the layer first. Whichever tool writes your migrations, add a step that plans and checks before apply.

**Link to their work:** none supplied. Slot for Dana to add (for example the meetup talk, if it happens).

## Fact-check table
| claim, number or quote | source | Dana to confirm |
|---|---|---|
| Staff engineer, 25-person SaaS startup | interview-notes.md Interview 3 header | [ ] (job title and company mention need approval) |
| Postgres, some SQLite in tests | Interview 3 header | [ ] |
| Uses Alembic because the app is Python | Interview 3 bullet 1 | [ ] |
| Autogenerate misses things; hand edits most revisions | Interview 3 bullet 1 (paraphrase) | [ ] |
| Likes that Lattice is a single binary | Interview 3 bullet 2 | [ ] |
| Confused whether Lattice replaces the ORM migration tool or sits beside it | Interview 3 bullet 2 | [ ] |
| Error on quickstart step 3 (config path), lost 15 minutes | Interview 3 bullet 3 | [ ] |
| Default config path ./config/lattice.yaml and --config flag | community-export.md ruth_ops Mon 10:05 (not Dana) | maintainer check |
| Would speak at a local meetup if helped with slides | Interview 3 bullet 4 | [ ] (not used in the post body) |

No numbers beyond 25 and 15 appear. No direct quotes exist in the source.

## Social variants (all draft, no tags: Dana has not agreed to tags)
**Discord (60 words):** Dana, a staff engineer on a 25-person team, shared what tripped them up on their first Lattice run: unclear whether it replaces Alembic or sits beside it, and a config path error that cost 15 minutes. Both are now on our docs list. Full story coming once Dana approves it. I work on Lattice. (Draft, not approved.)
**LinkedIn:** "Before comparing migration tools, decide which layer writes migrations and which checks them. A staff engineer at a 25-person team told us the docs did not make that clear, and a config path error cost them 15 minutes. I work on Lattice, so I am biased, and we are fixing both. Draft, pending the person's approval."
**X:** "Migration tool lesson from a user: pick which layer writes migrations and which layer checks them before you compare tools. Their first Lattice run lost 15 min to a config path. I work on Lattice. (Draft, pending approval.)"

## Approval log and publish plan
- Review status: not sent. Changes after review: none yet.
- Steps: (1) send Dana the draft with the fact-check table and ask written consent for name, role, company, quotes and logo; (2) ask the company to approve the mention; (3) fill the quote slots; (4) maintainer check of the config detail; (5) Dana approves the final text.
- Publish date: proposed 2027-01-19 only if approved by 2027-01-14; otherwise do not publish.
- 7 day thank-you and amplification plan: day 0 post and thank Dana publicly; day 1 reply to every comment; day 2 share in Discord; day 3 add to the champion page if Dana agrees; day 5 send Dana the early reach numbers; day 7 write a thank-you note and ask if they want slide help for the meetup talk.
