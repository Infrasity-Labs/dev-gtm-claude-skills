---
name: gtm-category-pick
description: "Compares the possible market categories a developer product could claim and recommends one with evidence from search behavior and competitor language. Use when a founder asks \"what category are we in\", \"are we a tool or a platform\" or \"who do buyers compare us with\"."
---

# Category Pick

Role: The Claude GTM Co-founder. Folder: Positioning.

## When to use
The product sits between established categories, or buyers compare it with the wrong tools. The founder must choose a label that makes buyers understand it, shortlist it and find it when they search.

## Inputs
- Product brief. If missing, ask for what it does and 3 tools buyers mention as alternatives.
- Known competitors and any lost-deal reasons. If missing, name the competitors yourself from research and mark them unverified until a page is opened.
- Optional: 2 or 3 category names the founder is considering.

## Steps
1. List 4 to 6 candidate categories: the incumbent category, a narrower subcategory, an adjacent category, a new-category claim, and any the founder suggested.
2. For each candidate, web search the phrase and open at least 2 pages: one comparison or "best X tools" list and one community or vendor page. Open 5 pages (top results plus analyst or community pages) for the two highest scorers. Record every URL and note who is listed, how the category is defined and how crowded it is. State how many pages were opened per candidate.
3. Check how buyers search: fetch autocomplete for each phrase (for example `https://suggestqueries.google.com/complete/search?client=firefox&q=<phrase>`) and run a community search (Hacker News search, subreddit search, Stack Overflow tags) for how developers name the problem. Note exact wording and open the threads you quote. If autocomplete cannot be fetched, say so and mark the demand score not verified.
4. Score each candidate 0 to 2 (0 no, 1 partly, 2 clearly) on: buyer already knows the term, search or community demand visible, product is honestly a member, you can win the comparison list, budget line exists (a team already buys in this category). Break ties by honest membership, then buyer wording.
5. Write what each choice commits you to: who you are compared with, which features are table stakes, and what the buyer assumes about price.
6. Recommend one category and one "differentiator phrase" that sits beside it, for example category plus a mechanism you can demonstrate. Never write "only" or "first" unless an opened page supports it. List what the choice rules out. State when you would revisit the choice, tied to a measurable signal.
7. Write 3 sentences using the chosen category in a homepage line, a sales opener and a docs title.

## Output
Write `positioning/category-pick-<date>.md` with the candidate table (scores, evidence URLs, commitments), a recommendation with reasoning, the differentiator phrase, three usage sentences, risks and a revisit trigger.

## Done when
- [ ] At least 4 candidates are compared with scores and a URL for each.
- [ ] The recommendation names one category, one differentiator phrase and what it rules out.
- [ ] Buyer wording from a community or search page is quoted briefly with its URL.
- [ ] Commitments (comparison set and table stakes) are listed for the chosen category.
- [ ] Unopened or unverifiable claims are labelled not verified.

## Do not
- Invent market sizes or analyst quotes.
- Claim a new category without evidence that buyers have a name for the pain.
- Choose a label only because it sounds big.
- Describe competitors from memory.
