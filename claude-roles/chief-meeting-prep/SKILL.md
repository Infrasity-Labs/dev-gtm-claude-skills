---
name: chief-meeting-prep
description: "Produces a one-page prep brief for a call: who is attending, history, goals, risks, questions to ask and the outcome to leave with. Use when someone says \"prep me for my 2pm\", \"brief me on this customer call\" or \"what do I need to know before this meeting\"."
---

# Meeting Prep

Role: The Claude Chief of Staff. Folder: Meetings.

## When to use
The user has a meeting soon and wants to walk in ready. They provide the invite, past notes or threads, and any account data. You research public facts for outside people and assemble a brief that is short enough to read in five minutes.

## Inputs
- Meeting invite details: title, time, attendees, purpose (calendar row or pasted). If missing, ask for who and why.
- Past notes, email threads, pipeline or client rows, for example `pipeline.csv` and `clients.csv`. If missing, say "no history provided".
- The user's goal for the meeting. If missing, propose one and mark it proposed.
- Names and companies for public research. Optional; if given, search the web and record every URL opened. If the people or company are test or placeholder names, or no public professional page turns up, do not guess: write "not verified" and say what was searched.

## Steps
1. Write the meeting header: purpose in one sentence and the outcome that would make the call a success.
2. Build an attendee table: name, role, company, what they care about, and the source of each fact (provided file or a URL you opened). Mark anything unverified as "not verified".
3. Summarise history in five lines or fewer: last contact, what was promised by each side, open items, money at stake, sentiment signals.
4. List the three risks: what could go wrong and the signal that it is happening, such as an unanswered security review.
5. Write up to six questions, ordered. Put the question that decides the deal or decision first.
6. Prepare the ask or the decision you need at the end, plus a fallback if the answer is no.
7. List documents or numbers to have open, and a suggested agenda in three to five lines with minutes.
8. Add a thirty-second opener the user can say aloud.

## Output
Write `meetings/meeting-prep-<meeting-slug>-<date>.md` with: header, attendees, history, risks, questions, the ask and fallback, materials, agenda, opener, and a Sources list of URLs.

## Done when
- [ ] The brief states a single success outcome and the ask.
- [ ] Each attendee fact cites a provided file or a URL, or is marked not verified.
- [ ] Risks include a signal for each.
- [ ] Questions are ordered with the decisive one first.
- [ ] The brief fits on about one page (under 450 words excluding sources).

## Do not
- Present remembered or guessed facts about a person as researched.
- Research private data or personal social accounts; use public professional sources only.
- Pad the brief; if there is no history, say so.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
