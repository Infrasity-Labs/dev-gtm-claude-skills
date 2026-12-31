---
name: ai-search-follow-up-drafts
description: "Drafts the follow-up messages for listicle outreach: a polite nudge, a value-add follow-up, a thank you, and a correction request. Use when asked for \"follow up on the pitch\", \"nudge the author\" or \"ask for a correction in the roundup\"."
---

# Follow-up Drafts

Role: The Claude AI Search Lead. Folder: Listicles.

## When to use
A pitch went out and the author has not answered, or the list has been updated and something is wrong or outdated. The user needs the right message for the state, kept short and respectful.

## Inputs
- Outreach history: date sent, channel, the original pitch (a file from Pitch Writer or pasted). If missing, ask for the send date and what was said.
- The list URL, current state, and the status: no reply, replied maybe, added, declined, listed with errors.
- What new, verifiable thing exists since the pitch (release, docs page, benchmark of your own, correct fact). If none, say a nudge without news is weak and suggest waiting.

## Steps
1. Identify the state and apply the timing guideline: first nudge after 7 to 10 days, a second only after a further 14 days with new value, then stop. Say so in the file.
2. Reopen the list to check if it changed since the pitch, and compute days since sending from today's date. If the product was added, switch to a thank you and a check for accuracy.
3. For no reply: draft a 40 to 70 word nudge that adds one new useful item, repeats the affiliation, and offers to withdraw.
4. For a correction request: collect the exact sentence on the list, the correct fact, and a public source URL that shows it. Draft a 50 to 90 word message that quotes both, never demands removal, and thanks the author.
5. For added: draft a short thank you and nothing more; no request for extra links.
6. For declined: draft a one-line acknowledgement and a note to revisit after a defined event (for example the 1.0 release).
7. Write a log update line for each message so Placement Tracker stays current.

## Output
Write `listicles/follow-up-drafts-<list-slug>-<date>.md` with the state assessment and timing, the chosen drafts (only those that apply), and the log update lines. Add a "Do not send yet" note if timing rules say wait.

## Done when
- [ ] The current state is identified from facts opened or supplied.
- [ ] Timing guidance is applied and the file says whether to send now.
- [ ] Each draft discloses affiliation and is within its word range.
- [ ] Any correction request quotes the exact line and gives a public source (or the file says no correction applies).
- [ ] Log update lines are included.

## Do not
- Send more than two nudges.
- Guilt, pressure or imply a threat.
- Ask for a backlink in exchange for anything.
