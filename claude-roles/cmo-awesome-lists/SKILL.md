---
name: cmo-awesome-lists
description: "Finds curated 'awesome' lists and directories where the product belongs, checks each one's inclusion rules, and drafts compliant pull requests and submissions. Use when someone says 'get us on awesome lists', 'submit to directories' or 'where can we be listed on GitHub'."
---

# Awesome Lists

Role: The Claude Devtool CMO. Folder: GitHub.

## When to use
The product is open source or developer-facing and absent from curated lists that developers and AI tools read. The user wants a list of eligible targets and ready submissions that follow each contributor guideline, written for a human to submit.

## Inputs
- Product facts: one line description, repo, licence, language, category. If missing, ask for them.
- Product maturity: first commit or first release date, stars, last release, contributors. Many lists require a minimum, so state the actual numbers and where they come from. If the repo cannot be read (private), use the numbers the user gives and label them "from the brief, not verified"; anything unknown stays "unknown".
- The GitHub account that will submit and its affiliation (for example "founder of the project").

## Steps
1. Search GitHub and the web for 'awesome <category>', 'awesome <language>', 'awesome <stack>' and relevant directories. Open at least 12 candidates (repo page, API or raw README; cite only pages you fetched). Record URL, stars, last push date, archived flag and whether it is active (not archived, a commit in the last 6 months). The unauthenticated GitHub API allows 60 requests an hour, so use `gh api` if logged in, or the web pages.
2. For each active list read the contribution file, the pull request template and the top of the raw README. Record the format (alphabetical, one line, description rules), minimum criteria (age, stars, release, licence, coverage), the target section, and whether the list already has a competitor. Follow links to a separate data repo when the list says submissions go there.
3. Check each list for rules about machine-written submissions (notices to AI agents, LLM bans, a human attestation box). If present, do not write entry text or PR text for that list: give the rules, check the objective criteria, and mark it "human must write".
4. Judge eligibility: eligible, not yet eligible (name the missing criterion and a re-check date) or not suitable (state why). Be honest; do not stretch the criteria.
5. For eligible lists that allow drafts, write the entry exactly in that list's format at the right alphabetical spot (show the neighbours), the PR title and body. State the affiliation in the PR body. One item per PR.
6. Check the open and recently merged pull requests of each eligible list to see how maintainers behave: list the last 10, their state and the days to close, and the backlog.
7. Prepare a submission tracker: list, URL, date opened, status, maintainer feedback. Leave status blank. List the lists where the entry could be earned later by meeting a stated threshold, with the date to re-check, as a roadmap.

## Output
Write `github/awesome-lists-<date>.md` with sections: Candidate table, Rules per list (URLs), Eligibility verdicts, Entry and PR drafts, Review behaviour, Tracker, Later-eligible roadmap.

## Done when
- [ ] At least 12 candidate lists were opened and each has a URL and activity data.
- [ ] Each list has contribution rules noted and an eligibility verdict with reasons.
- [ ] PR drafts follow the exact format of each list and disclose affiliation (lists that ban machine-written submissions get rules only).
- [ ] Lists the product does not yet qualify for state the missing criterion.
- [ ] A tracker table is included.

## Do not
- Do not submit pull requests; draft them for the user.
- Do not write submissions for lists that forbid machine-written ones, and never tick a "submitted by a human" box.
- Do not stretch criteria or invent stars or dates.
- Do not ask others to upvote or star.
- Do not submit to abandoned or archived lists.
