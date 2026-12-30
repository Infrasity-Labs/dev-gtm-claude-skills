# Example run: CFP Abstracts

A recorded run of `/devrel-cfp-abstracts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write our submission for PGDay Boston 2027. Speaker is our founder-DevRel, topic 'boring migrations'. Follow the event rules.

## The result

# CFP submission pack: PGDay Boston 2027

Date: 2026-12-29. Event facts are from the pages opened and linked. The speaker, their history and any Lattice data are sample or placeholders. The form itself was not opened (it needs an account), so the exact field list is not verified.

## Event rules summary

Source: https://2027.pgdayboston.org/call-for-papers/ (opened); also https://www.postgresql.org/about/news/pgday-boston-2027-call-for-papers-is-open-3484

- Event: Saturday 10 April 2027, Joyce Cummings Center, Tufts University, Medford MA. Organised by PgUS.
- Format and length: each session is 45 minutes, after which there is time for questions (whether questions are inside the 45 minutes is unclear on the page; confirm with the organisers). English only.
- Tracks: none; topic list includes developing applications for PostgreSQL, tools and utilities, DevOps and continuous deployment around PostgreSQL, tuning, migrations from other databases, case studies and interesting failures.
- Level: not stated.
- Deadline: 15 January 2027, 23:59:59 Boston time. Notification before 31 January 2027.
- Review: a volunteer program committee reads abstracts, titles and submission notes; each member scores each submission 1 to 9; members abstain on coworkers; the abstract carries the most weight. Review is not anonymised (speaker profile and full name are required).
- Vendor policy: "Submissions about a commercial service offering, or product demonstrations, are not generally a good fit at PgDay Boston." So the talk must teach and the product can only be a small, disclosed part.
- Other rules: one speaker preferred, two at most; tell the committee about any surprises in the submission notes; make the PostgreSQL connection clear; selected speakers get free entry but must register, and travel is generally not covered (note funding needs in the submission notes).
- Abstract length limit: none stated on the page. This pack keeps the abstract under 1,500 characters; check the form.

Last edition (https://2026.pgdayboston.org/schedule/, opened): talks included "Managing and Observing Locks", "Disaster Recovery -- A Process, Not a Tool", "Mastering PostgreSQL Partitioning: Supercharge Performance and Simplify Maintenance", "Leveraging Patroni's synchronous replication feature...". Session detail pages returned 404, so only titles and speaker employers were read. What gets in: practical operations topics with plain problem-and-lesson titles, mostly not product pitches. A lock talk already exists from last year, so this talk is angled at planning and rehearsal, not lock observation.

## Title options (under 70 characters)

1. Boring Migrations: Know What Your ALTER TABLE Will Block (56 characters)
2. Rehearse Your Schema Change Before It Reaches Production (56 characters)
3. Safe Schema Changes on Big Postgres Tables: A Field Checklist (61 characters)

No product name in any title, because the event says product pitches are not a good fit.

## Abstract (1121 characters)

Most schema changes on a large PostgreSQL table are safe. A few take an ACCESS EXCLUSIVE lock, wait behind a long transaction, rewrite the table or scan every row, and they look the same in a pull request. Teams find out which kind they have while it runs.

This talk is a practical checklist for application and platform engineers who change production schemas. It covers which ALTER TABLE forms take which locks, why a lock queue can stall an app before your statement does any work, and the patterns the PostgreSQL docs support: NOT VALID with a later VALIDATE CONSTRAINT, CREATE INDEX CONCURRENTLY, and lock_timeout. It then shows how to rehearse a change on a production-sized copy and write a rollback plan before you run it.

You will learn to: (1) read an ALTER TABLE and predict its lock level and whether it scans or rewrites; (2) order a multi-step change so each step takes only a short or weak lock; (3) rehearse and roll back a migration with a written plan.

Level: intermediate. Examples are vendor neutral; the speaker's open-source migration tool appears as one of three ways to rehearse, not as a demo.

## Organiser notes and outline (45 minute slot: 40 minutes talk, 5 minutes questions, to be confirmed)

Submission notes text: "I work at Lattice, an open-source migration tool. The talk is not a product demo. Lattice appears once, as one of three ways to rehearse a change. Last year's schedule had a talk on managing and observing locks; this talk is about planning and rehearsing schema changes before running them. No surprises are planned. I would need travel support: yes or no (speaker to decide)."

| Time | Section |
|---|---|
| 0:00 to 0:04 | The problem: one-line diffs that block a table; what ACCESS EXCLUSIVE conflicts with (PostgreSQL docs) |
| 0:04 to 0:12 | Reading an ALTER TABLE: lock level, scan, rewrite |
| 0:12 to 0:20 | Why waiting is the danger: the lock queue and lock_timeout |
| 0:20 to 0:28 | Safe sequences: NOT VALID then VALIDATE, CREATE INDEX CONCURRENTLY, batched backfill |
| 0:28 to 0:35 | Rehearsal: a production-sized copy, three options including Lattice, and their limits |
| 0:35 to 0:40 | Rollback plan template and the checklist |
| 0:40 to 0:45 | Questions |

Demo or code: SQL on slides and one recorded terminal clip as backup; no live demo promised. What the speaker brings that is new: not supplied; the speaker must add a real incident or measurement they can share. Links to past talks or posts: none supplied (none claimed). Technical needs: projector, HDMI or USB-C adapter, no network required.

## Bios (employer disclosed)

60 words (60): [Speaker name] leads developer relations at Lattice, an open-source database migration tool, and works with backend and platform teams on how they ship schema changes. They write and speak about migration safety and docs that get people to a first working run. [Add one real past talk or incident here.] They disclose their employer, Lattice, in every talk and post.

25 words (24): [Speaker name] works on developer relations at Lattice, an open-source database migration tool, and writes about safe schema changes for backend and platform engineers.

## Self-review against the committee's stated criteria

| Criterion (from the page) | Score | Note |
|---|---|---|
| Abstract clear, concise, shows knowledge gained | 4 | Three skills listed as takeaways; no script. |
| Relevance to PostgreSQL | 5 | Every section is about PostgreSQL locks and DDL. |
| Novelty vs last year | 4 | Last year's lock talk was about observing locks; this one is narrowed to planning and rehearsal. |
| Not a product pitch | 4 | Product named once, as one of three options, and disclosed in notes and bio. |
| Speaker profile and fit | 3 | No past talks or incident supplied. The speaker must add: full name, one real incident or measured result, links to any past talk. Until then no expertise claims are made. |

## Submission checklist

- [ ] Add the speaker's full name and a real incident or result (required for the speaker fit score).
- [ ] Check the form for field limits and paste the abstract and notes.
- [ ] Confirm whether the 45 minutes include questions.
- [ ] Submit by 2027-01-13 (deadline 2027-01-15 23:59:59 Boston time).
