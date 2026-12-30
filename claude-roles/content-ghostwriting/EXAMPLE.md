# Example run: Ghostwriting

A recorded run of `/content-ghostwriting` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Ghostwrite a post for our founder in her own voice. Channel: founder blog, about 300 words. Point: a migration that passes on an empty table has told you nothing. Use the interview as the notes.

## The result

# Ghostwriting package for the Lattice founder (sample-based)

Based on sample data: voice samples and notes are FICTIONAL (Lattice is a made-up tool). Voice basis: 4 samples (enough for the 3 minimum, but a thin base, so rules are marked with how many samples show them). Date: 2026-12-29. External sources opened: none needed, the draft uses only the notes.

## Voice sheet

Observed habits, each with a quote and its source sample:

1. Short, flat sentences, often under 12 words. "We broke production on a Tuesday. It was an ALTER TABLE." (Sample 1, blog opening)
2. Opens with a blunt fact or a failure, no warm-up. "We broke production on a Tuesday." (Sample 1)
3. Says what is not known, plainly. "I do not know if this scales past a billion rows. I have not tried it." (Sample 3, Q and A)
4. Rejects marketing language openly. "No marketing, just the facts." (Sample 2, email)
5. Invites correction at the end. "Reply if I got something wrong." (Sample 4) and "tell me and I will fix it this week" (Sample 2). Seen in 2 of 4 samples.
6. Writes without contractions. "I do not", "I will not", "It is not perfect" (Samples 1 to 3). No contraction appears in any of the 4 samples.
7. "We" for team failures, "I" for opinions and promises. "We did not test it on data that looked like production" (Sample 1) versus "I will fix it this week" (Sample 2).
8. Closes with a small concrete action and its cost. "Run it on your worst table. If it finds nothing, you lost ten minutes." (Sample 4)
9. Uses the phrase "worst table" (Samples 3 and 4) and "the facts"; names the tool category plainly, no metaphors seen.
10. Words not seen in any sample: superlatives, "revolutionary", "game changer", exclamation marks. The sample set is only 4 pieces, so "avoids hype" is provisional, from 4 samples.

## Draft (founder blog, about 300 words)

**A migration that passes on an empty table has told you nothing**

Every migration tool tells you what SQL it will run. None tells you what it will do to a busy table. That is why I built the shadow run.

We had an outage once from an ALTER that looked harmless. It took a lock for eleven minutes on a table with 80 million rows. [CONFIRM: is this the same incident as the Tuesday production break in your 2024-06-04 post? If yes, say so here; if not, leave as is.]

Here is the mistake I see teams make. They test migrations on an empty dev database. Empty tables always pass. The lock risk only shows up with production-sized data and production-like traffic. A green check on an empty table is not evidence. It is an absence of evidence.

So we built a shadow run. It copies the schema and a sample of the data into a shadow database. It runs the migration there. It reports lock type, estimated duration and whether rollback works. If a check fails, nothing touches production.

I will be plain about the limits. [CONFIRM: add your limit here, for example how large a table you have run it on or which databases it supports. The notes do not give one, so I wrote none.]

One opinion I hold strongly. Rollback scripts that are never executed are fiction. If you did not run the down migration in CI, you do not have one.

If you doubt any of this, do one thing. Run it on your worst table first. If it finds nothing, you lost ten minutes.

Reply if I got something wrong. [CONFIRM: you used this close in Sample 4; keep only if you want to be contacted about this post.]

## Authenticity check

| Line | Would they say it aloud? | Claim they did not make? | Hype word? |
|---|---|---|---|
| "That is why I built the shadow run." | Yes, notes Q1 give the reason | No | No |
| "A green check on an empty table is not evidence. It is an absence of evidence." | Probably; not in the notes in these words | No new fact, but a new phrase | No. Flagged as risky, see sheet |
| Eleven minutes and 80 million rows | Yes, Q1 | No | No |
| "If it finds nothing, you lost ten minutes." | Yes, Q5 and Sample 4 | No | No |

## Claims to confirm (the person must verify)

1. The outage: ALTER on a table with 80 million rows held a lock for eleven minutes (notes Q1). Confirm numbers and that it can be public.
2. Whether that outage is the same event as the "Tuesday" break in Sample 1.
3. "Every migration tool tells you what SQL it will run and none tells you what it will do to a busy table" is a statement about all tools. Confirm you stand behind it, or name the tools compared.
4. Shadow run copies "a sample of the data": confirm this description is current.
5. "Lock risk only shows up with production-sized data and production-like traffic" (Q2): confirm the wording.
6. Limits paragraph: supply your own, or delete.

## Risky lines and alternatives

- "It is an absence of evidence." Risk: sounds clever, not seen in her samples. Alternative: "A green check on an empty table tells you nothing about production."
- Considered and removed: a line saying readers can check this without our tool. The notes do not say it, so the draft does not either.
- "Every migration tool tells you ... None tells you ..." Risk: absolute claim about competitors, could be quoted against us. Alternative: "The tools I used tell you what SQL they will run. They did not tell me what it would do to a busy table." (needs confirmation, then it becomes a personal claim)
- "Rollback scripts that are never executed are fiction." Risk: reads as an attack on teams that do have down scripts. Alternative: keep (it is her stated opinion in Q4), but pair with the CI advice, as drafted.

## Approval note

This draft is not approved. The byline owner (the Lattice founder) must read it, resolve every [CONFIRM] bracket and approve before anything is published. The ghostwriter does not publish. The byline owner stays accountable for the content.
