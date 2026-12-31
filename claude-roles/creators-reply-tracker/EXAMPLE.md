# Example run: Reply Tracker

A recorded run of `/creators-reply-tracker` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Build the creator reply tracker from our outreach log and tell me where we stand with each creator. Treat today as Monday 2026-12-14.

## The result

# Reply tracker, 2026-12-14

Based on sample data (fictional): `creator-thread.md`. All creators and replies are invented. Today is Monday 2026-12-14 (stated for this sample run). Owner is not in the log, so every row uses "user". Working days are Monday to Friday.

## Tracker (stable column order)

| creator | platform | route | first sent | last touch | stage | reply summary | rate quoted | next action | next action date | owner | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| @pipelinepete | email | email | 2026-12-01 | 2026-12-06 (their reply; our follow-up was 12-05) | Replied interested | Asking for rates, ambiguous: "Interested, send rates" | none | Clarify: ask whether he wants our offer and budget or will send his own rate card, and attach the brief | 2026-12-14 (overdue since 12-07) | user | Log note "Rate card requested" does not say whose rate card. Stage is Replied interested, not Rates received, because no price was quoted. |
| @shipwithsana | form | form | 2026-12-01 | 2026-12-01 | Contacted | No reply. Form gave no confirmation, so receipt is unconfirmed | none | Send follow-up 1 through the form (see follow-ups output) | 2026-12-14 | user | 9 working days of silence |
| @gophercode | X DM | X DM | 2026-12-02 | 2026-12-07 (their reply; our follow-up was 12-06) | Parked | Soft no: "Not sponsoring CLI tools this quarter" | none | Send thank-you now; then revisit | 2026-12-14 thank-you, 2027-03-22 revisit | user | Reason given: no CLI tool sponsorships this quarter. Log says "revisit in spring"; revisit date 2027-03-22 is my pick |
| @dbweekly_dev | email | email | 2026-12-02 | 2026-12-11 (their reply) | Rates received | Sent rates: "Slots open in January, 900 USD per slot" | 900 USD per slot | Decide whether to book a January slot (user decision), then send copy | 2026-12-16 decision, 2026-12-18 copy sent | user | They asked for copy by 12-20, which is a Sunday, so send by Friday 12-18. Check the January slot dates against the Lattice 1.0 launch before agreeing |
| @bytesizedbackend | email | email | 2026-12-03 | 2026-12-08 (auto-reply) | Contacted | Auto-reply, not a reply: "Out of office until 12-15" (from their manager) | none | Send follow-up 2, the final close, after the manager returns | 2026-12-16 | user | Not counted as interest. Follow-up 1 on 12-08 went into this auto-reply |

## Reply classification (quoted)

| creator | class | quoted phrase |
|---|---|---|
| @pipelinepete | interested + asking for rates (ambiguous, so clarify) | "Interested, send rates" |
| @gophercode | soft no | "Not sponsoring CLI tools this quarter" |
| @dbweekly_dev | sent rates | "Slots open in January, 900 USD per slot" |
| @bytesizedbackend | auto-reply | "Auto-reply from manager", out of office until 12-15 |
| @shipwithsana | no reply | (none) |

## Metrics

- Contacted: 5 (all five creators in the log have a first send)
- Human replies (auto-replies excluded): 3 (@pipelinepete, @gophercode, @dbweekly_dev)
- Auto-replies: 1 (@bytesizedbackend), excluded
- Reply rate = replies excluding auto-replies / creators contacted = 3 / 5 = 60%. (Counting the auto-reply would give 4 / 5 = 80%, which is wrong.)
- Rates received: 1 (@dbweekly_dev, 900 USD per slot)
- Agreed: 0
- Parked: 1 (@gophercode). Declined (hard no): 0.

## Due in the next seven days (2026-12-14 to 2026-12-21)

- 12-14 (today): @shipwithsana follow-up 1; @gophercode thank-you; @pipelinepete clarification (also overdue).
- 12-16: @dbweekly_dev decision on the 900 USD January slot; @bytesizedbackend follow-up 2.
- 12-18: @dbweekly_dev copy sent (their deadline is Sunday 12-20).

## Overdue

- @pipelinepete: replied 12-06 (a Sunday), no answer logged. Due 12-07, 5 working days late.
- @gophercode: thank-you not logged since the 12-07 reply, 5 working days late.
- @shipwithsana: by the standard 4 to 5 working day window the first follow-up was due 12-07 to 12-08; the slow-form extra week makes it due today.

## Weekly summary

- Moved stage: @pipelinepete to Replied interested (12-06), @dbweekly_dev to Rates received (12-11), @gophercode to Parked (12-07).
- Stuck: @shipwithsana (form, no confirmation, no reply) and @bytesizedbackend (out of office until 12-15).
- Decision needed from you: approve or decline booking one @dbweekly_dev slot at 900 USD in January. Their copy deadline is 12-20, and the Lattice budget is not stated in the sample files.
