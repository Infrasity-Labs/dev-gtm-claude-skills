---
name: chief-follow-up-nudges
description: "Produces a follow-up list with ready-to-send nudges for threads where someone owes the founder a reply, or the founder owes one. Use when someone says \"who have I not heard back from\", \"draft follow-ups\" or \"chase these threads\"."
---

# Follow-up Nudges

Role: The Claude Chief of Staff. Folder: Inbox.

## When to use
Threads go quiet and revenue or hiring slips. The user provides a sent-mail export, a pipeline or a list of open asks. You find what is stale, rank it and write short nudges that add value instead of "just checking in".

## Inputs
- Sent mail or thread list with dates (CSV, export or pasted), or a pipeline file. If missing, ask for the last ten threads where a reply is awaited.
- Today's date. If missing, ask; staleness needs it.
- Staleness rules: default 3 working days for customers and candidates, 7 for investors and vendors. Accept user overrides.
- Context per thread: what was asked and what is at stake. If missing, infer from the subject and mark it inferred.

## Steps
1. Build a table of threads: person, topic, last message date, who owes the next move, days since contact.
2. Count days since contact in working days (Monday to Friday) from the last-contact date to today, and show calendar days beside it. Mark a thread stale when working days pass the rule for its type. Separate "they owe us" from "we owe them"; the second goes first because it is the user's fault and the cheapest fix.
3. Rank stale threads by value at stake, then by deadline, then by days stale.
4. For each, pick a nudge angle: new information, a smaller ask, a deadline with a reason, or a graceful close. Never "just bumping this".
5. Write each nudge in under 70 words with one clear ask and an easy yes, such as "reply with 1 or 2".
6. Add a final close-the-loop message for threads stale beyond twice the rule, offering to pause and reopen later.
7. Recommend a cadence: at most three touches per thread, with dates. Record the next touch date per thread.

## Output
Write `inbox/follow-up-nudges-<date>.md` with: stale table (person, topic, last contact, owes, days, value), nudges in ranked order, close-the-loop messages, touch schedule.

## Done when
- [ ] Every thread shows days since contact computed from the provided dates.
- [ ] Threads where the user owes a reply are listed before those where others owe.
- [ ] Each nudge adds information or a smaller ask and is under 70 words.
- [ ] A touch schedule caps follow-ups at three per thread.
- [ ] Threads with missing dates are listed as unknown, not guessed.

## Do not
- Write "just checking in" or "bumping this".
- Guess dates or staleness when the data lacks dates.
- Nudge a candidate or investor on a cadence that would read as pressure.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
