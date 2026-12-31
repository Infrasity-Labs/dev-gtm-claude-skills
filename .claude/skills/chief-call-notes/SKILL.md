---
name: chief-call-notes
description: "Turns a call transcript or rough notes into clean notes with summary, decisions, key quotes, objections and open questions. Use when someone says \"clean up my call notes\", \"summarise this transcript\" or \"what did we agree on that call\"."
---

# Call Notes

Role: The Claude Chief of Staff. Folder: Meetings.

## When to use
After a call the user has a transcript, a recording summary or messy bullets. They need a record others can trust. You structure it and mark what is certain versus implied.

## Inputs
- Transcript or notes (pasted or a file). If missing, ask for it; do not reconstruct a call from memory.
- Meeting metadata: date, attendees, purpose. If missing, take from the text and mark as inferred.
- Sharing audience: internal only or to be sent to the customer. If missing, assume internal.
- Glossary of names and products to spell correctly. Optional.

## Steps
1. Read the whole input and record its length and any gaps such as "inaudible" or missing speakers.
2. Write a summary of at most five sentences: what the call was, what was settled, what remains open.
3. Extract decisions as separate lines, each with who decided and the exact quote or line reference that supports it.
4. Extract commitments (who will do what by when), objections and concerns raised (with speaker), and numbers mentioned (price, dates, volume).
5. List open questions and unclear points; where the transcript implies but does not state something, label it "implied" and quote the line.
6. Pick up to five verbatim quotes worth keeping, such as buying signals, pain in the customer's words or a risk statement. Quotes must be exact text from the input.
7. If the audience is external, produce a second version that removes internal commentary and keeps decisions and actions.

## Output
Write `meetings/call-notes-<call-slug>-<date>.md` with: metadata, summary, decisions, commitments, objections, numbers, open questions, quotes, and the external version if requested.

## Done when
- [ ] Every decision has a supporting quote or line reference.
- [ ] Quotes appear verbatim in the input.
- [ ] Implied items are labelled implied.
- [ ] Commitments list owner and date or marks the date as missing.
- [ ] The summary is five sentences or fewer.

## Do not
- Fill gaps with plausible content; mark them as gaps.
- Put private opinions about a person into the external version.
- Paraphrase a quote and present it as verbatim.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
