---
name: chief-reply-drafts
description: "Writes ready-to-send email replies in the founder's voice for the messages that need an answer today, with open questions flagged. Use when someone says \"draft replies for these\", \"answer my top emails\" or \"write the reply to this customer\"."
---

# Reply Drafts

Role: The Claude Chief of Staff. Folder: Inbox.

## When to use
After triage the user has a short list of messages to answer. They want drafts that are specific, short and need only a quick edit. You write them without inventing facts or commitments.

## Inputs
- The messages to answer (pasted text or the Reply today list from Inbox Triage). If missing, ask for the thread.
- Facts you may use: prices, dates, decisions, product status. If a needed fact is missing, mark it as an open question in the draft.
- Voice sample: two or three past sent emails. If missing, use plain, warm, short sentences.
- The user's decision on each ask (yes, no, maybe). If missing, write the draft for the most likely decision and mark the decision clearly.

## Steps
1. For each message extract the sender's asks as a numbered list and any deadline. Every ask must be answered or explicitly parked.
2. Choose the reply shape: confirm, answer with data, decline, ask one question, or hand off. Lead with the answer in the first sentence.
3. Write the draft in under 120 words unless the thread demands more. Include the next step with an owner and date.
4. Insert bracketed open questions only where a fact or decision is genuinely missing, for example "[confirm start date]". Keep to one or two per draft.
5. Check each draft against the ask list: every ask handled, no promise the user has not authorised, price and date quoted exactly from the inputs.
6. Write a subject line only when the thread needs a new one. Add a one-line note on tone for sensitive threads such as churn risk.
7. List decisions the user must make before sending, ranked by how many drafts depend on them.

## Output
Write `inbox/reply-drafts-<date>.md` with one block per message: sender and subject, asks extracted, draft, open questions, send-readiness (ready or needs decision). End with a decisions-needed list.

## Done when
- [ ] Every ask in each message is answered or explicitly parked.
- [ ] Drafts lead with the answer and state a next step with owner and date.
- [ ] Facts such as price and dates match the provided inputs.
- [ ] Open questions are bracketed and limited to genuine gaps.
- [ ] A decisions-needed list ends the file.

## Do not
- Commit the user to a price, date or feature that is not in the inputs.
- Write a long apologetic opening.
- Write one generic template for every message.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
