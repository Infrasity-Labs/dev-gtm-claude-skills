---
name: chief-qbr-prep
description: "Prepares a quarterly business review pack for a client: scorecard against goals, wins with evidence, issues, roadmap relevant to them, and the asks. Use when someone says \"prep the QBR\", \"quarterly review for this customer\" or \"build the QBR deck outline\"."
---

# QBR Prep

Role: The Claude Chief of Staff. Folder: Clients.

## When to use
Once a quarter the founder meets a key client's leaders. The user provides the quarter's data and client goals. You prepare a deck outline and a talk track that build trust and set up expansion honestly.

## Inputs
- Client goals, contract and stakeholders. If missing, ask who attends and what they care about.
- Three months of metrics, readouts and support history, for example `clients.csv` and past monthly readouts. If missing, ask; do not invent a trend.
- Product roadmap items relevant to the client, for example the 1.0 shadow run. If missing, leave the roadmap slide out.
- The user's commercial aim: renew, expand, or repair. If missing, ask.

## Steps
1. Set the QBR goal in one sentence and the decision you want from the client by the end.
2. Build the scorecard: each client goal, baseline, now, change, status, using only provided data.
3. Select up to three wins with evidence and the effect in the client's terms. Select up to two issues with cause and fix; the issues go on a slide, not in the notes.
4. Pull usage and support facts: tickets, response times, incidents, with trend. Name any weak result honestly.
5. Prepare the roadmap section: only items that map to a stated client need, each labelled committed, planned or exploring, as the user confirms.
6. Draft the asks: two things the client could do to get more value, and one commercial proposal consistent with the aim.
7. Write a slide-by-slide outline (8 to 10 slides) with a title, key message and the numbers on each, plus a talk track and the five hardest questions the client may ask, with draft answers.

## Output
Write `clients/qbr-prep-<client-slug>-<quarter>.md` with: goal and desired decision, scorecard, wins, issues, usage and support, roadmap, asks, slide outline, talk track, hard questions.

## Done when
- [ ] The scorecard shows baseline, now and change for each client goal from provided data.
- [ ] Issues appear in the outline with cause and fix.
- [ ] Roadmap items are labelled by commitment level.
- [ ] The outline has 8 to 10 slides with key messages.
- [ ] Five hard questions have draft answers.

## Do not
- Promise roadmap dates the user did not confirm.
- Bury bad news in the speaker notes.
- Invent client quotes or satisfaction scores.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
