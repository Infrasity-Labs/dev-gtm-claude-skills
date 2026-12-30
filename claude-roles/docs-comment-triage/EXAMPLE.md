# Example run: Comment Triage

A recorded run of `/docs-comment-triage` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Go through the docs feedback inbox, tell me what is true, what to fix now, and draft replies.

## The result

# Docs comment triage (FICTIONAL sample data)

Date: 2026-12-29. The live site does not exist, so each claim is checked against the page text files named in the Evidence column (file and line). Commenters are anonymous in the export; no personal data was present.

## 1. Counts by class
| Class | Count | Comments |
|-------|-------|----------|
| error in docs | 2 | 1, 2 |
| missing content | 3 | 4, 7, 8 |
| confusing content | 2 | 6, 9 |
| product bug | 1 | 5 |
| spam or noise (no text or praise only) | 2 | 3, 10 |

Total 10 ratings, 9 with text, 8 down and 2 up.

## 2. Triage table (sorted by action, then urgency)
| ID | Page | Class | Verified | Action | Owner |
|----|------|-------|----------|--------|-------|
| 1 | /docs/quickstart | error in docs | yes: quickstart-current.md line 11 says `lattice init --driver postgres`; commit #491 renamed it `--db`; line 12 of the same file admits the real flag is --db | fix now (G1) | Docs |
| 2 | /docs/quickstart | error in docs | yes: line 11 says it creates lattice.toml; #490 and line 12 say lattice.yaml | fix now (G1) | Docs |
| 6 | /docs/reference/config | confusing | partly: sample-pages.md line 26 lists `apply.timeout - How long to wait`, so the key exists but has no unit, default or explanation | queue (needs the unit and value syntax from engineering) | Docs, then Product |
| 4 | /docs/install | missing content | yes: sample-pages.md lines 5 to 7 give no OS or architecture instructions; quickstart-current.md line 8 says "No checksum, no OS list"; ticket 11 corroborates | queue (needs the right arm64 download from Product) | Docs, Product |
| 9 | /docs/quickstart | confusing | yes: quickstart-current.md line 15 says "Set your connection string. See the configuration page." and gives no command; ticket 12 says three pages disagree | queue (needs the single supported way to set it) | Docs, Product |
| 5 | /docs/rollback | product bug (already fixed) | yes for the behaviour: commit #505 says rollback now drops partial indexes; ticket 10 same symptom. Page text not available | reply only plus one-line docs note once 1.0 ships | Docs |
| 7 | /docs/lock-risk | missing content | cannot fully verify: mdx/lock-risk.mdx line 8 renders a RiskTable component whose content is not in the source; the surrounding text (line 10) has no threshold | route to product (what number is too high is a product decision) | Product |
| 8 | /docs/cloud/approvals | missing content | yes for the excerpt: sample-pages.md lines 29 to 32 (page E) have no mention of notification; ticket 13 asks the same | route to product (the mechanism must be confirmed) | Product, Support |
| 3 | /docs/quickstart | noise | not applicable: positive rating with no text | ignore | n/a |
| 10 | /docs/concepts/shadow-copy | noise (praise) | not applicable: "great diagram" | ignore; share with the team | n/a |

## 3. Duplicate groups
- G1: comments 1 and 2, both about quickstart step 2 (flag and file name). Count 2. One edit closes both. Tickets 1, 7 and 11 describe the same problem (3 more signals, not comments).
- Same page, different problems: comments 1, 2, 3 and 9 are all on /docs/quickstart (4 ratings), but 9 is a different step (step 3).
No other duplicates.

## 4. Reply drafts (replies are not sent; channel and visibility unknown)
Each reply states what changes or gives the answer and links the page. No dates or promises.
- Comments 1 and 2 (one reply for G1): "Thanks for flagging this. You are right: step 2 of the quickstart showed an old flag and file name. In Lattice 1.0 the flag is `--db` and the config file is `lattice.yaml`. We are correcting the page: https://lattice-sample.example/docs/quickstart (fictional URL)."
- Comment 4: "Thanks. The install page did not cover Apple silicon. We are adding that to the page: https://lattice-sample.example/docs/install (fictional URL)."
- Comment 5: "Thanks for the report. A failed migration could leave a partially created index in 0.9.x. In 1.0.0-rc1 rollback now drops it. Details will be added to https://lattice-sample.example/docs/rollback (fictional URL)."
- Comment 6: "Thanks. The `apply.timeout` key is listed but without its unit and default. We will describe it on https://lattice-sample.example/docs/reference/config (fictional URL). The default is 5 minutes in 1.0.0-rc1 (it was 30 seconds before)."
- Comment 7: "Good question. The page does not say how to read the lock risk figure, and we are checking with the product team what guidance to publish: https://lattice-sample.example/docs/lock-risk (fictional URL)."
- Comment 8: "Thanks. The approvals page does not say how approvers are notified, and we are confirming how it works before writing it up: https://lattice-sample.example/docs/cloud/approvals (fictional URL)."
- Comment 9: "Sorry about the time it took. Step 3 only pointed to another page. We are putting the connection step on the quickstart itself: https://lattice-sample.example/docs/quickstart (fictional URL)."

## 5. Fix tickets (ready for the queue)
| Ticket | Page and line | Expected change | Closes |
|--------|---------------|-----------------|--------|
| T1 | quickstart-current.md line 11 | change `--driver postgres` to `--db postgres`; change "creates lattice.toml" to "creates lattice.yaml"; delete the note on line 12 | comments 1, 2 |
| T2 | quickstart-current.md line 15 (step 3) | replace "See the configuration page" with the exact way to set the connection (to confirm with Product; ticket 12 shows pages disagree) | comment 9 |
| T3 | sample-pages.md page D line 26 | replace "How long to wait" with type, unit, default (5 minutes in 1.0.0-rc1, #509) and an example (value syntax to confirm) | comment 6 |
| T4 | sample-pages.md page A lines 5 to 7 (install) | add an Apple silicon (arm64) section and the right download link (to confirm) | comment 4 |
| T5 | rollback page, near the top (page text not available, so no line) | add "Fixed in 1.0.0-rc1: rollback drops partially created indexes (#505)" | comment 5 |
| T6 | mdx/lock-risk.mdx after line 8 | add a section explaining how to read the lock risk figure; threshold wording to be supplied by Product | comment 7 |
| T7 | sample-pages.md page E, after line 31 | add how approvers are notified, once Product confirms | comment 8 |

## 6. Ignored items
- 3: rating up with no text on /docs/quickstart. Reason: nothing to act on.
- 10: "great diagram" on /docs/concepts/shadow-copy. Reason: praise, no change needed; pass it to the author.
