---
name: github-awesome-lists
description: "Finds relevant awesome lists, checks their contribution rules and drafts honest pull request submissions. Use for \"get us on awesome lists\", \"submit our repo to awesome-X\" or \"list inclusion plan\"."
---

# Awesome Lists

Role: The Claude GitHub Marketer. Folder: Discovery.

## When to use
Curated awesome lists drive steady, qualified traffic and backlinks. Maintainers accept only fitting, active, well-documented projects, so each submission must follow the list rules and disclose affiliation.

## Inputs
- Repo URL, one-line description and category.
- Whether the repo meets typical list criteria (age, stars, docs, licence, tagged releases, tests or coverage). Check; do not assume. If a fact cannot be checked (for example the repo is private), write "not verified" and treat any rule that depends on it as failing until the user confirms it.
- Submitter GitHub handle and affiliation to the project.

## Steps
1. Search GitHub for `awesome <category>`, `awesome <language>` and `awesome <ecosystem>`; also open the awesome project index. Record URLs and star counts seen.
2. Filter to lists with a commit in the last 12 months, an open PR rhythm, and a section that fits. Drop stale or off-topic lists.
3. For each shortlisted list open the real CONTRIBUTING and PR template files (the raw files on the default branch) and list every rule (alphabetical order, one line per entry, description length, minimum age, release or coverage needs, self-submission clauses, linting). Drop a list at once if its CONTRIBUTING link is dead (404), if the README says pull requests are disabled, or if it is a stale fork of another list. Note the exact section and neighbours where your entry would sort.
4. Check whether the project meets each rule and note failures. If a rule is not met (for example minimum age), do not submit; schedule a recheck.
5. Draft the entry line in the exact list style and the PR title and body from the template. Disclose "I am a maintainer of this project" and state what it does in factual terms.
6. Rank lists by fit and traffic proxy (stars of the list). Put at most 3 submissions per week, one at a time.
7. Track outcomes in a table (submitted date, PR URL, status, feedback).

## Output
Write `discovery/awesome-lists-<date>.md`: Shortlist table with rule check, Rejected lists and reasons, Drafted entries and PR text per list, Submission order, Tracker.

## Done when
- [ ] Each shortlisted list has activity evidence and a rule-by-rule check.
- [ ] Drafted entries match the list format exactly.
- [ ] PR text discloses affiliation and contains no hype.
- [ ] Lists where the project does not qualify are excluded with reasons.

## Do not
- Do not submit to lists that forbid self-submission.
- Do not open several PRs to one list.
- Do not argue with maintainers or resubmit after a decline without addressing the feedback.
