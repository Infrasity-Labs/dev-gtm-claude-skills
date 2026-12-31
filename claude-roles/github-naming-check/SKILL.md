---
name: github-naming-check
description: "Checks proposed repo, package and CLI names for clarity, search findability, collisions and trademark risk signals. Use when someone asks \"is this repo name good\", \"check for name clashes\" or \"name our new example repo\"."
---

# Naming Check

Role: The Claude GitHub Marketer. Folder: Repo Strategy.

## When to use
A team is about to create a repo, example, package or CLI and wants to avoid names that are unsearchable, confusing or already taken. It does not give legal advice.

## Inputs
- Candidate names (1 to 8) and what each repo does. Ask for the purpose if missing.
- Existing naming convention in the org, if any. If none, read the org repo list and infer it, saying so. If the org page cannot be opened, take the repo names from the brief, label the convention "based on supplied data" or "stated by the user", and mark the page "not verified".
- Target ecosystems for packages (npm, PyPI, crates.io, Go modules, Homebrew). Assume the languages in the brief if not stated.

## Steps
1. Read the org repo list and write down the current naming pattern (prefixes such as `example-`, `starter-`, `integration-`). Record the URL.
2. For each candidate, test the pattern fit, length (under 30 characters preferred), pronounceability, and whether it says what the repo does without the README.
3. Search GitHub repository search, the package registries you identified and a web search for the exact name in quotes. Registry JSON endpoints count as opened pages (for example `https://registry.npmjs.org/<name>`, `https://pypi.org/pypi/<name>/json`, `https://crates.io/api/v1/crates/<name>`, `https://api.github.com/search/repositories?q=<name>+in:name`). Record URLs, whether the name exists, what the existing package does, and how many exact-name results you saw on page one. A web search summary is only a lead: open the page it cites before relying on it. Also search for companies or products already using the word (open the page).
4. Look up the name on the USPTO (`https://tmsearch.uspto.gov`) or EUIPO trademark search only as a signal, and state clearly that it is not legal advice. These sites are script-driven and often cannot be queried by a text reader; if you cannot get results, mark "not verified" and list the exact search a human should run (name, classes 9 and 42).
5. Check that the name will not collide with a CLI command on common systems (open the Homebrew formula URL `https://formulae.brew.sh/api/formula/<name>.json` and a Debian package search such as `https://packages.debian.org/search?keywords=<name>&searchon=names`) and that the GitHub user or org URL for the name is free or reserved (a 404 on `https://api.github.com/users/<name>` means free; a rate-limit 403 means "not verified").
6. Rate each candidate Green, Yellow or Red with the main reason. Propose up to 3 alternates for each Red.
7. Recommend one name per repo and a one-line naming rule for future repos.

## Output
Write `repo-strategy/naming-check-<date>.md`: Convention found, Candidate table (name, fit, clash evidence with URLs, rating), Recommendation, Naming rule, Not verified.

## Done when
- [ ] Each candidate has a rating and the evidence URLs behind the clash check.
- [ ] The current naming convention is stated with its source.
- [ ] Reds have alternates, and a single recommendation is given per repo.
- [ ] The trademark caveat appears and anything unchecked is marked "not verified".

## Do not
- Do not declare a name safe because a search returned nothing; say what was searched.
- Do not give legal conclusions.
- Do not suggest names that copy a competitor's brand.
