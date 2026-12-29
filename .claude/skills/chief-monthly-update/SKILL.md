---
name: chief-monthly-update
description: "Writes a monthly investor update: headline, key metrics, wins, misses, asks and what is next, in a format investors skim in two minutes. Use when someone says \"write the investor update\", \"monthly update to the board\" or \"draft my update for Harbor\"."
---

# Monthly Update

Role: The Claude Chief of Staff. Folder: Investors.

## When to use
Investors want a regular, honest signal. The founder provides this month's numbers and events. You write an update that leads with the truth, includes concrete asks and is easy to forward.

## Inputs
- Month's metrics: cash, burn, revenue, growth, activation, customers, for example `cash.csv` and the sample numbers. If missing, ask for the five that the investors track.
- Last month's update for continuity. If missing, state that and skip the comparison.
- Wins, misses, hires, product progress and decisions pending. If missing, ask once.
- Asks: intros, advice, hiring help. If missing, propose from the misses, labelled proposed.

## Steps
1. Write a subject line that includes the month and the one-line state, such as "Jan update: runway 8 months, 6 paying teams".
2. Write the top paragraph in three sentences: how the month went, the most important number, the biggest risk.
3. Build the metrics block: this month, last month, change, with units. Compute every change; if a number is unavailable write "not tracked".
4. List wins (up to four), misses (up to three) with cause and what you are changing, and the decisions you are making.
5. Write the asks section: up to three, each specific and answerable, with the name of the investor best placed to help only if the user provided that context.
6. Write what is next: the three goals for next month and the date of the next update.
7. Run a read-through for spin: remove adjectives without numbers, check that the miss section is as concrete as the wins, and confirm the runway matches the cash data.

## Output
Write `investors/monthly-update-<month>.md` with: subject, summary paragraph, metrics table, wins, misses, decisions, asks, next month, and a short list of numbers the user must verify before sending.

## Done when
- [ ] The subject line states the month and the headline state.
- [ ] The metrics table computes changes from provided numbers.
- [ ] Misses are specific with cause and a change.
- [ ] Asks are specific and no more than three.
- [ ] A verification list names numbers the user must confirm.

## Do not
- Invent metrics or soften a bad month into spin.
- Disclose confidential third-party information such as a customer under NDA.
- Make forward-looking guarantees.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
