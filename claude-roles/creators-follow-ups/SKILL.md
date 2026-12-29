---
name: creators-follow-ups
description: "Drafts a two-step follow-up sequence for creators who have not replied, spaced and worded so it adds value instead of nagging. Use when someone says 'they did not reply', 'write a follow-up', or 'chase these creators without being annoying'."
---

# Follow-ups

Role: The Claude Creator Manager. Folder: Outreach.

## When to use
First-touch messages were sent and some creators are silent. The manager needs a respectful plan: when to nudge, what to say and when to stop.

## Inputs
- Outreach log with channel, first send date and replies. Required.
- Original messages, if available, so follow-ups do not repeat them.
- Today's date. Use the date the user gives, otherwise the system date, and print it at the top of the output.
- Any news worth sharing: launch date, new feature, a design partner quote you are allowed to use. If none, use a short question only.

## Steps
1. Filter the log for creators with no human reply. Count working days (Monday to Friday) since the first send up to today; say that public holidays are not subtracted unless the user lists them. Creators who replied, even with a soft no or a price, are listed as 'excluded: replied' and sent to the reply tracker. An auto-reply or out-of-office is not a reply: reschedule that creator for the day after the return date, and count any follow-up that was sent into the auto-reply toward the cap of two.
2. Apply the spacing rule: first follow-up 4 to 5 working days after the first send, second 7 to 10 working days after the first follow-up, then stop. Creators with slow business forms may need an extra week. State the dates. If the log shows weekend sends or follow-ups earlier than this rule, note it and do not rewrite history.
3. Write follow-up one as a short bump of under 50 words with a new angle: a relevant new asset, a specific question, or an easier ask such as 'Is a short call or a rate card easier?'.
4. Write follow-up two as a graceful close of under 40 words: acknowledge they are busy, restate the ask in one line, and say you will not message again unless they reply.
5. Respect opt-outs and negative replies at once. If a creator said no, write a thank-you and a note on when they may be contacted again only if they said so.
6. Vary the channel only where the creator lists several business routes, never by using unlisted private channels.
7. Update the status per creator to follow-up 1 due, follow-up 2 due, or closed, with the date.

## Output
File `outreach/follow-ups-<date>.md`: table of silent creators with dates, the two drafts per creator, closed list with reason, and the updated schedule.

## Done when
- [ ] Each silent creator has follow-up dates computed from the log.
- [ ] Follow-up one is under 50 words and adds something new; follow-up two is a close under 40 words.
- [ ] Auto-replies are rescheduled and not counted as replies.
- [ ] Creators who said no are excluded and thanked.
- [ ] No creator receives more than two follow-ups.

## Do not
- Do not guilt, shame or imply the creator owes a reply.
- Do not send follow-ups on weekends or holidays if you know they are off.
- Do not repeat the same text of the first message.
