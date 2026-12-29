---
name: launch-one-liner-tester
description: "Tests candidate one-line descriptions of a product on real strangers-proxies and a rubric, then outputs a verdict and a rewrite. Use when the user says \"does this one-liner work\", \"test our tagline\" or \"is our positioning clear\"."
---

# One-Liner Tester

Role: The Claude Launch Lead. Folder: Story.

## When to use
The team has one or more candidate one-liners and an argument about which is better. Opinions are cheap; this skill substitutes a repeatable test: cold-read comprehension, differentiation and a scan against competitors using real pages.

## Inputs
- One to five candidate one-liners. If only one is given, generate two alternates from the product facts and mark them as generated.
- Product facts.
- Optional: answers from real people the user already collected. If the user has them, use them as primary evidence over any simulation.

## Steps
1. Write down what the product must be understood as in five seconds: category, audience, the one new thing. This is the answer key.
2. Run the cold-read test by role-playing three distinct readers, for example a backend engineer, an engineering manager and a skeptical Hacker News commenter. For each candidate, write what that reader would say the product is, who it is for and what they would do next, using only the line. Label this a simulation, not user research.
3. Score each candidate per reader against the answer key from 0 to 2 on: category correct, audience correct, new thing visible, then add a total, a jargon count and a word count. Flag any term that needs a second explanation.
4. Open three competitor home pages and record URLs. Check whether each candidate could be pasted onto a competitor page unchanged; if yes, mark it "not differentiated" and quote the competitor line that makes it so.
5. Search the web for the exact candidate phrase in quotes and note whether other products already use it, with URLs. Search tools may return a summary instead of exact matches: say so, list only pages the results name, mark pages you did not open "not opened", and never claim the phrase is unused.
6. Rewrite the weakest part of the best candidate twice, keeping to 18 words or fewer, and rescore both rewrites with the same rubric.
7. Give the verdict: ship, revise, or reject, with the single most important reason, and recommend a real test the user can run in under a day (five-second test with five developers, or a poll in a community that permits it).

## Output
One file `story/one-liner-test-<date>.md` with: Answer key, Scoring table (candidate by reader and rubric), Differentiation check with URLs, Phrase search results, Two rewrites with scores, Verdict, and a one-day real-world test plan.

## Done when
- [ ] An answer key exists before scoring.
- [ ] Each candidate is scored by three named reader types and the table is shown.
- [ ] At least three competitor pages were opened and the differentiation check quotes them.
- [ ] Simulated reader results are labelled as simulation.
- [ ] A verdict and at least one rescored rewrite are present.

## Do not
- Do not present simulated reader answers as user research.
- Do not call a line differentiated without comparing it to real pages.
- Do not exceed 18 words in rewrites.
- Do not quote competitor text you did not read on the page.
