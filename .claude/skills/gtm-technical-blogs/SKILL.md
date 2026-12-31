---
name: gtm-technical-blogs
description: "Plans and drafts technical blog posts for a developer product: topic selection from search and community demand, an outline and a full draft that includes working code and honest comparisons. Use when a founder says \"what should we blog about\", \"write a technical post\" or \"we need content that buyers search for\"."
---

# Technical Blogs

Role: The Claude GTM Co-founder. Folder: Content.

## When to use
The blog has few posts and little traffic. The founder wants content that answers real questions engineers search for, shows the product in use without being an ad and can be defended in the comments.

## Inputs
- Product brief and docs. If missing, ask for the docs URL and the three most common questions from users.
- Search or community questions, support threads, existing posts. If missing, run the research steps below.
- Technical review: the founder or an engineer who can check the code. If missing, flag every code block as untested.

## Steps
1. Find topics: search the problem space for the questions buyers ask (autocomplete, people also ask, Stack Overflow, Reddit and Hacker News search, issue trackers of competing tools). Open at least 8 pages and record URLs. If a site blocks you (login wall, HTTP 403), say "not verified" for it and use another source. List 15 topics with the phrase, the intent (learn, compare, fix) and the evidence.
2. Score topics 0 to 2 on: matches an ICP pain, a clear search or community demand, the product is a natural but not forced solution, you can provide something the top results lack (a tested script, a real measurement), and low competition from big sites. Pick the top 3 and one to write now. Re-score after step 3 if the ranking pages already cover your angle, and record the change.
3. Read the top 5 ranking pages for the chosen topic and list what they miss: stale versions, no code, no failure cases. Record URLs.
4. Write the outline: working title and a plain keyword title, a promise sentence, the sections, the code samples to include, and where the product appears (after the reader has the answer, with an honest note on alternatives).
5. Write the draft of 1,200 to 2,000 words: problem with a real example, the solution steps with copy-paste code, failure modes and gotchas, a measured or reasoned comparison with other approaches (open their pages and cite them; never describe competitors from memory), a short section on how the product helps, and a conclusion with a next step.
6. Add a disclosure line stating that the author builds the product, and a reproducibility note listing versions and how the code was run or that it was not run. If a local runtime is available (for example a throwaway database or the language toolchain), run every code block once and report the output.
7. Add the distribution plan: where to post, which communities fit (following their rules), the title variants for each channel, and the internal links.
8. Add the review checklist: code run, claims sourced, numbers checked, links open.

## Output
Write `content/technical-blog-<topic>-<date>.md` with the topic table and sources, the chosen topic rationale, the competing page gap analysis, the outline, the full draft, the disclosure, distribution plan and review checklist.

## Done when
- [ ] The topic table has 15 topics with evidence URLs and a scored top 3.
- [ ] The gap analysis cites at least 5 opened pages.
- [ ] The draft is 1,200 to 2,000 words with code that is either tested or flagged as untested.
- [ ] The draft has an author disclosure and an honest alternatives section.
- [ ] The distribution plan includes title variants and community rules awareness.

## Do not
- Publish untested code as working.
- Fake benchmarks or invent numbers.
- Write a thinly disguised ad.
- Copy structure or text from the ranking pages.
