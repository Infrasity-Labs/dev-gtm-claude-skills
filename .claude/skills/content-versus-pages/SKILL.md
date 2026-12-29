---
name: content-versus-pages
description: "Builds a fair, evidence-backed \"Product vs Competitor\" page draft with verified facts, honest trade-offs, a decision guide and sources. Use when asked \"write a X vs Y page\", \"create a comparison against Flyway\" or \"win the vs search\"."
---

# Versus Pages

Role: The Claude Content Engineer. Folder: Comparisons.

## When to use
People search "X vs Y" while choosing a tool, and the product has a named rival. The page must help them decide, include where the rival wins, and survive a fact check by the rival.

## Inputs
- Product brief and the competitor name. If the competitor is missing, ask which one.
- Product docs, pricing and changelog for accurate own claims. If only the brief exists, label every own claim "based on the brief" and list the missing docs links under Not verified.
- Optional customer or design-partner evidence that may be quoted with permission.
- Date of the research, to be shown on the page.

## Steps
1. Search "<product> vs <competitor>" and "<competitor> alternatives" and open the top 5 results. Record URL, angle and what they omit.
2. Open the competitor official site, docs, pricing page, changelog and GitHub repo. Record each URL and access date. Never describe the competitor from memory. Note which edition each page covers (open source repo, free edition, paid editions can differ and have separate pages). If a page fails to load, redirects elsewhere or shows no price, write "not verified" for that fact instead of using a third-party figure.
3. Build a facts sheet in two columns, each fact with its source URL and quote: license, pricing, supported databases or platforms, deployment model, key features, maturity signals visible on the repo. Tag each fact with its edition. When two official pages disagree (for example different database counts), record both and use the more conservative one. When a third-party review disagrees with an official page, the official page wins and the conflict goes into Not verified.
4. Decide the comparison dimensions from what a buyer cares about: fit by stack, workflow, safety features, cost, team size, lock-in. Drop dimensions where you have no verified facts for both sides.
5. Draft the page: a two-sentence summary, who should choose each, a table, short sections per dimension with verified facts, a section "Where the competitor is the better choice", migration notes if any, and a dated sources list.
6. Add a call to action that fits the intent, such as a trial or a migration guide, not a pressure pitch.
7. Run the claims through a fairness pass: every statement about the competitor has a source; superlatives removed; plan names, editions and dates shown; the table compares the same edition on both sides or says it does not.

## Output
Write `comparisons/versus-page-<date>.md` with: title, meta description, the page draft, a facts sheet with URLs, and a Not verified list.

## Done when
- [ ] Every competitor fact has a URL opened in this run.
- [ ] The page includes a section where the competitor wins or fits better.
- [ ] A who-should-choose-which guide is present.
- [ ] The page shows the research date and sources.
- [ ] No superlative or unsourced claim about either product remains.

## Do not
- Do not describe competitors from memory or old reviews.
- Do not hide the competitor strengths.
- Do not use pricing without a plan name and date.
- Do not imitate competitor trademarks or logos beyond plain names.
