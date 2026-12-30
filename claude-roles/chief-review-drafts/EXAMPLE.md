# Example run: Review Drafts

A recorded run of `/chief-review-drafts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write a review for Raj. I only have the standups and the OKR file, so be honest about what we do not know.

## The result

# Review draft: Raj. CONFIDENTIAL. Draft for the founder only.

Evidence base: FICTIONAL standup-notes.md (one week, undated) and the okrs.csv row owned by Raj. This is a thin review. Missing: peer feedback, multi-week results, the docs accuracy record, any user test. Ratings use the default scale below, meets, exceeds.

## Evidence map
| Expectation | Evidence found | Source |
|---|---|---|
| 1 Quickstart under 10 minutes | quickstart rewrite 60% (Mon) then "quickstart done" (Tue); key result moved from 25 to 17 minutes against a target of 10 | standup-notes.md; okrs.csv |
| 2 Examples repo works (8 examples) | "3 of 8 examples fixed" (Wed); "stuck on MySQL example" (Thu) | standup-notes.md |
| 3 Docs accurate and tested with a fresh user | no evidence provided | none |
| 4 Collaborates, asks for help early | "Might need help with the MySQL one" (Wed); "asked Dana, no reply yet" (Thu) | standup-notes.md |

## Strengths
1. Delivered the quickstart rewrite fast: 60% on Monday, done on Tuesday (standup-notes.md). Effect: the okrs.csv key result sits at 17 minutes from a 25 minute start, 53.3 percent of the way to the target of 10.
2. Raised the MySQL problem early: flagged it as a possible need on Wednesday and asked Dana on Thursday (standup-notes.md). Effect: the blocker is visible and can be cleared.
3. Moved the examples repo from "starting cleanup" (Tue) to 3 of 8 fixed (Wed). Effect: three examples are working per his report.
The evidence supports three strengths, all from one week.

## Growth areas
1. Blocked status without detail. Behaviour: Thursday's update says "stuck on MySQL example" without naming the failing step or what he tried (standup-notes.md). Impact: someone other than Dana cannot help without asking Raj first. Suggestion: post the failing step and the last thing tried. Progress check: any blocker line includes both for the next four standups.
Only one growth area is supported by this evidence. Dana's slow reply is not Raj's growth area.

## Proposed ratings (proposals for the founder to decide)
| Expectation | Proposed rating | Justification |
|---|---|---|
| 1 | meets | rewrite delivered in two days; 17 against 10 means the target is not yet reached |
| 2 | meets, provisional | 3 of 8 done, 5 outstanding, one hard example open |
| 3 | no evidence provided, not rated | nothing in the inputs |
| 4 | meets | asked early, one clear escalation |
| Overall | meets, provisional | one week of evidence; three of four expectations rated |

## Bias check
- Recency: all evidence is from one week, so I lowered the overall from "meets" to "meets, provisional" and did not rate expectation 3.
- Halo: the quickstart result does not lift the examples rating; each is rated on its own evidence.
- Similarity: no personal comparisons used.
- Vague words: "attitude", "strong" and "proactive" are not used; strengths cite dated behaviour.
- Rewrites made: the overall rating was changed as stated above.

## Next goals
1. Reduce the measured quickstart time from 17 to 10 minutes or less by 2027-03-31 (quarter end), measured with a fresh user.
2. Get 8 of 8 examples passing by 2027-02-26 (proposed date).
3. Keep blockers open no longer than one working day without escalation, with the failing step and the attempt noted; target zero older than one day each Friday.
Support from the founder: protect Dana's time for Raj's MySQL question this week, and a 30 minute weekly check-in.

## Talking points for the conversation
- Open with strength 1 and the 53.3 percent progress on the quickstart.
- One surprise to avoid: the "meets, provisional" rating when he hears "no evidence" for docs accuracy. Say why the evidence is thin.
- Questions for Raj: what makes the MySQL example hard, what would a fresh-user test look like, what help does he want from Dana or me.
