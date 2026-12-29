---
name: ai-search-rival-mentions
description: "Tracks how often and how favourably each rival is named in AI answers, with the exact wording used about them. Use when asked to \"watch our competitors in AI answers\", \"how is Atlas described\" or \"rival mention report\"."
---

# Rival Mentions

Role: The Claude AI Search Lead. Folder: Competitor Watch.

## When to use
Share of Voice shows counts, but the team also needs the story: what models say about each rival, in what context, and with what caveats. It uses the same observation log and adds qualitative coding.

## Inputs
- Observation log (Mention Tracker output or a pasted log). It gives counts: which brands each engine named, in what order.
- Answer sentences: full text, or excerpts. If there are no sentences at all, say the qualitative coding is limited to position in the list, and ask the user for the answer text in one question.
- Rival list from the brief. Add any rival that appears in answers.
- The brand's own facts (brief).

## Steps
1. For each rival, list every answer that names it, with engine, prompt id and the sentence in which it appears (quote under 25 words). If a rival is only named in the log with no sentence, record "named, no sentence captured".
2. Code the context of each mention: recommended first, listed among options, recommended for a specific case, compared unfavourably, warned against.
3. Code the attributes attached: strengths and weaknesses attributed to each rival (for example "good for Java teams"). Tally the top three attributes per rival. If a rival has fewer than three, list what exists.
4. Count by rival: answers with mention, first-named count (first brand listed in the log line), share of mentions by engine. Report the base (number of answers).
5. Verify two attributed claims per rival against the rival's own official docs, which you open and record with URL. Mark each Supported, Outdated, or Not verified. If a rival has fewer than two attributed claims, check the claims implied by its prompt context and label them "implied". Never describe a rival from memory.
6. Compare with the brand: where does the brand appear, and what attributes are attached to it? Note missing attributes it should own, if true.
7. Summarise three positioning openings, each tied to evidence: a prompt where no rival is named for something the brand does well, or where the brand is named but with a thin attribute.

## Output
Write `competitor-watch/rival-mentions-<date>.md` with a table per rival (`Mention count`, `First-named`, `Typical context`, `Top attributes`), a quote log, the verification table with URLs, a brand comparison and the three openings.

## Done when
- [ ] Each rival has counts and a context coding based on quoted sentences.
- [ ] At least two attributed claims per rival are checked against opened pages, or marked not verified.
- [ ] The brand's attributes are compared with rivals'.
- [ ] Three positioning openings are listed, each tied to evidence.

## Do not
- Quote more than 25 words from an answer.
- Describe rivals from memory.
- Declare a rival "winning" from fewer than 5 answers.
