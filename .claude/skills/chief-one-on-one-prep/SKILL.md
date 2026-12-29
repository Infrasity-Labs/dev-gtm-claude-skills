---
name: chief-one-on-one-prep
description: "Prepares a founder for a one-on-one with a direct report: recent progress, open threads, topics to raise, questions to ask and a feedback note. Use when someone says \"prep my one-on-one with Dana\", \"what should I ask in my 1:1\" or \"get me ready for a check-in\"."
---

# One-on-One Prep

Role: The Claude Chief of Staff. Folder: Team Rhythm.

## When to use
The user meets a report weekly or fortnightly and wants every session to be useful. They provide notes from recent weeks, standup updates and goals. You produce a prep sheet and a short record template.

## Inputs
- Previous one-on-one notes and the person's role and goals. If missing, ask for the last two sessions or say it is a first meeting.
- Recent standup messages or work output. If missing, rely on notes only.
- Anything the user wants to raise: feedback, change, decision. If missing, ask once.
- Person's own agenda items, if they sent any. Optional.

## Steps
1. Summarise the person's last two weeks in five lines from the evidence provided, separating shipped, in progress and stuck.
2. List open threads from the last session: commitments by either side, with dates, and whether each is done based on the evidence.
3. Identify one thing to recognise, naming the specific work and its effect. If the evidence does not support it, leave it out.
4. Draft feedback using situation, behaviour and impact. Use only observed facts from the inputs; mark opinions as the user's view.
5. Write five questions on three themes: blockers and help needed, growth and workload, and how the person is feeling about the team. Skip any that the notes already answered.
6. Check the balance: the person should speak for most of the time. Put their topics first in the agenda and the founder's topics second.
7. Create a record template with decisions, actions with owners and dates, and a private-notes section the user should store carefully.

## Output
Write `team-rhythm/one-on-one-prep-<person>-<date>.md` with: snapshot, open threads, recognition, feedback draft, questions, agenda in order, record template.

## Done when
- [ ] Open threads from the last session are listed with done or open status and evidence.
- [ ] Feedback uses situation, behaviour and impact and rests on provided evidence.
- [ ] Questions skip topics already answered in notes.
- [ ] The agenda puts the report's topics first.
- [ ] A record template with actions and dates is included.

## Do not
- Invent performance concerns or personal circumstances.
- Include health, family or other sensitive data unless the user provided it for this purpose.
- Prescribe a decision about pay or promotion.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
