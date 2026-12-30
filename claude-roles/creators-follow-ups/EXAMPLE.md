# Example run: Follow-ups

A recorded run of `/creators-follow-ups` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Some creators have not replied to our outreach. Write the follow-ups and tell me who to chase and when. Treat today as Monday 2026-12-14.

## The result

# Follow-ups, today = 2026-12-14

SAMPLE RUN on `creator-thread.md`. Based on sample data (fictional): all creators, messages and dates are invented. The log gives dates relative to 2026-12-01; per the test brief, "today" is treated as Monday 2026-12-14. Working days are Monday to Friday; public holidays are not subtracted (none listed by the user), except that 2026-12-25 and 2027-01-01 are noted where they matter. Original first messages were not provided, so the drafts cannot be checked against them; they are written as new, short messages and make no reference to earlier wording. Sender: Maya at Lattice (fictional).

Log hygiene notes (history not rewritten): follow-ups were logged on a Saturday (pipelinepete, 12-05) and on Sundays (12-06 for gophercode and dbweekly_dev), and several were sent earlier than the 4 to 5 working day rule (pipelinepete 3 working days, bytesizedbackend 3, dbweekly_dev 2 and then 4 days later). Avoid weekend sends from now on.

## Silent creators (no human reply)

| Creator | Channel | First sent | Working days since first send (to 12-14) | Follow-ups already sent | Follow-up 1 due | Follow-up 2 due | Status |
|---|---|---|---|---|---|---|---|
| @shipwithsana | form | 2026-12-01 | 9 | 0 | Standard window 12-07 to 12-08 is overdue. Slow-form extra week gives 12-14 to 12-15. Send 2026-12-14 (today). | 7 to 10 working days after 12-14 = 12-23 to 12-28. Send 2026-12-23 (before the 12-25 holiday). | Follow-up 1 due today |
| @bytesizedbackend | email | 2026-12-03 | 7 | 1 (12-08, hit an auto-reply) | Already counted: the 12-08 follow-up went into an auto-reply and still counts toward the cap of two. | Next message 2026-12-16 (day after the manager returns on 12-15). It is follow-up 2, the final close. | Follow-up 2 due 2026-12-16 |

Auto-reply handling: @bytesizedbackend's 12-08 "Auto-reply from manager, out of office until 12-15" is not a reply and is not counted as interest. Rescheduled to 12-16. Judgement call for the user: because the manager probably never read the 12-08 nudge, a graceful close as the first message actually read is a little abrupt. I kept it as the close because the skill caps follow-ups at two, but the draft restates the ask in full so it works as a first read.

## Excluded: replied (not silent)

| Creator | Reply | Where it goes |
|---|---|---|
| @pipelinepete | 12-06 "Interested, send rates" | Reply tracker. We owe an answer, not a nudge. |
| @dbweekly_dev | 12-11 "Slots open in January, 900 USD per slot", copy asked by 12-20 | Reply tracker. They already got two follow-ups (12-06, 12-10) and have now answered, so no more follow-ups. |
| @gophercode | 12-07 "Not sponsoring CLI tools this quarter" | Closed, see below. |

## Drafts

### @shipwithsana (form), follow-up 1, send 2026-12-14 (39 words)
> Hi, Maya from Lattice, about our paid sponsorship enquiry sent 1 December. In case the form did not go through: would a short call or just your rate card be easier? Either is fine, whichever takes you less time.

### @shipwithsana (form), follow-up 2, send 2026-12-23 (38 words)
> Hi, I know December is busy. One last line: we would still love to send details or ask your rate for a sponsored slot. I will not message again unless you reply. Thanks either way, Maya at Lattice.

### @bytesizedbackend (email), follow-up 2 (final close), send 2026-12-16 (35 words)
> Hi, hope the break was restful. Lattice, an open source Go migration tool, would like to sponsor a slot. Could you send a rate card? I will not message again unless you reply. Thanks, Maya.

(The 12-08 message was follow-up 1. No third message will be written.)

## Closed list

| Creator | Reason | Action |
|---|---|---|
| @gophercode | Soft no, 12-07: "Not sponsoring CLI tools this quarter". Log note says "revisit in spring"; it is not clear the creator said that, so the thank-you does not promise a spring message. | Send thank-you on 2026-12-14 unless one was already sent (the log does not say). Revisit privately around 2027-03-22 (chosen by me, the first Monday after the spring equinox; user may change). |

Thank-you draft (33 words):
> Hi, thanks for the clear answer on 7 December. Understood that sponsoring CLI tools is off the table this quarter. We will not follow up. Good luck with the content, Maya at Lattice.

## Updated schedule

| Creator | Status | Next date | Action |
|---|---|---|---|
| @shipwithsana | follow-up 1 due | 2026-12-14 | Send follow-up 1 through the form |
| @shipwithsana | follow-up 2 due | 2026-12-23 | Send close, then mark closed on 2026-12-30 if silent |
| @bytesizedbackend | follow-up 2 due | 2026-12-16 | Send close after manager returns, mark closed on 2026-12-23 if silent |
| @gophercode | closed (soft no) | 2026-12-14 | Thank-you; private revisit 2027-03-22 |
| @pipelinepete | excluded, replied | n/a | See reply tracker |
| @dbweekly_dev | excluded, replied | n/a | See reply tracker (their 12-20 copy request falls on a Sunday) |

Cap check: no creator receives more than two follow-ups. @shipwithsana gets 2, @bytesizedbackend 2 in total, @dbweekly_dev already had 2 and gets no more, @pipelinepete had 1 and replied, @gophercode had 1 and is closed.
