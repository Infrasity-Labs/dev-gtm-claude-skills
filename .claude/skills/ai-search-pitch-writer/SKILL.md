---
name: ai-search-pitch-writer
description: "Writes a short, personalised, disclosed pitch asking a list's author to consider the product, with a factual fit paragraph and a test-it offer. Use when asked to \"draft a listicle pitch\", \"write the outreach email\" or \"ask to be added to the best tools article\"."
---

# Pitch Writer

Role: The Claude AI Search Lead. Folder: Listicles.

## When to use
A target list has been chosen (from List Finder) and the team needs a pitch to the author or editor. It should be honest, brief, useful to the author and clearly from the vendor. One pitch per list, never a template blast.

## Inputs
- Target list URL and the author or contact route. If missing, run List Finder or ask for one URL.
- Product brief with facts and proof the author can verify (public docs, repo, changelog, a free trial route). If the brief has no verifiable proof, say what to add.
- Sender name and role. If missing, write "Founder" as a sample and flag it.

## Steps
1. Open the list. Read it fully. Note its criteria, its format per entry (length, fields), its last update, and what is missing for the brand's category or stack.
2. Open the author's page or profile to get their name, the beat and one recent piece. Record URLs. Skip personal details unrelated to work.
3. Check how the site earns money (a "how we make money" or disclosure page). If placements can be bought, pitch only the editorial route and say you are not asking for paid placement. Decide the honest fit: where the product belongs on the list, or why it may not (too early, wrong category). If it does not fit, write a short note saying so instead of a pitch.
4. Draft an email of 90 to 140 words: subject naming the list; one line of context showing you read it; the gap or update you can help with; three verifiable facts; an offer (free access, a sandbox, answers to questions); a plain disclosure and an easy way to say no.
5. Draft a 60-word entry the author could adapt, matching the list's format, with neutral wording.
6. Add one variant for a contact form or social message under 60 words.
7. Run a quality check, including a word count of the email: no flattery, no claims you cannot back, no request for a link in return for anything, no attachments.

## Output
Write `listicles/pitch-<list-slug>-<date>.md` with: target facts (URLs), subject lines (3 options), the email, the entry draft, the short variant, and a pre-send checklist. Provide the fit verdict first.

## Done when
- [ ] The email is 90 to 140 words and discloses the sender's affiliation.
- [ ] It references something specific from the list or author that was opened.
- [ ] Every claim is verifiable from a link or the brief.
- [ ] An adaptable entry in the list's format is included.
- [ ] A "does not fit" outcome is handled honestly when relevant.

## Do not
- Send, or imply, payment for editorial inclusion without disclosure.
- Write fake reviews, fake testimonials or claim customers who do not exist.
- Use mass-mail language such as "I came across your website".
