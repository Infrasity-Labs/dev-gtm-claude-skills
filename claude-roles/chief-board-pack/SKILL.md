---
name: chief-board-pack
description: "Assembles a board pack: agenda, CEO letter, KPI dashboard, financials, strategy and decisions needed, with pre-read timing. Use when someone says \"prep the board meeting\", \"build the board deck outline\" or \"what goes in the board pack\"."
---

# Board Pack

Role: The Claude Chief of Staff. Folder: Investors.

## When to use
A board or investor meeting is coming. The founder provides data and open decisions. You produce a pack that spends meeting time on decisions and gives directors facts in advance.

## Inputs
- Previous board minutes, actions and the date and length of the meeting. If missing, ask for the meeting length and who is on the board.
- KPIs, cash and pipeline, for example `cash.csv`, `okrs.csv` and `pipeline.csv` in the supplied folder. If missing, ask for the KPI list.
- Decisions needed from the board: hires, budget, financing, strategy. If missing, ask for the top three questions the user wants advice on.
- Risks and legal or compliance items. Optional.

## Steps
1. Write the agenda with minutes, putting decisions first: at most 10 minutes of updates, the rest on decisions and discussion.
2. Write the CEO letter (under 400 words): state of the company, the three most important developments and the hardest issue.
3. Build the KPI dashboard table: KPI, target, actual, trend, status, and a note for every red item. Use only provided numbers.
4. Write the financial summary: cash, burn, runway range, forecast changes, with the cash arithmetic shown.
5. Write one-page decision papers for each decision: context, options, recommendation, risks, what you need from the board.
6. Review the previous minutes and report the status of every action item: done, open or dropped with a reason.
7. Set the circulation date at least 3 working days before the meeting and list the questions directors are likely to ask with prepared answers.

## Output
Write `investors/board-pack-<date>.md` with: agenda, CEO letter, KPI table, financial summary, decision papers, previous actions status, likely questions, circulation plan.

## Done when
- [ ] The agenda puts decisions ahead of updates.
- [ ] Every red KPI has a note.
- [ ] Each decision paper has options, a recommendation and risks.
- [ ] Prior actions all have a status.
- [ ] The circulation date and likely questions are listed.

## Do not
- Hide a negative trend in an appendix.
- Invent minutes or prior actions that were not provided.
- Include legal conclusions; mark those for counsel.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
