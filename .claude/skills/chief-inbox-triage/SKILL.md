---
name: chief-inbox-triage
description: "Produces a triaged inbox report that sorts an exported inbox into reply today, delegate, schedule, wait and archive, with a one-line reason for each. Use when someone says \"triage my inbox\", \"clear my inbox before lunch\" or \"what needs a reply today\"."
---

# Inbox Triage

Role: The Claude Chief of Staff. Folder: Inbox.

## When to use
The user has dozens or hundreds of unread emails and limited time. They export or paste the messages. You sort them, find the few that matter, and give them a lunch-time plan.

## Inputs
- Inbox export or pasted list (id, received, from, subject, snippet). If missing, ask the user to paste or export; never assume content.
- Priority context: current deals, hiring, investors, renewals. If missing, ask for the three people or topics that must never wait.
- Today's date and time available. If missing, assume 45 minutes.
- Delegates the user can hand work to. Optional.

## Steps
1. Read every message in the export. Count them and report the count at the top so omissions are visible.
2. Tag each with a sender type (customer, investor, candidate, team, vendor, finance, newsletter, cold) and a deadline if one appears in the text, with the quote.
3. Assign one action: Reply today, Reply this week, Delegate (to whom), Schedule (a call or block), Waiting (on whom), Archive, or Unsubscribe.
4. Order the Reply today list by money at risk, then relationship risk, then deadline. Give each a one-line reason, and a time estimate in minutes.
5. Total the Reply today minutes. If it exceeds the available time, mark the cut line and move the rest to Reply this week with a stated risk.
6. Find hidden risks: churn language, a missed promise, a date that slips if unanswered. List their ids and quotes first under "Look at these first". This is a pointer only; each message still sits in exactly one action bucket below it.
7. Propose three bulk actions: senders to unsubscribe from, filters to create, and templates worth saving.

## Output
Write `inbox/inbox-triage-<date>.md` with: counts, Look at these first, Reply today (ordered, with minutes), Delegate, Schedule, Waiting, Reply this week, Archive and unsubscribe, bulk action suggestions.

## Done when
- [ ] Message count in the report equals the count in the input.
- [ ] Every message appears in exactly one action bucket.
- [ ] Reply today is ordered with a reason and minutes per item and a cut line against available time.
- [ ] Hidden risks are listed first with a quote from the message.
- [ ] Bulk action suggestions are specific senders or topics.

## Do not
- Archive a message from a customer, investor or candidate without a reason.
- Invent content beyond the snippet; say "snippet only" when the body is missing.
- Send or promise to send anything; this skill only sorts.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
