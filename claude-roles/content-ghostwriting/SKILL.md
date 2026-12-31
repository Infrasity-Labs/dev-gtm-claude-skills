---
name: content-ghostwriting
description: "Drafts a post in a named founder or engineer voice from notes and voice samples, with an authenticity check and a review sheet for approval. Use when asked \"ghostwrite this for the CEO\", \"write in the founder voice\" or \"draft a LinkedIn or blog post for them\"."
---

# Ghostwriting

Role: The Claude Content Engineer. Folder: Founder Voice.

## When to use
A busy leader has ideas and approves rather than writes. The ghostwriter captures their voice from real samples, drafts only what they believe, and sends it for sign-off. The byline owner remains accountable for the content.

## Inputs
- Notes or topic and the claim the person wants to make. If missing, ask for one sentence of the point.
- Voice samples: 3 to 5 past posts, talks or emails by the person. If none, ask once. If fewer than 3 exist, still write the voice sheet but label every rule "provisional, from N samples". If none, label the draft "generic voice, not matched".
- Channel and length. Assume a blog post of 900 words if absent.
- Facts they can stand behind and anything off limits.

## Steps
1. Analyse the samples. Record concrete habits: sentence length, person (I or we), humour, words they use and avoid, how they open and close, how they handle uncertainty. Quote short examples with their source.
2. Write a voice sheet of 8 to 10 rules from that analysis. Do not make up traits not seen.
3. Extract the point and the supporting stories from the notes. Mark which stories are theirs and which you would need to confirm.
4. Draft the post following the voice sheet and the structure: opening scene or claim, the argument, one example, what to do, a clear stance.
5. Use only facts from the notes or sources opened with URLs; put each unconfirmed detail in brackets as a question for the person.
6. Run an authenticity check: would they say this sentence aloud, is there any claim they did not make, any hype word they avoid.
7. Write a one-page review sheet: the claims they must confirm, the risky lines, and alternatives for each.

## Output
Write `founder-voice/ghostwriting-<date>.md` with the voice sheet, the draft, the claims-to-confirm list, risky lines with alternatives, and a note that the byline owner approves before publication.

## Done when
- [ ] The voice sheet cites at least 3 observed habits with example quotes from the samples.
- [ ] The draft contains no fact absent from the notes or an opened source.
- [ ] A claims-to-confirm list names each item the person must verify.
- [ ] The draft states a clear stance in the first 150 words.
- [ ] The note on approval by the byline owner is included.

## Do not
- Do not invent experiences, customers or numbers for the person.
- Do not copy another writer voice.
- Do not publish without the owner approval.
- Do not use generic leadership clichés.
