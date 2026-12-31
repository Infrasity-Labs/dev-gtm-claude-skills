---
name: content-alternatives-pages
description: "Creates an \"Alternatives to X\" page that lists several real options fairly, including the product, with selection criteria and sourced facts. Use when asked \"write an alternatives page\", \"best alternatives to Flyway\" or \"capture alternative-to searches\"."
---

# Alternatives Pages

Role: The Claude Content Engineer. Folder: Comparisons.

## When to use
Searchers who are unhappy with or evaluating a tool look for alternatives. The page earns trust only when it is a real survey with criteria, not a disguised ad.

## Inputs
- The incumbent tool name (for example Flyway) and the product brief.
- Candidate alternatives. If missing, derive 5 to 7 from search results and the competitor list.
- Audience segment and reasons to leave the incumbent, gathered from public threads.

## Steps
1. Search "<incumbent> alternatives" and open the top 6 pages. Record URL, which tools they list and in what order, and the criteria they use.
2. Mine reasons people switch: open forum, GitHub issue or Hacker News threads about the incumbent. Quote verbatim, with URL, user and date, from at least 3 different threads. Do not log in. A quote about a past vendor change is the user's claim: label it so and check the current state on the official page. Old threads are fine if dated; say they are old.
3. Define 5 to 6 criteria tied to those reasons, for example license, supported databases, rollback safety, CI fit, hosting, price.
4. For each tool open its official site and docs and record the facts and URLs. Include the product as one option, placed by merit and labelled as ours. If the order is not a stated ranking (for example alphabetical), say so. Check maintenance from a repo or release page you opened; if you only have a third-party index, label it as such. State the edition each fact belongs to.
5. Write each entry in one shape: one-sentence positioning, best for, trade-offs, price and license with date, a safety or rollback line, and a link to an official page you actually opened. Keep entries the same length. If a license or price cannot be read, write "not verified".
6. Add an intro on why people switch, a quick-pick table, and a closing guide: if you need X choose Y. Include "stay with the incumbent if" conditions.
7. Add the disclosure: published by the maker of the product, and the date researched.

## Output
Write `comparisons/alternatives-page-<date>.md` with the page draft, criteria list, facts sheet with URLs and a Not verified list.

## Done when
- [ ] At least 5 real alternatives besides the product are covered with verified facts and URLs.
- [ ] Reasons to switch are supported by at least 3 quoted public threads with URLs.
- [ ] The product is included, labelled as ours, with a disclosure line.
- [ ] A "stay with the incumbent if" section exists.
- [ ] Entries share one structure and each states trade-offs.

## Do not
- Do not rank the product first without a stated criterion that justifies it.
- Do not pad with dead or unmaintained tools unless labelled so after checking the repo.
- Do not quote a thread without its URL.
- Do not claim switching costs you did not verify.
