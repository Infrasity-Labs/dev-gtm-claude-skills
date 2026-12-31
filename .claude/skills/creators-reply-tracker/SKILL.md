---
name: creators-reply-tracker
description: "Builds and updates a tracker of every creator conversation, classifying replies as interested, rates requested, soft no, hard no or waiting, with next actions and dates. Use when someone says 'track creator replies', 'where do we stand with each creator', or 'update the outreach pipeline'."
---

# Reply Tracker

Role: The Claude Creator Manager. Folder: Outreach.

## When to use
Messages are out and replies arrive across email, DMs and forms. The manager needs one view of stage, owner and next step so that no warm creator goes cold.

## Inputs
- Outreach log. Required.
- Today's date. Use the date the user gives, otherwise the system date, and print it at the top of the output. Owner defaults to 'user' when the log has none; say so.
- New replies pasted by the user. Ask for them if there is no text to classify.
- Pipeline stage names. Default: Not contacted, Contacted, Replied interested, Rates received, Negotiating, Agreed, Declined, Parked.

## Steps
1. Create or load the tracker with columns: creator, platform, route, first sent, last touch, stage, reply summary, rate quoted (with currency), next action, next action date, owner, notes.
2. Classify each reply: interested, asking for rates, sent rates, soft no (not now), hard no, auto-reply, wants more detail. Quote the key phrase in the reply summary. If a reply is ambiguous (for example 'send rates' could mean you send yours or they send theirs), classify it as the safer option, quote it, and make 'clarify' the next action.
3. Set the next action for each: send brief, ask for analytics, answer pricing question, schedule follow-up, or close. Each action needs a date and an owner.
4. Calculate pipeline metrics: contacted, replied, reply rate, rate-received count, agreed count. Show the formulas. Reply rate is replies excluding auto-replies divided by creators contacted.
5. Flag items due in the next seven days and items overdue.
6. Record soft nos as parked with a revisit date and the reason they gave, and hard nos as declined with no further outreach.
7. Write a short weekly summary: who moved stage, who is stuck, and the one decision needed from the user.

## Output
File `outreach/reply-tracker-<date>.md`: the full tracker table, metrics block, due this week list, and a weekly summary. Keep a stable column order so it can be updated next time.

## Done when
- [ ] Every creator in the log has a stage, a next action and a date.
- [ ] Replies are classified with a quoted phrase.
- [ ] Reply rate is computed and excludes auto-replies, with the formula shown.
- [ ] Overdue and due-this-week items are listed.
- [ ] Soft nos have revisit dates and hard nos are closed.

## Do not
- Do not count an auto-reply as interest.
- Do not change a creator's stage without a message to support it.
- Do not invent a rate that was not quoted.
