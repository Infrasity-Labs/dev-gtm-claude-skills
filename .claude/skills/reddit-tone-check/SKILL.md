---
name: reddit-tone-check
description: "Produces a tone review of a draft Reddit reply or post with scored findings and a rewritten version that reads like a community member, not an ad. Use when someone says \"does this sound salesy\", \"tone check my Reddit reply\" or \"make this less promotional\"."
---

# Tone Check

Role: The Claude Reddit Marketer. Folder: Replies.

## When to use
A draft exists (from the Reply Drafts skill or written by a person) and needs a last review before posting. The reviewer is looking for marketing voice, overclaiming, and anything that reads as a sales pitch to a skeptical developer.

## Inputs
- The draft text and its destination subreddit. If missing, ask for both.
- The thread text it responds to, if a reply. If missing, judge against the draft alone and say so.
- Audience notes for the subreddit, if available (for example `subreddit-map/audience-notes-<subreddit>-<date>.md`).

## Steps
1. Read the draft once as a skeptical engineer in that subreddit. Note the first reaction in one line.
2. Scan for red flags and count them: superlatives ("best", "revolutionary", "game changer"), vague benefits without numbers, a link in the first paragraph, the product named more than once, exclamation marks, bullet lists of features, "we" language that hides who "we" is, a call to action, and a missing disclosure.
3. Check substance: does it answer the question the thread asked, is each claim verifiable (open the official doc for any technical fact you keep and cite its URL), are the numbers sourced (a number with no source is cut or marked as the author's own measurement), is there at least one honest limitation or trade-off.
4. Check the mention ratio: count the words of the product statement, excluding the disclosure line, and report the share of all words (guidance: under 15 percent). It must appear after the answer. Report the original draft's share and the rewrite's share.
5. Check respect for the community: vocabulary matches the audience notes, no talking down, no argument with critics, an honest tone toward competitors.
6. Score on four axes 1 to 5: helpfulness, honesty, brevity, promo level (5 means low promo). Give the lowest-scoring axis first (name all axes in a tie).
7. Rewrite: produce a revised version that fixes every flag without hiding the affiliation, and list each change with the reason. If a clean version is impossible, recommend sending the answer with no mention.
8. Final verdict: Post, Post after edits, or Do not post.

## Output
`replies/tone-check-<date>.md`: first reaction, red-flag table (quote, issue, fix), scores, rewritten text, a change list, and the verdict.

## Done when
- [ ] Each red flag quotes the exact phrase from the draft.
- [ ] All four axes are scored with one line of evidence each.
- [ ] The rewrite keeps the disclosure and every verifiable fact, and removes unsupported claims.
- [ ] A verdict is given with the deciding reason.

## Do not
- Make a draft sound "more human" by adding fake personal anecdotes or invented experiences.
- Remove the disclosure to improve tone.
- Add emotional manipulation or fake urgency.
- Approve a draft with an unsourced benchmark.
