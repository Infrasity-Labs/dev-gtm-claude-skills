---
name: devrel-faq-drafts
description: "Drafts a community FAQ from real repeated questions: question, short answer, details, source link and owner. Use when asked to \"write an FAQ\", \"stop answering the same questions\" or \"pinned help post\"."
---

# FAQ Drafts

Role: The Claude Head of DevRel. Folder: Community.

## When to use
The same questions appear weekly in Discord, GitHub or support. The team wants a living FAQ that moderators and docs can point to, with answers verified against the docs.

## Inputs
- Question sources (and feedback-items.md). If missing, ask for a channel export or the last 30 questions.
- Docs URL for verification. If the docs do not answer a question, say so rather than inventing.
- Tone and where the FAQ will live (docs page, pinned post, bot).

## Steps
1. Extract every question from the sources with its source reference. Remove duplicates by meaning, and count how many separate people asked each.
2. Rank by number of distinct askers and by cost (blocks a first run higher than a nice-to-know). Keep every question asked by 2 or more distinct people, up to the top 12 to 15; if fewer qualify, publish fewer. List single-asker questions separately as "not included yet".
3. For each question, open the docs and find the verified answer. Record the URL. If the docs conflict, are silent, or cannot be opened, mark the entry "needs docs answer", assign the question to a named engineer role, and write only a provisional answer clearly labelled as taken from a community reply or issue, never as official. The product brief may be cited as the source for plain product facts such as licence or supported databases.
4. Write each answer: one-sentence direct answer, 2 to 4 sentences of detail or the command, a link to the docs page and the last verified date.
5. Group the entries (install and config, migrations and rollback, shadow run, integrations, editions and pricing) and order by the newcomer journey.
6. Write a short "how to ask a good question" block (version, OS, command, error text, what you tried) and a pointer to the issue tracker for bugs.
7. Add the maintenance rule: review monthly, add a question once 2 distinct people have asked it, and feed the docs gaps found into the docs partnership list.

## Output
One file `community/faq-drafts-<date>.md` with: Question frequency table (source, askers), FAQ entries grouped, "Needs docs answer" list, How-to-ask block, Maintenance rule.

## Done when
- [ ] Each FAQ entry traces back to at least one source question.
- [ ] Entries include a direct answer, a docs URL and a last-verified date, or are flagged needs docs answer.
- [ ] Questions are ranked by frequency and impact.
- [ ] A how-to-ask block is included.
- [ ] Gaps found are listed for the docs team.

## Do not
- Do not answer from memory when the docs are silent; flag the gap.
- Do not name or quote private messages beyond the public handle and the question.
- Do not make an FAQ entry for a question only one person asked.
- Do not leave answers undated: give the last verified date, or the draft date marked "not verified".
