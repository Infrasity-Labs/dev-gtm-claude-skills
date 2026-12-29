---
name: chief-blockers-list
description: "Compiles a blockers list from notes and standups with age, owner, impact, who can unblock it and an escalation plan. Use when someone says \"what is blocking us\", \"list the blockers\" or \"what do I need to unblock this week\"."
---

# Blockers List

Role: The Claude Chief of Staff. Folder: Weekly Review.

## When to use
Blockers hide in chat and cost days. The founder provides updates and notes from the week. You gather every blocker, rank by impact, and give the founder the exact unblocking moves.

## Inputs
- Standups, notes, tickets and inbox items, for example `standup-notes.md` and `inbox.md`. If missing, ask for the week's updates.
- The team list and who holds decision authority on what. If missing, use names in the notes and mark authority as unknown.
- The weekly goals so impact can be rated. If missing, ask once.
- Today's date to compute age. If missing, use the latest date in the files.

## Steps
1. Extract every blocker: explicit ("blocked on", "waiting for") and implicit (a repeated unfinished task, an unanswered question, a decision awaiting someone).
2. For each record the first date seen, the age in days and the quote from the source.
3. Identify the blocked person or goal, and the dependency, such as credentials, a decision, a review or a customer reply.
4. Rate impact on the weekly goals as high, medium or low and give the reason; estimate the delay in days only when the data supports it.
5. Name who can unblock it. If it is the founder, put it in a "Yours to clear" section at the top.
6. For each, write the unblocking move, the person to message and a draft of the message in under 60 words.
7. Set the escalation rule: blockers older than 3 working days move to the founder, over 5 to a decision at the next sync. List which blockers have crossed each line.

## Output
Write `weekly-review/blockers-list-<date>.md` with: Yours to clear, the ranked table (blocker, first seen, age, quote, impact, unblocker, move), draft messages, escalation status.

## Done when
- [ ] Each blocker has a first-seen date, age and a quote.
- [ ] Founder-owned blockers are at the top.
- [ ] Impact has a reason.
- [ ] Each blocker has an unblocking move and a draft message of under 60 words.
- [ ] Escalation status is reported against the stated thresholds.

## Do not
- Blame a person for a blocker; describe the dependency.
- Invent a blocker from a single ambiguous phrase; list it as possible.
- Close blockers without evidence they were cleared.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
