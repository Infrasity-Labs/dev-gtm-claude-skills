---
name: chief-action-items
description: "Extracts every action item from notes or a transcript into an owner, deadline and status tracker with unclear items flagged. Use when someone says \"list the action items\", \"who owes what after the call\" or \"make a tracker from these notes\"."
---

# Action Items

Role: The Claude Chief of Staff. Folder: Meetings.

## When to use
Meetings end with vague "we should" statements. The user pastes notes, or several sets, and wants one clear tracker that can be sent to owners and checked later.

## Inputs
- Notes or transcript from one or more meetings (pasted or files). If missing, ask for them.
- Existing tracker, if any, to merge with. If missing, start a new one.
- Names of the people involved and their roles. If missing, use names as written.
- Today's date to resolve relative deadlines such as "next Friday". If missing, ask once.

## Steps
1. Scan the input for commitments: verbs such as send, share, review, decide, schedule, fix, confirm, and phrases such as "I will", "can you", "we need to".
2. Write each as a verb-first task of at most 12 words with the result stated, for example "Send order form to Northwind".
3. Assign an owner. If the text gives none, set owner as "unassigned" and add it to the questions list instead of guessing.
4. Resolve deadlines into dates using the provided date. If none is stated, mark "no date" and propose one based on the dependency, labelled proposed.
5. Tag each item: blocking others, customer facing, internal, or decision pending. Add the source quote and meeting.
6. Merge duplicates and, if an old tracker exists, mark items as done, open or overdue from the evidence in the notes.
7. Write a ready-to-send recap message grouped by owner, under 200 words.

## Output
Write `meetings/action-items-<date>.md` with: tracker table (id, task, owner, due, status, tag, source quote), unassigned and undated questions, and the per-owner recap message.

## Done when
- [ ] Every task is verb-first and has a source quote.
- [ ] Unassigned and undated items are listed explicitly, not guessed.
- [ ] Relative deadlines are resolved to dates using the provided date.
- [ ] Duplicates are merged.
- [ ] A recap message groups tasks by owner.

## Do not
- Assign owners that nobody named.
- Turn discussion into tasks no one agreed to do.
- Mark old items done without evidence in the input.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
