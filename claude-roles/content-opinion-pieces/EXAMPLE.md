# Example run: Opinion Pieces

A recorded run of `/content-opinion-pieces` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write an opinion piece for our blog: a down migration that never runs in CI is not a rollback plan. Make it credible, not just a hot take. Our founder holds this view.

## The result

# Opinion piece package: "An unrun down migration is not a rollback plan"

Based on sample data for the founder's position (FICTIONAL, Lattice is a made-up tool). Outside facts come from pages opened on 2026-12-29. Experiments were run on our machine and are labelled.

## Thesis (single falsifiable sentence)

A down migration that has never been executed in CI is not a rollback plan, because it has not been shown to work against the current schema.

## Draft

### Your down migration is a guess. Run it.

Every major migration tool has a way to write a down script. Alembic generates an empty `downgrade()` for every revision and its tutorial says it "is only needed if down-revision capability is desired, though it’s probably a good idea" (Alembic tutorial). Many teams write the down, glance at it, and never run it.

Our founder puts it bluntly: "Rollback scripts that are never executed are fiction. If you did not run the down migration in CI, you do not have one." That is an opinion, and here is what backs it.

**What we ran.** On a local PostgreSQL 14.19, we created a table, applied migration 1 (`ALTER TABLE m1 ADD COLUMN nick text`), then a later migration 2 that renamed the column (`RENAME COLUMN nick TO nickname`). Then we ran migration 1's down (`ALTER TABLE m1 DROP COLUMN nick`). Result: `ERROR:  column "nick" of relation "m1" does not exist`. Nobody would call that script wrong when it was written. It was never run against the schema it would meet. This is a toy case on one machine. It shows how a down can rot, not how often.

**The best objection.** Several careful engineers argue that even a tested down is the wrong tool. Their case: a down restores structure, not data. One post puts it as "The down restores the schema. Data does not come back." Another says a forward fix beats a down because "a forward migration is a deliberate change written with full knowledge of the current reality ... whereas a down migration is a pre-written guess that assumes nothing has changed". A third reminds us "Application rollback != database rollback": once users write into the new structure, old code cannot simply return. The Atlas team writes that after interviewing "hundreds of engineers" they found downs "rarely used in practice".

They are right about data migrations. A tested down cannot bring back values a migration overwrote. And they are right that rolling forward is often the safest production move.

**Where our claim stands.** Our claim is narrower. It does not say every team must keep downs. It says that if your plan for a bad deploy is "run the down", then you owe that plan a test. If you cannot test it, do not call it a plan; call it a hope and write the roll-forward or restore plan instead. The tested-down habit and the roll-forward habit use the same discipline: run the recovery path before you need it. Run the up, the down and the up again in CI on a copy of production-shaped data.

**What to do instead.** (1) Run up, down, up in CI for every migration that ships with a down. (2) Delete downs you will not trust, and write in the pull request what you will do instead (forward fix, restore from backup). (3) For data-changing migrations, assume the down cannot recover data and plan a backup. (4) Keep changes backward compatible for a release so code can roll back without touching the schema.

**What would change our mind.** If a study of real incidents showed that teams who never run downs recover as fast as teams that test them, because they roll forward instead, we would drop the CI requirement and keep only the roll-forward advice. We know of no such study; we did not find one in the sources below.

*Disclosure: we make Lattice, a database migration tool whose shadow run checks rollback. We benefit if you agree with this post. Judge the argument on the experiment and the sources, not on us.*

## Counterargument sources (opened)

1. Big Iron, "Rolling back a bad migration when 'down' isn't safe": roll-forward doctrine; quote on the down being a pre-written guess. https://www.bigiron.cc/guides/rolling-back-a-bad-migration-when-down-isnt-safe
2. Orbitant, "Database migration rollback: the down does not restore data": down restores schema, not data; quotes Prisma's warning that data changes from an up "will not be reverted". https://orbitant.com/en/database-migration-rollback-down-not-restore-data/
3. System Design Classroom, "Safe Database Rollback Starts Before Deployment": "Application rollback != database rollback". https://newsletter.systemdesignclassroom.com/p/safe-database-rollback-starts-before-deployment
4. Atlas, "The Hard Truth about GitOps and Database Rollbacks": "down are rarely used in practice" after interviewing "hundreds of engineers" (the author sells a competing tool). https://atlasgo.io/blog/2024/11/14/the-hard-truth-about-gitops-and-db-rollbacks
5. Alembic tutorial (a tool default that supports writing downs): https://alembic.sqlalchemy.org/en/latest/tutorial.html
6. Flyway undo documentation (undo is labelled "Flyway Teams"), context only: https://documentation.red-gate.com/flyway/reference/commands/undo
Steelman: sources 1 to 4. They agree a down is unreliable; they disagree with the thesis only in that they would rather you not depend on downs at all. We did not check how many teams share that view, so we claim no consensus.

## Evidence list

| Item | Status | Detail |
|---|---|---|
| Up, rename, stale down fails on PostgreSQL | RUN (our machine, PostgreSQL 14.19, psql, 2026-12-29) | Error: column "nick" of relation "m1" does not exist |
| Founder's eleven minute lock on 80 million rows | Founder's claim, sample, not independently verified | Used only as the founder's account, not as evidence here (not used in the draft) |
| "Teams who never run downs recover as fast" | PROPOSED, not run | Would need incident data; no source found |
| Run up, down, up in CI on production-shaped copy | PROPOSED recommendation | Not run for any real project |

## Risk review

- Quotable out of context: "Your down migration is a guess." Reader may take it as "all downs are bad". Keep the next sentence "Run it" adjacent.
- Quotable out of context: the founder's "fiction" line. It reads as contempt for teams with downs. Sign-off needed by the founder.
- Claim needing sign-off: the disclosure and the statement that Lattice's shadow run checks rollback (from the sample brief; the product was not run here).
- Claim to avoid: any statistic on how many teams skip tests of downs. We have none.
- Plan for critics: reply with the experiment commands, concede that data migrations need backups and roll-forward, and link the sources above. Never reply by attacking the Atlas or Big Iron authors. Acknowledge affiliation in every reply.
