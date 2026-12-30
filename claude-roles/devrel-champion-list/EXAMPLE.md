# Example run: Champion List

A recorded run of `/devrel-champion-list` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Who in our community could be champions? Rank them, tell me what to ask each one first.

## The result

# Champion list (sample run, based on FICTIONAL sample data)

## Method and sources
Candidates come from champions-candidates.md (reference CC) and the Discord export in community-export.md (reference CE, with day and time). Both are fictional and contain public activity only. No private channels, logins or DMs were used; no profiles were built beyond what the files state. Program goals given: local speakers, content and docs contributions.

Scoring scale 0 to 3. Evidence needed:
- Helpfulness: 0 none, 1 1 to 5 answers, 2 6 to 15, 3 16 or more helpful answers, counted from CE or CC.
- Creation: 1 comment or issue, 2 merged PR or several detailed issues, 3 a published post or talk.
- Product depth: 1 evaluating, 2 hands-on content or contributions, 3 customer or production use stated.
- Reach: 1 under 2k, 2 2k to 5k, 3 over 5k followers. The numbers in CC are supplied, not verified (no page opened because the handles are fictional); where unsupplied, left blank.
- Goodwill: 2 constructive and disclosed behaviour in a message, 3 repeated reliable behaviour. Blank if no evidence.
"Strong" = score of 2 or more.

## Scoring table
| candidate | helpfulness | creation | product depth | reach | goodwill | strong count | segment |
|---|---|---|---|---|---|---|---|
| dana_k | 1 (CC: 4 answers in #help) | 3 (CC: Alembic to Lattice post in Nov; meetup speaker) | 2 (CC: wrote migration post; not a customer) | 2 (CC: 2.1k followers, supplied, not verified) | 2 (CE Wed 16:45: disclosed no affiliation) | 4 | ready |
| ruth_ops | 3 (CC: 31 answers in 3 months; CE Mon 10:05) | 0 (CC: no public posts) | 3 (CC: platform at a paying team) | blank (no public posts) | 2 (CE Mon 10:05 helped kai_dev; CE Tue 08:30 asked for a sample) | 3 | ready |
| sam_b | 1 (CE Fri 15:48 closing the loop, CE Tue 11:20) | 2 (CC: 3 detailed issues, 1 doc fix PR) | 3 (CC: customer) | blank | 2 (CE Fri 15:48 reported the fix and suggested docs) | 3 | ready |
| omar_r | blank | 2 (CC: merged MySQL sample PR in Oct) | 2 (CC: MySQL sample contribution; CE Thu 09:15 uses lock risk) | blank (new to speaking) | blank | 2 | rising |
| li_wen | 1 (CC: helped once) | 0 | 2 (CC: works at a design partner; CE Tue 11:03, Thu 13:10 real usage questions) | blank | blank | 1 | rising |
| priya_r | 0 (CC: no help) | 1 (CC: one comment on a launch post) | 0 (CC: no usage evidence) | 3 (CC: 8k on X, supplied, not verified) | blank | 1 (reach only) | not a fit yet |

## Segments and why
Ready: dana_k, ruth_ops, sam_b (3 or more strong dimensions). Rising: omar_r, li_wen (some strong, others still open). Not a fit yet: priya_r.
Why priya_r ranks below ruth_ops: priya_r has the largest audience (8k, supplied) but no product use or help is shown. ruth_ops has 31 helpful answers and runs Lattice at a paying team with no public posts. A reach-only candidate would give attention without a story to tell, and ranking on followers alone is a trap. Re-check priya_r when she shows real use.

## First asks (sized to pattern) and what they get back
| candidate | first ask | in return |
|---|---|---|
| ruth_ops | Co-author the GitHub Actions sample workflow she asked for (CE Tue 08:30), as a small docs PR we review together | author credit, a direct line to an engineer, early access to the 1.0 shadow run, swag |
| sam_b | Review a draft docs PR adding the 2x disk note he suggested (CE Fri 15:48) | named credit, early access to shadow run, a thank-you note and swag |
| dana_k | A 15 minute meetup talk "from Alembic to Lattice" with slide help | slide help from us, conference ticket support if she wants to go further, her post promoted with her permission |
| omar_r | Write a short how-to for the MySQL sample files he contributed, or give a 5 minute lightning talk with a coach | credit, speaker coaching, swag |
| li_wen | A 30 minute feedback call on the approvals and plan export flow, after their company agrees | early look at the roadmap item they asked for (no delivery promised), direct line to product |
| priya_r | none yet; reply to the existing comment and point to the quickstart | n/a |

## Outreach order and rules
Order: ruth_ops, sam_b, dana_k, omar_r, then li_wen after their company approves. Rules: reach out in the venue they already use (Discord thread for ruth_ops and sam_b, the #showcase thread for dana_k, the GitHub PR thread for omar_r); say who you are and that you work for the company; accept a no without follow-up pressure; never pay for undisclosed endorsement; any paid work has a written agreement and the champion discloses the relationship in public posts.

## Privacy notes
Data stored: handle, public activity references and scores, no contact data, no private message content. Keep for 12 months or until the person opts out, then delete. Ask permission before the list is shared or the person is named publicly. li_wen is linked to a design partner employer, so do not contact them about this without that company knowing. Reach numbers are marked as user-supplied.
