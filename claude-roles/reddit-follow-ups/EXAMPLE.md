# Example run: Follow-ups

A recorded run of `/reddit-follow-ups` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our replies have been up for a few days and people answered. Draft our follow-ups, handle the critics without arguing, and tell us what these threads say about our docs.

## The result

# Follow-ups, 2026-12-29

All five responses are FICTIONAL pasted comments (based on sample data); no live permalink exists, so each was classified from its pasted text and no mod comment or removal could be checked (stated as not verified). Original replies carried a disclosure line in the last line (assumed).

## Per response
### M1 (r/sample_devops comment, stranger): "Tried Lattice last week, the shadow run caught a lock I would have shipped. Docs setup took me 30 minutes though."
- Class: Thanks, with a docs complaint.
- Draft response (within 24 hours): "Glad the shadow run caught it. 30 minutes is longer than it should be; where did you lose the most time, install or the first migration file? That helps me fix the quickstart." No repeat of the pitch, no link.
- Edit to apply: none.
- Gap logged: first-run time (see docs gaps).

### M2 (r/sample_postgres post, stranger): "Lattice rollback did not fire on my MySQL 5.7 test, is that supported?"
- Class: Bug report or complaint (also a support-matrix question).
- Draft response: "Thanks for testing it and for flagging this. To reproduce: which Lattice version, the exact MySQL 5.7 minor version, and the migration statement plus the check output? I do not know whether 5.7 is in the supported matrix, so I am checking with the team and will not guess. I cannot promise a date for a fix." (No unreleased promises.)
- Edit to apply: none.
- Support handoff text: "Reddit report: user reports rollback not firing on MySQL 5.7 (version of Lattice unknown). Need: Lattice version, MySQL minor version, statement, check output. Source: pasted comment M2. Do not promise a date." Reply sent: asked for the reproduction.
- Gap logged: supported MySQL versions are not stated in the sample brief.

### M3 (r/sample_backend comment, stranger): "Flyway is fine, no reason to move. Lattice looks like marketing."
- Class: Hostile or "you're an ad" (also partly a fair technical position).
- Draft response (exchange 1 of at most 2): "Fair. I work on Lattice, which I said in the reply and my profile, and if Flyway already does what you need there is no reason to move. If the mods would rather I removed the mention I will." No argument, no feature list, no counter-attack.
- If the mods flag it: comply at once. After exchange 2 stop replying. No colleague upvotes and no second account.
- Edit to apply: none (disclosure already present).

### M4 (r/sample_devops comment, stranger): "Atlas has better declarative diffs than anything else I tried."
- Class: Technical disagreement (a preference, not an error about Lattice).
- Check first whether they are right: Atlas's home page says "Declarative or versioned, your choice." and "Atlas is Terraform for databases" (https://atlasgo.io/ , opened 2026-12-29), so declarative schema diffing is a real, documented Atlas strength. I cannot verify "better than anything else", so I do not dispute it.
- Draft response: "That matches what Atlas documents: it offers a declarative workflow (https://atlasgo.io/). If declarative diffs are your main need it is a strong choice; the places I would compare are how each tool handles rollback and lock checks, which is where I focus." One exchange only; no disparagement.
- Edit to apply: none. Flag for the Rival Mentions skill.

### M5 (r/sample_golang comment, stranger): "Lattice pricing page says 40 per seat, is the CLI really free?"
- Class: Follow-up question.
- Draft response: "Yes: the CLI core is open source under Apache-2.0 and free to use. The 40 USD per seat per month is for Lattice Cloud (hosted dashboards, approvals, audit log). There is also a 3 month pilot at a flat 600 USD. You do not need Cloud to run the CLI." Source: sample product brief. No repeat of the product pitch.
- Edit to apply: none. Gap logged: the pricing page confuses the open-source CLI with the paid hosted tier.

Silence after 3 days: no row in the sample is silent, so this branch was not exercised (not run).

## Log table
| Id | Class | Our response | Outcome so far | Pattern worth content |
|---|---|---|---|---|
| M1 | Thanks | asked where setup time went | open | quickstart time |
| M2 | Bug or support | asked for reproduction, handed to support | open | supported versions unclear |
| M3 | Hostile | one disclosure and offer to remove | open | none |
| M4 | Disagreement | agreed with the documented fact | open | competitor comparison page |
| M5 | Question | answered license vs Cloud | open | pricing page clarity |

## Docs and content gaps (from repeat patterns)
1. Setup time: M1 reports 30 minutes; the sample brief also says users report 25 minutes to a first successful run. Two independent sources of the same pain make a quickstart rewrite the top docs job.
2. Supported database versions: M2 asks about MySQL 5.7; the brief states "PostgreSQL and MySQL" only. Publish a version matrix.
3. Pricing page: M5 had to ask whether the CLI is free; add a line that the CLI is Apache-2.0 and Cloud is optional.
4. Competitor positioning: M3 and M4 both name rivals (Flyway, Atlas); an honest comparison page with sources would answer both.
No pattern of three identical questions exists yet, so these are candidates, not confirmed docs gaps.

## Sources
sample-mentions.md (FICTIONAL), product-brief.md (FICTIONAL), https://atlasgo.io/ (opened 2026-12-29).
