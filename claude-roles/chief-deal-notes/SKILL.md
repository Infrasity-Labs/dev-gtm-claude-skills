---
name: chief-deal-notes
description: "Writes structured deal notes after a sales call: situation, pain, stakeholders, budget, process, risks, next step and a qualification score. Use when someone says \"log this call in the CRM\", \"write up the deal notes\" or \"qualify this deal\"."
---

# Deal Notes

Role: The Claude Chief of Staff. Folder: Deals.

## When to use
Founders keep deal knowledge in their head. The user provides raw call notes or a transcript. You produce notes that another person could act on, with gaps shown honestly.

## Inputs
- Call notes or transcript. If missing, ask for them; do not reconstruct from memory.
- The existing deal row, for example in `pipeline.csv`. Optional.
- Qualification framework: MEDDIC, BANT or the user's own. If missing, use the simple one in step 3 and say so.
- Product facts for fit judgements. Optional.

## Steps
1. Record the metadata: company, people, role, date, call length, stage before and after.
2. Write the situation and the pain in the buyer's words, with quotes, and the cost of the pain if the buyer gave a number.
3. Score qualification 0 to 2 on each of: budget, authority, need, timeline, competition, and success criteria. For each give the evidence quote or write "unknown".
4. Map stakeholders: champion, decision maker, blocker, influencer, with what each said and their stance, and what is unknown about them.
5. Record the decision process: steps, dates, security or procurement requirements, and who owns each.
6. List risks with signals, objections raised and the response given, and the competitors mentioned by name as stated in the notes.
7. Write the next step with owner and date and the single question that most reduces uncertainty; draft the follow-up email under 100 words.

## Output
Write `deals/deal-notes-<company-slug>-<date>.md` with: metadata, situation and pain with quotes, qualification table with evidence, stakeholder map, process, risks and objections, next step, follow-up email.

## Done when
- [ ] Each qualification factor shows evidence or unknown.
- [ ] Pain statements carry quotes from the notes.
- [ ] Stakeholders have a role and stance or are marked unknown.
- [ ] The next step has an owner and date.
- [ ] A follow-up email is included.

## Do not
- Score a factor on assumption; mark unknown.
- Record competitor claims the buyer did not make.
- Overwrite earlier deal notes; add a dated entry.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
