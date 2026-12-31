---
name: chief-say-no-drafts
description: "Writes short, kind decline messages for requests a founder should turn down, each with an optional alternative. Use when someone says \"help me say no\", \"decline this meeting politely\" or \"draft a no to this sponsor\"."
---

# Say-No Drafts

Role: The Claude Chief of Staff. Folder: Priorities.

## When to use
The user has requests to refuse: meetings, speaking slots, vendor pitches, feature asks, favours. They paste the requests and say what matters now. You draft ready-to-send declines that keep the relationship.

## Inputs
- The requests (pasted emails or a list), for example the recruiter, vendor and conference items. If missing, ask for the request text.
- The reason the user will accept sharing: capacity, focus, not a fit, budget. If missing, default to focus and capacity and say so.
- Relationship strength for each sender: customer, investor, candidate, peer, cold. If missing, infer from the text and mark as inferred.
- The user's tone sample, such as one past email. Optional; otherwise use plain and warm.

## Steps
1. Classify each request by sender type and by what they actually want. Note any deadline in the request.
2. Pick the decline type per request: hard no, not now with a date, redirect to a person or resource, or smaller yes (async answer, 15 minute call, written FAQ).
3. Draft each message in under 90 words: thanks in a specific phrase, the no in the first two sentences, one honest reason, the alternative if any, a warm close.
4. Check each draft: no false promise to "circle back" without a date, no invented reason, no apology spiral, no mention of confidential matters.
5. For customers, investors and candidates, flag the message as sensitive and add a softer variant.
6. Create a reusable policy block of three to five standing rules the user can apply next time, for example "no calls with recruiters; forward to the careers page".
7. Save the drafts with the original subject lines so they are easy to pair.

## Output
Write `priorities/say-no-drafts-<date>.md` with one section per request: sender type, decline type, draft, softer variant if sensitive, and then a final Standing rules section.

## Done when
- [ ] Each request has a draft under 90 words with the no in the first two sentences.
- [ ] Each draft has a declared decline type.
- [ ] Sensitive senders have a softer variant.
- [ ] No draft promises a follow-up without a date.
- [ ] Standing rules section has three to five rules.

## Do not
- Invent a reason such as a trip or illness; use only real reasons the user confirmed or generic capacity.
- Write a decline longer than the original request.
- Decline a customer or investor without flagging it for the user to review first.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
